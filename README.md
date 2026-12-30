# Dijital Düzen

**Üniversite kütüphanelerinde QR kod tabanlı akıllı alan yönetimi.** Sensör ve donanım gerektirmeden, masaya yapıştırılan bir QR etiketi ile 3 saatlik adil çalışma oturumu ve 15 dakikalık mola kuralını uygulayan web/mobil prototip (güncel sürüm 2.3.2; EBF Kütüphanesi krokisine göre 37 masa, 6 bireysel oda, 4 grup salonu ve 27 bilgisayar).

> Proje: *Dijital Düzen: Üniversite Kütüphanelerinde QR Kod Tabanlı Akıllı Alan Yönetiminin Öğrenme Motivasyonuna Etkisi*
> Yürütücü: Ahmet Bera Kızıloğlu · Uygulama alanı: Ankara Üniversitesi Eğitim Bilimleri Fakültesi Kütüphanesi çalışma salonları
> Bağlam: TÜBİTAK 2209-A (2026 çağrısı) · BOZ405u10a01 ÖDEV01001 – Prototip Planı Hazırlama

**Canlı uygulama:** https://ahmetberakiziloglu.github.io/akilli-kutuphane-projesi/
**QR etiketleri:** https://ahmetberakiziloglu.github.io/akilli-kutuphane-projesi/qr.html

| Ana ekran | Aktif oturum | Mola | Araştırmacı paneli |
| :---: | :---: | :---: | :---: |
| ![Ana ekran](docs/ekran-goruntuleri/v2/10-telefon-ana-ekran.png) | ![Aktif oturum](docs/ekran-goruntuleri/v2/11-telefon-oturum.png) | ![Mola](docs/ekran-goruntuleri/v2/12-telefon-mola.png) | ![Araştırma](docs/ekran-goruntuleri/v2/13-telefon-arastirma.png) |

*Ekranlar 2.3.2 sürümünden; doluluklar ve araştırma kayıtları örnek.*

## Problem

Sınav dönemlerinde kütüphanede "yer yok" sorunu çoğu zaman kapasite eksikliğinden değil, masaya çanta veya kitap bırakılıp saatlerce dönülmeyen **hayalet rezervasyonlardan** ve boş masayı bulmak için katları dolaşmaktan kaynaklanır. Bu belirsizlik öğrencinin dikkatini dağıtır (harici bilişsel yük), zaman kaybettirir ve adalet algısını zedeler.

## Çözüm

| Durum | Renk | Kural |
| --- | --- | --- |
| **BOŞ** | Yeşil `#16a34a` | Kullanıma hazır. |
| **AYRILDI** | Mor `#4f46e5` | “Yoldayım” diyen öğrenciye **10 dakika** ayrılır. Gelinmezse yer boşalır, uyarı puanı yazılır. |
| **DOLU** | Kırmızı `#dc2626` | QR okutulunca ya da 4 haneli kod girilince **180 dakikalık** oturum başlar. Süre dolunca yer otomatik boşalır. |
| **MOLADA** | Turuncu/sarı `#d97706` | Günde **6 kez 15** ve **2 kez 60 dakikalık** mola. Bitime 3 dk kala uyarı verilir. 5 dakikalık toleransta da dönülmezse yer **BOŞ**'a düşer ve olay anonim olarak kaydedilir. |

Kalan süre ekrandaki sayaca değil, `hedef_zaman − şimdiki_zaman` farkına göre hesaplanır; uygulama kapatılıp açılsa da süre kaymaz.

### Özellikler

- **Dört alan:** ana salon (37 masa), 6 bireysel oda, 4 grup salonu ve 27 bilgisayar. Her alanın krokiden çizilmiş planı, canlı doluluk özeti, durum süzgeçleri ve önerisi var
- **Masa paylaşma:** ana salonda her öğrencinin aynı masada kendi oturumu olur (normalde 2, yoğunlukta 4 kişi). Oda ve grup salonu bütünüyle ayrılır
- QR etiketinden derin bağlantı (`?desk=M-01`), kamerayla uygulama içi QR okuma (destekleyen tarayıcılarda) ve **4 haneli kod** ile manuel giriş
- “Yoldayım” ayırması, mola hakları, son 30 dakikada bir kez +1 saat uzatma, günlük 6 saat sınırı
- Boş görünen yeri bildirme, uyarı puanı, 3 favori ve saatlik yoğunluk tahmini
- Mola bitimine 3 dakika kala görsel + titreşimli uyarı (ve izin verilirse bildirim)
- **Gizli araştırmacı paneli** (logoya art arda 5 kez dokun ya da `?admin=1`): ortalama oturum ve mola süresi, ayırıp gelmeyenlerin oranı, alanlara göre kullanım grafiği, zaman damgalı anonim olay kayıtları, **CSV / JSON dışa aktarım**
- **Giriş tabelası** (`?tabela=1`): kapıdaki ekran için dört alanın boş yer sayısı
- **Hızlı test modu** (1 dk = 1 sn) ile sunumda tüm akışı birkaç dakikada gösterme
- Kişisel veri toplanmaz: her cihaza rastgele `ANON-XXXXXX` kimliği atanır
- Çevrimdışı çalışabilen PWA: telefona "Ana ekrana ekle" ile uygulama gibi kurulur
- Yazdırılabilir A4 QR etiket sayfası (`qr.html`): 74 etiket, alana göre seçilebilir

Özelliklerin kaynağı ve yerleşimin ayrıntısı [13. bölümde](#13-dijital-düzen-20-prototipi).

## Hızlı başlangıç

Kurulum veya derleme yoktur; uygulama `index.html`, masa yerleşimi `yerlesim.js` dosyasındadır.

```bash
git clone https://github.com/AhmetBeraKiziloglu/akilli-kutuphane-projesi.git
cd akilli-kutuphane-projesi
python3 -m http.server 8000
# tarayıcıda: http://localhost:8000
```

### Veri modu: yerel veya canlı (Firebase)

- **Yerel görünüm (varsayılan):** Masa durumları ve kayıtlar yalnızca o cihazın tarayıcısında tutulur. Sunum, ders ve tek cihazlı demo için idealdir.
- **Canlı mod:** `index.html` içindeki `CONFIG.firebaseDatabaseURL` alanına Firebase Realtime Database adresini yazınca tüm telefonlar aynı masa durumunu anlık görür. Adımlar: [docs/teknik-rapor.md › Firebase kurulumu](docs/teknik-rapor.md#7-firebase-ile-canlı-senkronizasyon-kurulumu).

## Teslimler ve raporlar

Her belgenin hem GitHub'da okunabilen hâli hem de PDF'i vardır.

- [1. Prototip planı (Ödev1001)](#1-prototip-planı-ödev1001)
- [2. Prototip raporu](#2-prototip-raporu)
- [3. Araştırma raporu ve yöntem planı](#3-araştırma-raporu-ve-yöntem-planı)
- [4. TÜBİTAK 2209-A araştırma önerisi taslağı](#4-tübi̇tak-2209-a-araştırma-önerisi-taslağı)
- [5. 6 haftalık çalışma planı](#5-6-haftalık-çalışma-planı)
- [6. Kaynakça değerlendirmesi](#6-kaynakça-değerlendirmesi)
- [7. Teknik rapor](#7-teknik-rapor)
- [8. Kullanım kılavuzu](#8-kullanım-kılavuzu)
- [9. Araştırma ve etik protokolü](#9-araştırma-ve-etik-protokolü)
- [10. Tasarım odaklı düşünme vaka çalışması](#10-tasarım-odaklı-düşünme-vaka-çalışması)
- [11. Dünyadaki benzer uygulamalar](#11-dünyadaki-benzer-uygulamalar)
- [12. Etik kurul başvuru belgeleri](#12-etik-kurul-başvuru-belgeleri)
- [13. Dijital Düzen 2.0 prototipi](#13-dijital-düzen-20-prototipi)
- [14. Hafta 3 test formları (T1–T3 ve SUS)](#14-hafta-3-test-formları-t1t3-ve-sus)
- [15. EBF Kütüphanesi krokisi](#15-ebf-kütüphanesi-krokisi)

### 1. Prototip planı (Ödev1001)

BOZ405u10a01 ÖDEV01001 "Prototip Planı Hazırlama" ödevinin 8 adımı: kısa özet, prototip tipi, malzeme listesi (BOM), teknik plan, T1–T3 test planı, görseller, Gantt şeması ve iterasyon planı.

📄 [Belgeyi oku](docs/prototip-plani.md) · 📥 [PDF](docs/pdf/DijitalDuzen_Odev1001.pdf)

### 2. Prototip raporu

Çalışan prototipin ekran ekran tanıtımı. Her ekran için ne gösterdiği, öğrencinin orada ne yaptığı ve hangi ihtiyacı karşıladığı; wireframe ve sistem diyagramının açıklamaları, gereksinim izlenebilirlik tablosu, geliştirici testleri ve sınırlılıklar.

📄 [Belgeyi oku](docs/prototip-raporu.md) · 📥 [PDF](docs/pdf/DijitalDuzen_Prototip_Raporu.pdf) · 🖼️ [Ekran görüntüleri (1.2 sürümü)](docs/ekran-goruntuleri) · [Wireframe ve diyagramlar](docs/gorseller)

### 3. Araştırma raporu ve yöntem planı

Araştırmanın şu anda hangi aşamada olduğu, araştırma soruları, tasarım tabanlı araştırma (DBR) yöntem planı, veri toplama ve analiz yöntemleri ve hocaya sunum akışı.

📄 [Belgeyi oku](docs/arastirma-raporu.md) · 📥 [PDF](docs/pdf/DijitalDuzen_Arastirma_Raporu.pdf)

### 4. TÜBİTAK 2209-A araştırma önerisi taslağı

TÜBİTAK 2209-A başvuru formunun bölümlerine göre hazırlanmış taslak: özet, özgün değer, yöntem, iş-zaman çizelgesi, risk yönetimi, yaygın etki ve bütçe.

📄 [Belgeyi oku](docs/tubitak-2209a-arastirma-onerisi.md) · 📥 [PDF](docs/pdf/DijitalDuzen_TUBITAK_2209A_Taslak.pdf)

### 5. 6 haftalık çalışma planı

Çarşamba başlangıçlı 6 haftalık görev tablosu (H1: 9–15 Aralık 2026, H6: 13–19 Ocak 2027), Gantt şeması ve süreçler arası ilişkiler.

📄 [Belgeyi oku](docs/alti-haftalik-calisma-plani.md) · 📥 [PDF](docs/pdf/DijitalDuzen_6_Haftalik_Plan.pdf)

### 6. Kaynakça değerlendirmesi

Kaynakçadaki 15 kaynağın tek tek doğrulanması, bulunan hatalar ve yapılan düzeltmeler. Düzeltilmiş kaynakça ayrıca [kaynakca.md](docs/kaynakca.md) dosyasındadır.

📄 [Belgeyi oku](docs/kaynakca-degerlendirmesi.md) · 📥 [PDF](docs/pdf/DijitalDuzen_Kaynakca_Degerlendirmesi.pdf) · 📚 [Kaynakça](docs/kaynakca.md)

### 7. Teknik rapor

Uygulamanın mimarisi, `StorageService` veri katmanı, masa durum makinesi, veri modeli ve olay şeması, Firebase kurulumu ve güvenlik kuralları, test sonuçları.

📄 [Belgeyi oku](docs/teknik-rapor.md)

### 8. Kullanım kılavuzu

Öğrenci, araştırmacı ve kütüphane görevlisi için adım adım kullanım ve QR etiketlerinin basılması.

📄 [Belgeyi oku](docs/kullanim-kilavuzu.md)

### 9. Araştırma ve etik protokolü

Örneklem, veri toplama araçları, aydınlatılmış onam metni, FAIR veri yönetimi ve veri sözlüğü.

📄 [Belgeyi oku](docs/arastirma-ve-etik-protokolu.md)

### 10. Tasarım odaklı düşünme vaka çalışması

Projenin çıkış noktası olan BÖZ405 Design Thinking vaka çalışması ve sunumu.

📄 [Belgeyi oku](docs/tasarim-odakli-dusunme-vaka-calismasi.md) · 📥 [Sunum PDF](Akıllı_Kütüphane.pdf)

### 11. Dünyadaki benzer uygulamalar

Kütüphane masa rezervasyonu ve doluluk takibi yapan 100'den fazla sistemin listesi: ticari ürünler (LibCal, Affluences, Waitz vb.), Avrupa, Kuzey Amerika, Asya-Pasifik ve Türkiye'deki kurum sistemleri, akademik prototipler ve açık kaynak projeler. Her biri için ülke/kurum, özellikler, teknoloji ve bağlantı; sonunda Dijital Düzen ile karşılaştırma tablosu.

📥 [PDF](docs/pdf/DijitalDuzen_Benzer_Uygulamalar.pdf)

### 12. Etik kurul başvuru belgeleri

Ankara Üniversitesi Etik Kurulu'na sunulacak doldurulmuş belgeler. İletişim bilgileri, tarih ve imza alanları boş bırakılmıştır; başvuru öncesinde elle doldurulup imzalanacaktır.

📥 [Başvuru formu](docs/pdf/etik-kurul/1_Etik_Kurul_Basvuru_Formu.pdf) · 📥 [Başvuru dilekçesi](docs/pdf/etik-kurul/2_Basvuru_Dilekcesi.pdf) · 📥 [Aydınlatılmış onam formu](docs/pdf/etik-kurul/3_Aydinlatilmis_Onam_Formu.pdf)

### 13. Dijital Düzen 2.0 prototipi

Benzer uygulamalar listesinden Dijital Düzen'e en çok benzeyen sistemler (Samsun KOHA pilotu, BEUN Cep Kütüphanem, Shenzhen Ü., LibCal Seats, Chope@NUS, Affluences) seçildi ve 12 yeni özellik eklendi: 10 dakikalık “yoldayım” ayırması, günlük 6 kısa + 2 uzun mola hakkı, 5 dk tolerans, boş görünen masayı bildirme, adil kullanım puanı, konum doğrulama, tercihe göre masa önerisi, favoriler, süre uzatma, yoğunluk tahmini ve giriş tabelası. Her özelliğin hangi sistemden alındığı belgede ve uygulamanın Kaynaklar sekmesinde yazılı. 1.2 sürümü `v1/` altında olduğu gibi duruyor.

Ana adreste artık 2.0 açılıyor; eski 1.2 sürümü `v1/` altında.

▶️ [Prototipi aç](./) · ⏪ [1.2 sürümü](v1/) · 📄 [Tasarım belgesi](docs/prototip-v2-tasarim.md) · 📥 [Kaynaklar PDF](docs/pdf/DijitalDuzen_2_Kaynaklar.pdf) · 🖼️ [Ekran görüntüleri](docs/ekran-goruntuleri/v2/)

![Dijital Düzen 2.0 salon ekranı](docs/ekran-goruntuleri/v2/01-salon.png)

**Gerçek kütüphane yerleşimi (29 Aralık 2026):** Plan EBF Kütüphanesi krokisinden çiziliyor ve dört alanı kapsıyor: ana salon (37 masa, M-01 … M-37), 6 bireysel oda (K1–K6), kütüphanenin dışındaki 4 grup salonu ve öğrencilere açık 27 bilgisayarlı sınıf (B1–B12, B15–B29). Hepsinde ayırma, QR ile oturum, mola, bildirim ve otomatik boşalma çalışıyor. Ana salonda bir masaya birden fazla öğrenci ayrı ayrı oturabiliyor: masa normalde 2 kişide doluyor, hiçbir masada 2 kişilik yer kalmayınca sınır 4'e çıkıyor (bankonun yanındaki masa hep 2 kişilik). Odalar ve grup salonları bütünüyle ayrılıyor; grup salonu en az 4 kişi istiyor ve 09.00–17.30 dışında kapalı. Yerleşim ve bu kurallar [`yerlesim.js`](yerlesim.js) dosyasında; bir şey değişince yalnızca o dosya düzenleniyor. Yukarıdaki raporlar ve 1.2 sürümü 12 masalık ilk düzeni anlatır.

### 14. Hafta 3 test formları (T1–T3 ve SUS)

23–29 Aralık test haftası için yazdırmaya hazır formlar: T1 görev tabanlı kullanılabilirlik testi (görev kartı, K01–K06 gözlem sayfaları, özet), T2 mola ve otomatik boşaltma testi (20 deneme), T3 QR ve 4 haneli kodla erişim testi (36 okutma + 5 kod girişi) ve Sistem Kullanılabilirlik Ölçeği (SUS) anketi ile puanlama tablosu. Formlarda kişisel veri alanı yoktur, yalnızca katılımcı kodu kullanılır. Her formun Word hâli de aynı klasörde.

📥 [Tüm formlar (tek PDF)](docs/pdf/test-formlari/Tum_Test_Formlari_Yazdirma.pdf) · 📥 [T1](docs/pdf/test-formlari/T1_Gorev_Tabanli_Kullanilabilirlik_Formu.pdf) · 📥 [T2](docs/pdf/test-formlari/T2_Mola_ve_Otomatik_Bosaltma_Formu.pdf) · 📥 [T3](docs/pdf/test-formlari/T3_QR_ve_Kod_Erisim_Formu.pdf) · 📥 [SUS anketi](docs/pdf/test-formlari/SUS_Kullanilabilirlik_Anketi.pdf) · 📁 [Klasör (Word dosyaları dahil)](docs/pdf/test-formlari)

### 15. EBF Kütüphanesi krokisi

Uygulamadaki planın dayandığı kroki. İlk sayfada kütüphanenin içi (37 masa, 6 bireysel oda) ve dışındaki 4 çalışma salonu, ikinci sayfada bilgisayar sınıfı (öğrencilere 27 bilgisayar) var. Aralık 2026'da çekilen fotoğraflardan çizildi, ölçeksizdir; kesin olmayan yerler krokinin üzerinde yazılıdır.

📥 [PDF (2 sayfa)](docs/kroki/EBF_Kutuphanesi_Krokisi.pdf) · 🖼️ [Kütüphane](docs/kroki/EBF_Kutuphanesi_Krokisi.png) · 🖼️ [Bilgisayar sınıfı](docs/kroki/EBF_Bilgisayar_Sinifi_Krokisi.png) · 📁 [Klasör (SVG dahil)](docs/kroki)

![EBF Kütüphanesi krokisi](docs/kroki/EBF_Kutuphanesi_Krokisi.png)

## Dosya yapısı

```
index.html              Dijital Düzen 2.0: uygulama (HTML + CSS + JS)
yerlesim.js             Dört alanın yerleşimi, kuralları ve plan çizimleri
v1/index.html           Önceki 1.2 sürümü
v2/index.html           Eski v2/ bağlantıları için ana adrese yönlendirme
qr.html                 Yazdırılabilir masa QR etiketleri ve 4 haneli kodlar
manifest.webmanifest    PWA tanımı
sw.js                   Çevrimdışı önbellek (service worker)
icon.svg                Uygulama simgesi
vendor/qrcode.js        QR kod üretici (Kazuhiko Arase, MIT lisansı)
docs/                   Raporlar, PDF'ler, krokiler, görseller (wireframe, sistem diyagramı, Gantt) ve ekran görüntüleri
```

## Lisans ve teşekkür

QR kod üretimi için [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT) kullanılmıştır. "QR Code", DENSO WAVE INCORPORATED'ın tescilli markasıdır. Anonim veri setleri CC BY 4.0 ile paylaşılmak üzere tasarlanmıştır.
