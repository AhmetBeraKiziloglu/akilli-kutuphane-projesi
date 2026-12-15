# Dijital Düzen

**Üniversite kütüphanelerinde QR kod tabanlı akıllı alan yönetimi.** Sensör ve donanım gerektirmeden, masaya yapıştırılan bir QR etiketi ile 3 saatlik adil çalışma oturumu ve 15 dakikalık mola kuralını uygulayan web/mobil prototip (v1.2, 12 masa).

> Proje: *Dijital Düzen: Üniversite Kütüphanelerinde QR Kod Tabanlı Akıllı Alan Yönetiminin Öğrenme Motivasyonuna Etkisi*
> Yürütücü: Ahmet Bera Kızıloğlu · Uygulama alanı: Ankara Üniversitesi Eğitim Bilimleri Fakültesi Kütüphanesi çalışma salonları
> Bağlam: TÜBİTAK 2209-A (2026 çağrısı) · BOZ405u10a01 ÖDEV01001 – Prototip Planı Hazırlama

**Canlı uygulama:** https://ahmetberakiziloglu.github.io/akilli-kutuphane-projesi/
**Masa QR etiketleri:** https://ahmetberakiziloglu.github.io/akilli-kutuphane-projesi/qr.html

| Ana ekran | Aktif oturum | Mola | Araştırmacı paneli |
| :---: | :---: | :---: | :---: |
| ![Ana ekran](docs/ekran-goruntuleri/01-ana-ekran.png) | ![Aktif oturum](docs/ekran-goruntuleri/05-aktif-oturum.png) | ![Mola](docs/ekran-goruntuleri/06-mola.png) | ![Araştırma](docs/ekran-goruntuleri/07-arastirma-paneli.png) |

## Problem

Sınav dönemlerinde kütüphanede "yer yok" sorunu çoğu zaman kapasite eksikliğinden değil, masaya çanta veya kitap bırakılıp saatlerce dönülmeyen **hayalet rezervasyonlardan** ve boş masayı bulmak için katları dolaşmaktan kaynaklanır. Bu belirsizlik öğrencinin dikkatini dağıtır (harici bilişsel yük), zaman kaybettirir ve adalet algısını zedeler.

## Çözüm

| Durum | Renk | Kural |
| --- | --- | --- |
| **BOŞ** | Yeşil `#16a34a` | Kullanıma hazır. |
| **DOLU** | Kırmızı `#dc2626` | QR okutulunca **180 dakikalık** oturum başlar. Süre dolunca masa otomatik boşalır. |
| **MOLADA** | Turuncu/sarı `#d97706` | **15 dakikalık** mola. Dönülmezse masa otomatik **BOŞ**'a düşer ve olay anonim olarak kaydedilir. Bitime 3 dk kala uyarı verilir. |

Kalan süre ekrandaki sayaca değil, `hedef_zaman − şimdiki_zaman` farkına göre hesaplanır; uygulama kapatılıp açılsa da süre kaymaz.

### Özellikler

- 12 masa (M-01 … M-12), canlı özet kartı (toplam / boş / dolu / molada), durum ve bölge filtreleri (*Sessiz Salon*, *Grup Çalışma Alanı*), masa kodu arama
- Kart görünümü ve kuşbakışı **salon haritası**
- Her masanın QR kodunu uygulama içinde görüntüleme ve **PNG / SVG indirme**
- QR etiketinden derin bağlantı (`?desk=M-01`), kamerayla uygulama içi QR okuma (destekleyen tarayıcılarda) ve **4 haneli masa kodu** ile manuel giriş
- Oturum başlat, molaya çık, *Moladan döndüm*, *Süreyi bitir ve masadan ayrıl*
- Mola bitimine 3 dakika kala görsel + titreşimli uyarı (ve izin verilirse bildirim)
- **Gizli araştırmacı paneli** (başlığa art arda 5 kez dokun ya da `?admin=1`): ortalama oturum ve mola süresi, otomatik boşa düşme sayısı, ortalama masa bulma süresi, masa bazlı kullanım grafiği, zaman damgalı anonim olay kayıtları tablosu, **CSV / JSON dışa aktarım**
- **Hızlı test modu** (1 dk = 1 sn) ile sunumda tüm akışı birkaç dakikada gösterme
- Kişisel veri toplanmaz: her cihaza rastgele `ANON-XXXXXX` kimliği atanır
- Çevrimdışı çalışabilen PWA: telefona "Ana ekrana ekle" ile uygulama gibi kurulur
- Yazdırılabilir A4 QR etiket sayfası (`qr.html`)

## Hızlı başlangıç

Kurulum veya derleme yoktur; uygulama tek bir `index.html` dosyasıdır.

```bash
git clone https://github.com/AhmetBeraKiziloglu/akilli-kutuphane-projesi.git
cd akilli-kutuphane-projesi
python3 -m http.server 8000
# tarayıcıda: http://localhost:8000
```

### Veri modu: yerel veya canlı (Firebase)

- **Yerel görünüm (varsayılan):** Masa durumları ve kayıtlar yalnızca o cihazın tarayıcısında tutulur. Sunum, ders ve tek cihazlı demo için idealdir.
- **Canlı mod:** `index.html` içindeki `CONFIG.firebaseDatabaseURL` alanına Firebase Realtime Database adresini yazınca tüm telefonlar aynı masa durumunu anlık görür. Adımlar: [docs/teknik-rapor.md › Firebase kurulumu](docs/teknik-rapor.md#7-firebase-ile-canlı-senkronizasyon-kurulumu).

## Belgeler

| Belge | İçerik |
| --- | --- |
| [Prototip planı (Ödev1001)](docs/prototip-plani.md) · [PDF](docs/pdf/DijitalDuzen_Odev1001.pdf) | Ödevin 8 adımı: özet, prototip tipi, BOM, teknik plan, test planı, görseller, Gantt, iterasyon planı |
| [Prototip raporu](docs/prototip-raporu.md) · [PDF](docs/pdf/DijitalDuzen_Prototip_Raporu.pdf) | Ekran ekran prototip tanıtımı: her ekranın işlevi ve karşıladığı ihtiyaç, wireframe ve sistem diyagramı açıklamaları, gereksinim izlenebilirlik tablosu, geliştirici testleri, sınırlılıklar |
| [Araştırma raporu ve yöntem planı](docs/arastirma-raporu.md) · [PDF](docs/pdf/DijitalDuzen_Arastirma_Raporu.pdf) | Araştırmanın şu anki aşaması, araştırma soruları, DBR yöntem planı, veri toplama ve analiz, sunum akışı |
| [TÜBİTAK 2209-A araştırma önerisi taslağı](docs/tubitak-2209a-arastirma-onerisi.md) · [PDF](docs/pdf/DijitalDuzen_TUBITAK_2209A_Taslak.pdf) | Özet, özgün değer, yöntem, iş-zaman çizelgesi, risk yönetimi, yaygın etki, bütçe |
| [6 haftalık çalışma planı](docs/alti-haftalik-calisma-plani.md) | Çarşamba başlangıçlı haftalık görev tablosu ve Gantt şeması |
| [Kaynakça değerlendirmesi](docs/kaynakca-degerlendirmesi.md) | 15 kaynağın tek tek doğrulanması ve düzeltmeler |
| [Teknik rapor](docs/teknik-rapor.md) | Mimari, `StorageService` katmanı, durum makinesi, veri modeli ve olay şeması, Firebase kurulumu ve güvenlik kuralları, test sonuçları, sınırlılıklar |
| [Kullanım kılavuzu](docs/kullanim-kilavuzu.md) | Öğrenci, araştırmacı ve kütüphane görevlisi için adım adım kullanım, QR etiketlerinin basılması |
| [Araştırma ve etik protokolü](docs/arastirma-ve-etik-protokolu.md) | DBR yöntemi, örneklem, veri toplama araçları, aydınlatılmış onam metni, FAIR veri yönetimi, veri sözlüğü |
| [Kaynakça](docs/kaynakca.md) | Doğrulanmış ve düzeltilmiş bibliyografya |
| [Tasarım odaklı düşünme vaka çalışması](docs/tasarim-odakli-dusunme-vaka-calismasi.md) | Projenin çıkış noktası olan BÖZ405 vaka çalışması ve sunumu ([PDF](Akıllı_Kütüphane.pdf)) |

## Dosya yapısı

```
index.html              Uygulamanın tamamı (HTML + CSS + JS, tek dosya)
qr.html                 Yazdırılabilir masa QR etiketleri ve 4 haneli kodlar
manifest.webmanifest    PWA tanımı
sw.js                   Çevrimdışı önbellek (service worker)
icon.svg                Uygulama simgesi
vendor/qrcode.js        QR kod üretici (Kazuhiko Arase, MIT lisansı)
docs/                   Raporlar, PDF'ler, görseller (wireframe, sistem diyagramı, Gantt) ve ekran görüntüleri
```

## Lisans ve teşekkür

QR kod üretimi için [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT) kullanılmıştır. "QR Code", DENSO WAVE INCORPORATED'ın tescilli markasıdır. Anonim veri setleri CC BY 4.0 ile paylaşılmak üzere tasarlanmıştır.
