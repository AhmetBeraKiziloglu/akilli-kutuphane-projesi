# Teknik Rapor: Dijital Düzen v1.2

## 1. Özet

Dijital Düzen, kütüphane masalarının durumunu (BOŞ / DOLU / MOLADA) QR etiketleri üzerinden yöneten, donanım gerektirmeyen bir web uygulamasıdır. Uygulamanın tamamı tek bir `index.html` dosyasıdır (HTML5, CSS3, Vanilla JavaScript); derleme adımı veya çalışma zamanı bağımlılığı yoktur. GitHub Pages üzerinde statik olarak yayınlanır, PWA olarak telefona kurulabilir ve isteğe bağlı olarak Firebase Realtime Database ile çok cihazlı canlı senkronizasyona geçer.

## 2. Mimari

```
┌──────────── Telefon tarayıcısı / PWA ────────────┐
│  index.html                                      │
│  ├─ Arayüz (hash yönlendirme: #/, #/sec,         │
│  │          #/masa/M-01, #/arastirma)            │
│  ├─ Durum makinesi + otomatik kural motoru       │
│  ├─ Olay kaydedici (ANON-XXXXXX)                 │
│  └─ StorageService                               │
│       ├─ LocalStorageService  ── tarayıcı belleği│
│       └─ FirebaseStorageService ─┐               │
└──────────────────────────────────┼───────────────┘
                                   ▼ REST + Server-Sent Events
                     Firebase Realtime Database (Spark, ücretsiz)
                       /desks/{M-01..M-12}   /events/{id}
```

| Dosya | Görev |
| --- | --- |
| `index.html` | Uygulamanın tamamı |
| `qr.html` | Her masa için QR etiketi + 4 haneli kod üretir, A4'e yazdırır |
| `manifest.webmanifest`, `icon.svg` | PWA kurulumu |
| `sw.js` | Uygulama kabuğunu önbelleğe alır (ağ öncelikli, çevrimdışı yedek) |
| `vendor/qrcode.js` | QR üretici (MIT), yalnızca `qr.html` kullanır |

### 2.1. Yapılandırma

`index.html` başındaki `CONFIG` nesnesi:

| Alan | Varsayılan | Açıklama |
| --- | --- | --- |
| `firebaseDatabaseURL` | `""` | Boşsa yerel mod; doluysa canlı mod |
| `deskCount` | `12` | Masa sayısı (M-01 … M-12) |
| `zones` | Sessiz Salon 1–6, Grup Çalışma Alanı 7–12 | Bölge filtresi |
| `sessionMinutes` | `180` | Oturum süresi |
| `breakMinutes` | `15` | Mola süresi |
| `breakWarnMinutes` | `3` | Mola bitiş uyarısı |
| `fastScale` | `60` | Hızlı test modu: 1 dk = 1 sn |
| `adminTapCount` | `5` | Araştırmacı panelini açan dokunma sayısı |
| `codeSalt` | `dijital-duzen-2026` | 4 haneli masa kodlarını üretir (`qr.html` ile aynı olmalı) |

## 3. StorageService soyutlaması

İki uygulama da aynı arayüzü sağlar; arayüz kodu hangisinin kullanıldığını bilmez:

| Metot | Görev |
| --- | --- |
| `init(onChange)` | Bağlanır, değişiklikte arayüzü yeniden çizer |
| `getDesks()` | `{ "M-01": {…}, … }` anlık durum |
| `updateDesk(id, fn)` | `fn(mevcut) → yeni / null (sil) / undefined (iptal)`; atomik okuma-değiştirme-yazma |
| `addEvent(ev)` | Anonim olay ekler |
| `getEvents()` | Zamana göre sıralı olay listesi |
| `clearAll()` | Masa ve olayları siler (yalnızca araştırmacı panelinden) |

**FirebaseStorageService**, Firebase SDK yerine doğrudan REST API kullanır (sayfa boyutu küçük kalır, anahtar gerekmez):
- İlk yüklemede `GET /desks.json` ve `GET /events.json`
- Canlı güncellemeler `EventSource` ile (Server-Sent Events, `put`/`patch` olayları)
- **Çakışma kontrolü:** `updateDesk`, `X-Firebase-ETag` ile okur ve `if-match` ile yazar. İki öğrenci aynı anda aynı masayı almaya çalışırsa ikinci yazma `412` alır, yeniden okur ve masanın artık dolu olduğunu görüp işlemi iptal eder ("Bu masa az önce doldu").

## 4. Durum makinesi ve kural motoru

Masa kaydı:

```json
{
  "status": "dolu | molada",
  "owner": "ANON-UPXOLP",
  "sessionStart": 1765814400000,
  "sessionEnd":   1765825200000,
  "breakStart": null, "breakEnd": null,
  "breakTotalMs": 0, "breaks": 0,
  "scale": 1, "warned": false, "updatedAt": 1765814400000
}
```

BOŞ masa için kayıt tutulmaz. Etkin durum her zaman zaman damgalarından türetilir:

```
statusOf(d, now) =
  "dolu"   eğer d.status = dolu   ve now < sessionEnd
  "molada" eğer d.status = molada ve now < breakEnd ve now < sessionEnd
  "bos"    diğer her durumda
```

Bu sayede sayaç hiçbir zaman "saniye eksiltme" ile tutulmaz; uygulama kapatılıp saatler sonra açılsa da doğru durum gösterilir.

**Otomatik kural motoru (`sweep`)** her saniye, sayfa görünür olduğunda ve açılışta çalışır. Kaydı olup etkin durumu "bos" olan masayı bulur, koşullu yazmayla siler ve `oturum_suresi_doldu` ya da `mola_suresi_doldu` olayını, süre bitişinin gerçek zaman damgasıyla kaydeder. Firebase modunda birçok telefon aynı anda motoru çalıştırsa da ETag kontrolü sayesinde olay bir kez yazılır.

**Yetki:** Molaya çıkma, moladan dönme ve oturumu bitirme yalnızca `owner` alanı cihazın anonim kimliğiyle eşleşiyorsa yapılabilir. Bir cihaz aynı anda yalnızca bir masada oturum açabilir.

**Hızlı test modu:** Süreler `fastScale` ile bölünür; masa kaydına `scale` yazılır ve kaydedilen süreler bu katsayıyla gerçek dakikaya çevrilir. Bu olaylar `hizli_mod: true` olarak işaretlenir ve analizden çıkarılmalıdır.

## 5. Olay şeması (anonim loglar)

| Alan | Tür | Açıklama |
| --- | --- | --- |
| `id` | metin | Benzersiz olay kimliği |
| `zaman` | ISO 8601 | UTC zaman damgası (`ts`: milisaniye) |
| `anon` | metin | `ANON-XXXXXX` (cihaza rastgele atanır, `localStorage`) |
| `olay` | metin | `uygulama_acildi`, `oturum_basladi`, `molaya_cikildi`, `moladan_donuldu`, `mola_uyarisi`, `oturum_bitirildi`, `oturum_suresi_doldu`, `mola_suresi_doldu` |
| `masa`, `bolge` | metin | `M-01`, `Sessiz Salon` |
| `giris_yolu` | metin | `qr`, `kamera`, `kod`, `liste`, `dogrudan` |
| `masa_bulma_suresi_sn` | sayı | Uygulamanın açılışından oturum başlangıcına kadar geçen süre |
| `oturum_suresi_dk` | sayı | Biten oturumun süresi (molalar dahil) |
| `mola_suresi_dk` | sayı | Biten molanın süresi |
| `mola_sayisi` | sayı | Oturumdaki tamamlanmış mola sayısı |
| `hizli_mod` | mantıksal | Hızlı test modunda üretildi mi |
| `surum` | metin | Uygulama sürümü |

Dışa aktarım:
- **CSV:** UTF-8 BOM ile (Excel'de Türkçe karakterler bozulmaz), virgülle ayrılmış.
- **JSON:** Veri seti üst bilgisi (sürüm, lisans, oluşturulma zamanı, depolama modu) + **alan sözlüğü** + olaylar. Bu yapı FAIR ilkelerindeki "birlikte çalışabilir" ve "yeniden kullanılabilir" ölçütlerini destekler.

## 6. Gizlilik ve güvenlik

- Uygulama ad, soyad, öğrenci numarası, T.C. kimlik numarası, e-posta, konum veya cihaz bilgisi **toplamaz**.
- Anonim kimlik `crypto.getRandomValues` ile üretilir ve yalnızca o tarayıcıda saklanır.
- Kullanıcı girdileri (`esc`) HTML'e kaçış uygulanarak basılır.
- Araştırmacı paneli bir *arayüz gizlemesidir*, erişim denetimi değildir. Yerel modda veriler zaten yalnızca o cihazdadır. Canlı modda olayların herkes tarafından okunması istenmiyorsa aşağıdaki kurallarla `events` okuması kapatılmalı ve dışa aktarım Firebase konsolundan yapılmalıdır.

## 7. Firebase ile canlı senkronizasyon kurulumu

1. https://console.firebase.google.com adresinde yeni proje oluştur (Analytics gerekmez).
2. **Build › Realtime Database › Create database**, konum olarak `europe-west1` seç, *locked mode* ile başla.
3. **Rules** sekmesine aşağıdaki kuralları yapıştır ve yayınla:

```json
{
  "rules": {
    "desks": {
      ".read": true,
      "$desk": {
        ".write": "$desk.matches(/^M-[0-9]{2}$/)",
        ".validate": "!newData.exists() || (newData.hasChildren(['status','owner','sessionStart','sessionEnd']) && newData.child('owner').val().matches(/^ANON-[A-Z]{6}$/) && (newData.child('status').val() === 'dolu' || newData.child('status').val() === 'molada') && newData.child('sessionEnd').val() <= now + 10800000 + 60000)"
      }
    },
    "events": {
      ".read": true,
      "$id": {
        ".write": "!data.exists()",
        ".validate": "newData.hasChildren(['ts','anon','olay']) && newData.child('anon').val().matches(/^ANON-[A-Z]{6}$/)"
      }
    }
  }
}
```

   - Olaylar yalnızca eklenebilir, sonradan değiştirilemez veya silinemez (`!data.exists()`). Araştırmacı panelindeki *Tüm verileri sıfırla* düğmesi bu kurallarla olayları silemez; sıfırlama Firebase konsolundan yapılır.
   - Olay kayıtlarının yalnızca araştırmacı tarafından görülmesi isteniyorsa `"events": { ".read": false, … }` yap. Bu durumda panel yalnızca o cihazda üretilen olayları göremez; veriyi konsoldan **Export JSON** ile al.
   - Hızlı test modunda `sessionEnd` sınırı sorun çıkarmaz (süre kısalır).
4. Veritabanı adresini (`https://<proje>-default-rtdb.europe-west1.firebasedatabase.app`) `index.html` içinde `CONFIG.firebaseDatabaseURL` alanına yaz, commit et.
5. Uygulamadaki rozetin **Canlı · Firebase** olarak değiştiğini ve iki telefonda masa durumunun anında eşleştiğini kontrol et.

Spark (ücretsiz) planı 100 eşzamanlı bağlantı ve 1 GB depolama sunar; 30–100 kişilik pilot için yeterlidir.

## 8. Yayınlama (GitHub Pages)

Depo **Settings › Pages › Build and deployment › Deploy from a branch › `main` / `(root)`** olarak ayarlanır. Birkaç dakika içinde uygulama `https://ahmetberakiziloglu.github.io/akilli-kutuphane-projesi/` adresinde yayına girer. QR etiketleri bu adrese `?desk=M-01` ekleyerek üretilir; adres değişirse `qr.html` sayfasındaki *Uygulama adresi* alanından yeni adresle etiketler yeniden basılır.

## 9. Test sonuçları

Uygulama, mobil görünümde (412×900) Chrome ile otomatik uçtan uca test edildi. Hızlı test modu açıkken:

| Senaryo | Sonuç |
| --- | --- |
| `?desk=M-03` QR bağlantısı masa detayını açar, `giris_yolu=qr` kaydedilir | Geçti |
| Oturum başlatma → DOLU, 3 saatlik geri sayım | Geçti |
| Molaya çık → MOLADA, moladan dön → DOLU, mola süresi kaydedilir | Geçti |
| Mola bitimine 3 dk kala uyarı kutusu ve bildirim, `mola_uyarisi` olayı | Geçti |
| Mola süresi dolunca masa otomatik BOŞ, `mola_suresi_doldu` olayı | Geçti |
| Hatalı 4 haneli kod reddedilir, doğru kod masayı açar (`giris_yolu=kod`) | Geçti |
| Süreyi bitir → masa BOŞ, `oturum_bitirildi` olayı | Geçti |
| Araştırma sekmesi normalde gizli, başlığa 5 dokunuşla açılır | Geçti |
| CSV ve JSON dışa aktarım indirilir, alanlar doğru | Geçti |
| `qr.html` 12 etiket üretir | Geçti |
| Salon haritası 12 masayı bölgelere göre gösterir | Geçti |
| Masa detayında QR kodu PNG ve SVG olarak indirilir | Geçti |
| Araştırma panelinde olay kayıtları tablo olarak listelenir | Geçti |
| Konsol hatası | Yok |

## 10. Sınırlılıklar ve sonraki adımlar

- Yerel modda her telefon yalnızca kendi verisini görür; kütüphane genelinde kullanım için Firebase modu gereklidir.
- Sistem, QR okutmadan oturan öğrenciyi algılayamaz; kural uyumu bilgilendirme ve sosyal norma dayanır.
- Araştırmacı paneli kimlik doğrulama içermez (bkz. §6).
- iOS Safari'de uygulama içi kamera okuma (`BarcodeDetector`) desteklenmez; iPhone kullanıcıları QR'ı yerleşik kamerayla okutur veya 4 haneli kodu girer.
- Planlanan: v1.2'de kullanılabilirlik testi bulgularına göre iyileştirme, Firebase Authentication (anonim) ile yetki kuralları, Play Store paketi (TWA).
