# Dijital Düzen 2.0: benzer sistemlerden esinlenen yeni tasarım

Bu belge, [Dünyadaki benzer uygulamalar](pdf/DijitalDuzen_Benzer_Uygulamalar.pdf) listesinden Dijital Düzen'e en çok benzeyen sistemleri seçer, 1.2 sürümünde eksik kalan yerleri belirler ve 2.0 prototipine eklenen her özelliğin **hangi sistemden alındığını** gösterir.

- Çalışan prototip: ana [`index.html`](../index.html) (GitHub Pages: `ahmetberakiziloglu.github.io/akilli-kutuphane-projesi/`)
- Uygulama içinde aynı bilgi: alt menüdeki **Kaynaklar** sekmesi. Her yeni özelliğin yanında, kaynağı gösteren küçük yeşil bir etiket var; dokununca o özelliğin kaynağına gider.
- 1.2 sürümü `v1/index.html` altında olduğu gibi duruyor; iki sürüm birbirinin verisine dokunmaz.

## 1. Bize en çok benzeyen sistemler

Seçim ölçütleri Dijital Düzen'in dört temel özelliğidir: masada QR ile oturum, gelinmezse otomatik boşaltma, tanımlı mola süresi ve ek donanım gerektirmemek.

| Sıra | Sistem | Neden benziyor | Bizim aldığımız |
|---|---|---|---|
| 1 | **Samsun Gazi İl Halk Kütüphanesi, KOHA pilotu** (KTB, Aralık 2026) | Türkiye'de en yakın örnek: masada QR, tanımlı mola hakları, donanım yok | 6 kısa + 2 uzun mola hakkı, 5 dk tolerans |
| 2 | **Zonguldak BEUN, Cep Kütüphanem** | Ön ayırma, 15–25 dk check-in, toplam 90 dk mola, 7 gün askı | Yoldayım akışı, askı süresi |
| 3 | **Shenzhen Üniversitesi, WeChat Seat Selection** | Masada QR, yemek saatinde uzayan mola, öğrencinin boş masayı denetlemesi | Masa bildirme, 3 ihlal → 7 gün, yemek molası |
| 4 | **LibCal Seats** (ULiège, SMU, UNSW…) | Dünyada en yaygın ürün; QR check-in ve konum doğrulama | Check-in penceresi, konum doğrulama |
| 5 | **Chope@NUS** | 15 dk QR check-in, günde 6 saat sınırı | Günlük 6 saat sınırı |
| 6 | **Affluences** | Doluluk oranı ve yarım saatlik tahmin | Saatlik yoğunluk tahmini |

## 2. 1.2 sürümünde geliştirilebilecek yerler

| 1.2'deki durum | Sorun | 2.0'daki çözüm |
|---|---|---|
| Listeden dokunmak masayı 3 saatliğine dolduruyor | Öğrenci masaya gitmeden yer tutabiliyor (hayalet rezervasyon) | Listeden yalnızca 10 dk ayırma; oturum ancak masada QR veya kodla açılıyor |
| Tek tip 15 dk mola, sınırsız | Öğle yemeği sığmıyor; mola sayısı kötüye kullanılabiliyor | Günde 6×15 dk + 2×60 dk mola hakkı |
| Mola dolunca masa anında boşalıyor | Birkaç dakika geç kalan öğrenci masasını kaybediyor | 5 dk tolerans, sonra boşalma |
| Masanın gerçekten boş olduğu yalnızca sahibinin beyanına bağlı | Sensörsüz sistemde hayalet masa yakalanamıyor | Salondaki öğrenci bildirir, sahibi 10 dk içinde dönmezse masa boşalır |
| Kuralı çiğnemenin sonucu yok | Adalet algısı zayıf | Adil kullanım puanı: 30 günde 3 puan → 7 gün ön ayırma kapalı |
| QR fotoğrafı evden okutulabilir | Uzaktan sahte check-in | İsteğe bağlı konum doğrulama |
| Masalar yalnızca numarayla ayırt ediliyor | Öğrenci priz, ışık için tek tek bakıyor | Masa özellikleri, tercih filtresi, “Bana masa öner”, favoriler |
| Oturum süresi sabit, uzatılamıyor | Uzun çalışan öğrenci masayı kaybediyor | Son 30 dakikada bir kez +1 saat; günde en fazla 6 saat |
| Yalnızca anlık durum | Ne zaman gelinmeli bilinmiyor | Saatlik yoğunluk tahmini |
| Telefon şart | Kapıdan giren öğrenci durumu göremiyor | Giriş tabelası ekranı |

## 3. Yeni özellikler ve kaynakları

| Özellik | Alındığı sistem(ler) |
|---|---|
| **Yoldayım: 10 dk ön ayırma + QR ile check-in** (yeni “Ayrıldı” durumu, mor) | LibCal Seats; Chope@NUS (15 dk); BEUN Cep Kütüphanem (15–25 dk); reponun ilk sunumundaki “15 dk yoldayım” fikri |
| **Günlük mola hakları: 6 kısa (15 dk), 2 uzun (60 dk)**; öğle saatinde uzun mola “yemek molası” olarak görünür | Samsun KOHA pilotu (6×15 + 2×60); Shenzhen Ü. (yemekte 1 saat); NWPU (yemekte 120 dk) |
| **Mola bitince 5 dk tolerans**, masa planda yanıp söner | Samsun KOHA pilotu (bildirim + 5 dk tolerans) |
| **Boş görünen masayı bildir**: bildiren masada olmalı (QR/kod), masada çalışanlara sorulur, 10 dk içinde yanıt vermeyenin yeri boşalır | Shenzhen Ü. “denetle” (sahibi 30 dk içinde dönmezse ihlal) |
| **Adil kullanım puanı**: gelmemek, tolerans aşımı, bildirime yanıt vermemek; 30 günde 3 puan → 7 gün ön ayırma kapalı (QR ile oturum açık kalır) | Shenzhen Ü. (3 ihlal → 7 gün); BEUN (7 gün askı); ECNU (5 ihlal → 3 gün) |
| **Konum doğrulamalı check-in** (araştırmacı açar, varsayılan kapalı, konum kaydedilmez) | LibCal Seats (2024'ten beri); SMU (konum izni zorunlu); Málaga Ü. patenti |
| **Masa özellikleri ve tercih filtresi, “Bana masa öner”** | Cambridge Spacefinder (gürültü, ışık, priz tercihine göre öneri) |
| **Erişilebilir masa işareti** | Bocconi yoU@B PRO (engelli öğrencilere öncelikli masalar) |
| **Favori masalar (en fazla 3)** | Dong-A Üniversitesi (3 favori koltuk) |
| **+1 saat uzatma ve günde 6 saat sınırı** | Clicker ve Dong-A (süre uzatma); Chope@NUS ve SMU (günde 6 saat); ilk sunumdaki “+1 saat uzat” |
| **Saatlik yoğunluk tahmini** (örnek profil, 10 günlük veriden sonra tamamen gerçek kayıt) | Affluences (yarım saatlik tahmin); BnF ve Melbourne (canlı doluluk) |
| **Giriş tabelası ekranı** (`#/tabela` veya `?tabela=1`) | Melbourne Ü. Find a seat (girişte dijital tabela); Groningen UB App (doluluk monitörü) |

Bağlantıların tamamı uygulamadaki Kaynaklar sekmesinde ve Benzer Uygulamalar PDF'inde.

## 4. Bilerek almadıklarımız

- **Turnike, yüz tanıma, mola çıkış cihazı** (NWPU, ECNU, BEUN): donanımsız tasarım ilkesine ve anonimlik ilkesine aykırı.
- **Wi‑Fi, termal ya da kamera sensörleri** (Waitz, Butlr, VACAN): 2.545 ₺'lik bütçeyi aşar; doluluk QR beyanı ve tahminle gösteriliyor.
- **Günler önceden rezervasyon** (ULB, Utrecht, Wuhan): bu büyüklükte bir kütüphanede masaları boşuna kapatır.
- **e-Devlet veya öğrenci kartıyla giriş** (Samsun KOHA, BEUN): etik kurul protokolü kişisel veri toplanmamasını şart koşuyor. Uyarı puanları yalnızca `ANON-XXXXXX` kimliğine bağlı.

## 5. Yeni tasarım

- **Odak noktası salon planı.** Plan, EBF Kütüphanesi krokisinden çiziliyor (bkz. bölüm 9). Geniş ekranda sayılar, süzgeçler ve oturum paneli planın solundaki boşlukta durur; telefonda planın üstünde. Sarı nokta favoriyi gösterir.
- **Durum renkleri** bağlam dosyasındaki gibi: Boş `#16a34a`, Dolu `#dc2626`, Molada `#d97706`. Yeni “Ayrıldı” durumu çizgili mor (`#4f46e5`): sahibi yolda.
- **Ana cümle** sayaçlar yerine doğrudan cevabı verir: “37 masanın 31'inde yer var.”
- **Yazı tipleri:** başlıklarda Bricolage Grotesque; gövdede düşük görme için tasarlanmış Atkinson Hyperlegible (Braille Institute).
- **Kaynak etiketleri:** her yeni özelliğin yanında kaynağını gösteren küçük yeşil etiket var.
- Alt menü: Salon, Masam, Kaynaklar, (gizli) Araştırma, Ayarlar.

## 6. Durum makinesi

Durumlar masadaki tek bir yer (kişi) içindir. Masa, içindeki kişi sayısı sınıra ulaşınca dolu görünür (bölüm 10).

```
BOŞ ──listeden "Yoldayım"──▶ AYRILDI (10 dk) ──masada QR/kod──▶ DOLU
BOŞ ──masada QR/kod──────────────────────────────────────────▶ DOLU
DOLU ──kısa/uzun mola──▶ MOLADA ──süre bitti──▶ TOLERANS (5 dk) ──dönmedi──▶ BOŞ + uyarı puanı
MOLADA/TOLERANS ──"Moladan döndüm"──▶ DOLU
DOLU ──başkası bildirdi──▶ (10 dk) ──sahibi kodu girdi──▶ DOLU / ──girmedi──▶ BOŞ + uyarı puanı
AYRILDI ──10 dk geçti──▶ BOŞ + uyarı puanı
DOLU ──süre doldu / bitir──▶ BOŞ
```

Kalan süreler 1.2'deki gibi hedef zaman damgası farkıyla hesaplanır. Firebase modunda masalar, anonim kullanıcı sayaçları ve olaylar `v2/` altında tutulur; 1.2'nin verisine dokunulmaz.

## 7. Araştırma için yeni ölçümler

Araştırma panelinde ve CSV/JSON dışa aktarımında yeni alanlar var: `ayirmadan`, `oturum_hakki_dk`, `mola_turu`, `yemek_saati`, `uzatildi`, `tur` (uyarı puanı türü). Panel şu oranları gösterir:

- Ayırıp gelmeyenlerin oranı (Yoldayım akışının işe yarayıp yaramadığı)
- Toleransta dönenlerin oranı (5 dk toleransın etkisi)
- Kısa ve uzun mola ortalamaları
- Bildirim sayısı ve bunların kaçının masayı boşalttığı
- Uyarı puanı ve uzatma sayıları

Bu ölçümler, DBR döngüsünde 1.2 ile 2.0'ı karşılaştırmak için kullanılabilir.

## 8. Nasıl denenir

1. `python3 -m http.server 8000` → `http://localhost:8000/?admin=1`
2. Ayarlar'dan **Hızlı test modu**nu aç (1 dk = 1 sn; deneme için masa kodları ekranda görünür).
3. Bir masada **Yoldayım, 10 dk ayır** → kodu gir → **Çalışmaya başla**.
4. **15 dk mola** al, 15 saniye bekle: tolerans başlar, masa yanıp söner; 5 saniye daha bekle, masa boşalır ve Masam sekmesinde uyarı puanı görünür.
5. Başka bir dolu masanın sayfasında kodu girip **Masa boş görünüyor** de; sahibi 10 saniyede dönmezse masa boşalır.
6. Giriş tabelası için: `http://localhost:8000/?tabela=1`.

## 9. Gerçek kütüphane yerleşimi

27 Aralık 2026'da örnek 12 masalık plan kaldırıldı; yerine fotoğraflardan çizilen EBF Kütüphanesi krokisi kondu. 29 Aralık'ta eksik fotoğraflarla bütün alanlar eklendi (2.3.0).

| Alan | Kodlar | Nasıl ayrılır | Sınır |
|---|---|---|---|
| Ana salon, açık bölüm (S1–S12) | M-01 … M-31, M-36 | Kişi başına yer | 2, yoğunlukta 4 |
| Ana salon, duvar kenarı (D1–D4) | M-32 … M-35 | Kişi başına yer | 2, yoğunlukta 4 |
| Ana salon, banko yanı (G) | M-37 | Kişi başına yer | 2 |
| Bireysel odalar | K1 … K6 | Oda bütünüyle | 1 ya da 2 kişi |
| Grup salonları | Salon 1 … Salon 4 | Salon bütünüyle | En az 4; en çok 6, 12, 7 ve 7 |
| Bilgisayar sınıfı | B1 … B12, B15 … B29 (27 tane) | Bilgisayar başına | 1 kişi |

- Ana salonda sol ve sağ sıralar simetrik ve eşit aralıklı çizildi. Bilgisayar sınıfının sıra düzeni krokideki gibi; telefonda dokunulabilsin diye aralıklar daraltıldı.
- Oda ya da salon ayırırken kişi sayısı seçilir. Tek oturum açılır; süre, mola ve uyarı puanı oturumu açana yazılır.
- Grup salonları 09.00–17.30 dışında kapalı görünür. Oturum ve uzatma kapanışı geçmez. Hızlı test modunda saat aranmaz.
- Kapı duyurusuna göre salon için kütüphane şefliğine başvuruluyor. Uygulama bunu gösterir ve ayırmanın başvurunun yerine geçmediğini yazar.
- Dekanlık duyurusu, 15 dakikadan uzun ayrılanın eşyasını yanına almasını istiyor. Uygulama bunu uzun molada hatırlatır.
- Bütün yerleşim [`yerlesim.js`](../yerlesim.js) dosyasında; uygulama ve `qr.html` aynı dosyayı okur. Yeni masa için gruba bir satır eklemek yeterli.
- M-01 … M-12 etiketlerinin QR bağlantıları ve 4 haneli kodları değişmedi, ama bu numaralar artık krokideki S1–S4 masalarını gösteriyor.
- 2.0.0 ile sonraki sürümlerin kayıtlarında aynı masa numarası farklı masayı gösterir. Analizde `surum` alanına göre ayır. `grup` alanı S1, D2 gibi grup kodunu, `alan` alanı ana salon, bireysel odalar gibi bölümü tutar.

## 10. Ana salonda masayı paylaşma (2.2.0)

- Her öğrencinin aynı masada kendi süresi, molası ve uzatması var. Biri ayrılınca ya da molası dolunca yalnızca onun yeri boşalır.
- Masa normalde 2 kişide dolar. Bütün masalarda en az 2 kişi olunca sınır 4'e çıkar; bir masa 2'nin altına inince yeniden 2 olur. Oturanlar etkilenmez. Sayılar `yerlesim.js` içindeki `kapasite` alanındadır.
- Boş görünen yerin kime ait olduğu bilinemez. Bu yüzden bildirimde masada çalışan herkese sorulur. Paylaşılan masada yanıt vermeyenin yeri boşalır ama uyarı puanı yazılmaz.
- Yeni kayıt alanları: `masadaki_kisi`, `masa_siniri`, `sorulan_kisi`.

## Sınırlılıklar

- Konum doğrulamadaki kütüphane koordinatı yaklaşık; pilot öncesi kapıda ölçülüp `CONFIG.geo` güncellenmeli.
- Yoğunluk tahminindeki başlangıç profili örnektir; gerçek veri biriktikçe kendiliğinden yerini alır.
- Masa özelliklerinden yalnızca pencere kenarı işaretli (krokiden). Priz, lamba ve erişilebilirlik yerinde bakılınca `yerlesim.js`'e eklenmeli.
- Grup salonlarının en az kişi sayısı (4) kesin değil; duyuruda yazmıyor. `yerlesim.js` içindeki `enAzKisi` ile değişir. En çok kişi sayısı fotoğrafta görülen sandalye kadardır.
- Bireysel odanın en çok 2 kişiye verilmesi, içindeki 2 sandalyeye dayanan bir kabuldür.
- Salon 4'ün diğer salonlara göre yeri tahminidir. Bilgisayar sınıfının adı ve binadaki yeri bilinmiyor; fotoğraflarda en az 29 bilgisayar sayıldı. Bunların 2'si girişteki görevli masasında ve öğrenciye kapalı.
- “Yoğunluk” kuralı uygulamanın kabulüdür: her masada en az 2 kişi olunca sınır 4'e çıkar. Kütüphanedeki gerçek işleyişle karşılaştırılmalı.
- Uyarı puanları cihaza atanan anonim kimliğe bağlı. Tarayıcı verisini silen öğrenci puanlarını sıfırlar; bu, anonimlik için bilerek kabul edilen bir ödünleşimdir.
