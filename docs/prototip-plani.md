# Prototip Planı: Dijital Düzen

**Ders / Ödev:** BOZ405u10a01 · ÖDEV01001 – Prototip Planı Hazırlama
**Araştırma programı:** TÜBİTAK 2209-A Üniversite Öğrencileri Araştırma Projeleri Destekleme Programı (2026 Çağrısı)
**Proje başlığı:** Dijital Düzen: Üniversite Kütüphanelerinde QR Kod Tabanlı Akıllı Alan Yönetiminin Öğrenme Motivasyonuna Etkisi
**Proje yürütücüsü:** Ahmet Bera Kızıloğlu
**Uygulama alanı:** Ankara Üniversitesi Eğitim Bilimleri Fakültesi Kütüphanesi çalışma salonları
**Prototip:** https://ahmetberakiziloglu.github.io/akilli-kutuphane-projesi/ (MVP v1.1)

---

## 1. Problem tanımı

Üniversite kütüphanelerinde, özellikle sınav dönemlerinde ve yoğun saatlerde, çalışma masaları verimsiz kullanılır. Öğrencilerin masaya kitap, çanta veya kişisel eşya bırakarak uzun süre ayrılmasıyla oluşan **"hayalet rezervasyonlar"** ve katlar arasında boş yer arama belirsizliği:

- öğrencinin öğrenmeye ayırması gereken dikkatini ve zamanını tüketir,
- çalışma ortamına ilişkin adalet algısını zedeler,
- "bana da yer tutar mısın?" mesajlarıyla sorunu büyütür.

**Tasarım sorusu:** Öğrenciler kütüphaneye gitmeden önce ya da içeri girdiklerinde hangi masanın boş olduğunu anlık olarak nasıl görebilir ve kendilerine adil biçimde nasıl yer ayırabilir?

## 2. Kuramsal temel

| Kuram | Projeye yansıması |
| --- | --- |
| **Bilişsel Yük Kuramı** (Sweller, 2020; Paas vd., 2003; Kirschner vd., 2006) | Boş masa arama belirsizliği, çalışma belleğini tüketen *harici bilişsel yük* üretir. Anlık ve renk kodlu masa görünürlüğü bu yükü azaltır. Bu nedenle öğrenci ekranında grafik veya veri dışa aktarma gösterilmez. |
| **Öz-Belirleme Kuramı** (Ryan ve Deci, 2000) | Çalışma ortamını öngörülebilir biçimde yönetebilme (özerklik), kuralların herkese eşit uygulanması (ilişkisellik/adalet) ve çalışma düzenini sürdürebilme (yetkinlik) içsel motivasyonu destekler. |
| **Kütüphanelerde QR ve konum duyarlı teknolojiler** (Walsh, 2011; Massis, 2015; Pun, 2015) | QR kod, fiziksel mekân ile dijital durum yönetimi arasında düşük maliyetli bir etkileşim noktası olarak konumlandırılır. |
| **Mobil öğrenme** (Sung vd., 2016; Hwang ve Chang, 2011; Chen ve Li, 2010; Zydney ve Warner, 2016) | Öğrencilerin zaten taşıdığı akıllı telefonlar ek donanım gerektirmeden öğrenme ortamının parçası yapılabilir. |

## 3. Çözüm fikri ve seçim gerekçesi

| Çözüm fikri | Maliyet | Uygulanabilirlik | Çanta işgalini çözer mi? |
| --- | --- | --- | --- |
| Koltuk sensörlü harita | Yüksek | Orta | Hayır (çanta ağırlık yapar) |
| Kat yoğunluk panoları | Orta | Yüksek | Hayır (yalnızca sayı verir) |
| Kamera ile eşya bırakma alarmı | Çok yüksek | Düşük (gizlilik) | Evet |
| Masa paylaşım ağı | Düşük | Orta | Hayır (gönüllülük esaslı) |
| **QR kodlu rezervasyon sistemi** | **Çok düşük** | **Yüksek** | **Evet** |

**Temel kavrayış:** Sorun masaların olmaması değil, masaların eşyalar tarafından *limitsizce* işgal edilmesidir. Sistemin gücü teknolojisinden değil, kütüphaneye getirdiği **adil zaman yönetimi kuralından** gelir: QR etiketi + 3 saatlik oturum sınırı + 15 dakikalık mola.

## 4. Prototipin kapsamı (MVP v1.1)

### 4.1. Masa durum makinesi

```
           QR okut / kod gir / listeden seç
   BOŞ ─────────────────────────────────────▶ DOLU (180 dk)
    ▲                                          │   ▲
    │  Süreyi bitir / 180 dk doldu             │   │ Moladan döndüm
    ├──────────────────────────────────────────┘   │
    │                                    Molaya çık │
    │                                          ▼   │
    └──────── 15 dk doldu (otomatik) ──────── MOLADA (15 dk)
```

- **BOŞ (yeşil):** Kullanıma hazır.
- **DOLU (kırmızı):** QR okutulunca 180 dakikalık oturum başlar.
- **MOLADA (turuncu/sarı):** 15 dakikalık mola. Süre dolduğunda öğrenci dönmezse masa otomatik olarak BOŞ'a düşer ve olay anonim olarak kaydedilir.
- Kalan süre `hedef_zaman − şimdi` farkıyla hesaplanır; uygulama kapatılsa da süre kaymaz.

### 4.2. Ekranlar

| Ekran | İçerik |
| --- | --- |
| Masalar (ana ekran) | Özet kartı (toplam/boş/dolu/molada), *QR tara / Masa seç*, arama, durum ve bölge filtreleri, masa kartları ve kalan süreler, aktif oturum bandı |
| QR tara / Masa seç | Kamerayla QR okuma, 4 haneli masa kodu girişi, tüm masaların listesi |
| Masa detayı | Durum, büyük geri sayım, ilerleme çubuğu, *Molaya çık*, *Moladan döndüm*, *Süreyi bitir ve masadan ayrıl* |
| Ayarlar | Hızlı test modu, bildirim izni, anonim kimlik, veri modu, kurallar |
| Araştırma (gizli) | Ortalama oturum ve mola süresi, otomatik boşa düşme, masa bulma süresi, kullanım dağılımı, olay kayıtları, CSV/JSON dışa aktarım, QR etiketleri, veri sıfırlama |

### 4.3. Kullanıcı akışı

1. **Canlı harita:** Öğrenci uygulamayı açar; boş (yeşil), dolu (kırmızı) ve moladaki (turuncu) masaları görür.
2. **Masaya yönelme:** Seçtiği boş masaya doğrudan gider.
3. **QR okutma:** Masadaki etiketi telefon kamerasıyla okutur; masa detayı açılır. Kamera kullanamıyorsa etiketteki 4 haneli kodu girer.
4. **Süre başlangıcı:** *Bu masada çalışmaya başla* ile 3 saatlik oturum ve geri sayım başlar.
5. **Mola:** Kısa ara için *15 dk molaya çık*. Bitime 3 dk kala uyarı gelir; *Moladan döndüm* ile oturum sürer.
6. **Ayrılma:** *Süreyi bitir ve masadan ayrıl* ile masa hemen başkasına açılır.

## 5. Tasarım tabanlı araştırma (DBR) iterasyonları

| Sürüm | Değişiklik | Gerekçe |
| --- | --- | --- |
| Vaka çalışması | Canlı harita + QR + 3 saat kuralı | Empati haritası: asıl sorun belirsizlik ve adaletsiz yer tutma |
| Vaka çalışması İt. 1 | Geçici bekleme ("15 dk yoldayım") | Kullanıcı testi: "Ben gidene kadar yer kapılırsa?" |
| Vaka çalışması İt. 2 | Dinamik süre uzatma | Kullanıcı testi: esneklik ihtiyacı |
| **MVP v1.0** | Üç durumlu masa makinesi, 15 dk mola + otomatik boşaltma, gizli araştırmacı paneli, anonim loglar, CSV/JSON | Yer tutmanın kaynağı olan "kısa süreliğine çıkıyorum" davranışını kurala bağlamak |
| **MVP v1.1 (bu sürüm)** | 1) Mola bitimine 3 dk kala görsel/titreşimli uyarı ve tek dokunuşla *Moladan döndüm*; 2) *Sessiz Salon* / *Grup Çalışma Alanı* bölge filtresi; 3) Kamera izni olmayan cihazlar için 4 haneli masa kodu girişi | DBR öncelikli iterasyon planı |

## 6. Teknik yaklaşım (özet)

- **Donanımsız:** Sensör, turnike veya kablolama yok; mevcut masalar + PVC QR etiketi + Eduroam/mobil internet.
- **Tek dosya web uygulaması** (`index.html`, HTML5/CSS3/Vanilla JS), GitHub Pages üzerinde ücretsiz yayın, PWA olarak telefona kurulabilir.
- **`StorageService` soyutlama katmanı:** Yerel mod (tarayıcı belleği) ve Firebase Realtime Database (canlı, çok cihaz) aynı arayüzle çalışır.
- Ayrıntılar: [teknik-rapor.md](teknik-rapor.md)

## 7. Test ve değerlendirme planı

| Aşama | Kim | Ne ölçülür | Araç |
| --- | --- | --- | --- |
| Geliştirici testi | Yürütücü | Durum geçişleri, otomatik boşaltma, uyarı, dışa aktarım | Hızlı test modu, uçtan uca tarayıcı testi |
| Kullanılabilirlik testi | 5–8 öğrenci | Görev tamamlama (masa bul, başlat, molaya çık, dön, bitir), hata, süre | Senaryo bazlı gözlem formu |
| Pilot uygulama | En az 30 gönüllü öğrenci | Masa bulma süresi, oturum/mola süreleri, otomatik boşa düşme sıklığı | Uygulama içi anonim loglar |
| Algı ve motivasyon | Pilot katılımcılar | Kullanılabilirlik, bilişsel yük, motivasyon | Kısa ölçek + yarı yapılandırılmış görüşme (tematik analiz) |

**Başarı göstergeleri:** Ortalama masa bulma süresinde azalma; molaların büyük bölümünün süresi içinde tamamlanması; katılımcıların sistemi adil ve kolay bulması.

## 8. Maliyet tablosu (BOM)

Kur: 1 $ ≈ 35,00 ₺

| Kalem | Adet | Birim (₺) | Toplam (₺) |
| :--- | :---: | :---: | :---: |
| `app.firevibe.ai` yapay zekâ geliştirme platformu aboneliği (20 $) | 1 | 700,00 | 700,00 |
| Google Play Store geliştirici hesabı ve yayınlama bedeli (25 $) | 1 | 875,00 | 875,00 |
| Suya/sürtünmeye dayanıklı PVC masa QR etiketi (M-01 – M-24) | 24 | 12,50 | 300,00 |
| Yedek masa QR etiket seti | 12 | 12,50 | 150,00 |
| A4 yönlendirme ve kullanım kılavuzu panosu (laminasyonlu) | 4 | 35,00 | 140,00 |
| Akrilik masaüstü bilgilendirme standı | 2 | 85,00 | 170,00 |
| Firebase Realtime Database (Spark ücretsiz plan) | 1 | 0,00 | 0,00 |
| Geliştirme bilgisayarı ve mobil test cihazları (mevcut ekipman) | 3 | 0,00 | 0,00 |
| Aydınlatılmış onam ve pilot gözlem formu baskı seti | 40 | 3,00 | 120,00 |
| Yüzey temizleme ve etiket sabitleme sarf seti | 1 | 90,00 | 90,00 |
| **Genel toplam** | — | — | **2.545,00 ₺** |

Not: Bu depodaki web prototipi GitHub Pages üzerinde ücretsiz yayınlandığı için ilk iki kalem pilot aşaması için zorunlu değildir; Play Store dağıtımı ileriki aşamada planlanmıştır.

## 9. Çalışma takvimi

| İş paketi | Çıktı | Durum |
| --- | --- | --- |
| İP1 – Problem keşfi ve empati haritası | Vaka çalışması, sunum | Tamamlandı |
| İP2 – Prototip planı ve MVP geliştirme | Bu belge, web uygulaması v1.1, QR etiketleri | Tamamlandı |
| İP3 – Etik onay ve onam formları | Etik kurul başvurusu, onam formu | Planlandı |
| İP4 – Kullanılabilirlik testi ve iterasyon | Test raporu, v1.2 | Planlandı |
| İP5 – Pilot uygulama (≥ 30 öğrenci) | Anonim veri seti, ölçek ve görüşme verileri | Planlandı |
| İP6 – Analiz, raporlama ve veri paylaşımı | Sonuç raporu, FAIR veri seti | Planlandı |

## 10. Riskler ve önlemler

| Risk | Önlem |
| --- | --- |
| Öğrencinin QR okutmadan masaya oturması | Masaüstü bilgilendirme standı, kütüphane görevlisi bilgilendirmesi; uygulama "boş görünüyorsa başka masa seç" uyarısı verir |
| Kamera izni verilmemesi | 4 haneli masa kodu ile manuel giriş |
| İnternet kesintisi | PWA çevrimdışı önbellek; yerel modda tam çalışma |
| Veri gizliliği endişesi | Hiçbir kişisel veri alınmaz, yalnızca `ANON-XXXXXX` |
| Kötüye kullanım (başkasının masasını boşaltma) | Oturumu yalnızca başlatan cihaz bitirebilir veya molaya alabilir |

## Kaynakça

Bkz. [kaynakca.md](kaynakca.md).
