# Dijital Düzen: Prototip Planı

**BOZ405u10a01 · ÖDEV01001 – Prototip Planı Hazırlama**

| | |
| --- | --- |
| **Proje** | Dijital Düzen: Üniversite Kütüphanelerinde QR Kod Tabanlı Akıllı Alan Yönetimi |
| **Hazırlayan** | Ahmet Bera Kızıloğlu, Bilgisayar ve Öğretim Teknolojileri Öğretmenliği, 4. sınıf |
| **Uygulama alanı** | Ankara Üniversitesi Eğitim Bilimleri Fakültesi Kütüphanesi çalışma salonu (12 masa) |
| **Prototip** | https://ahmetberakiziloglu.github.io/akilli-kutuphane-projesi/ (v1.2) |
| **Kaynak kod** | https://github.com/AhmetBeraKiziloglu/akilli-kutuphane-projesi |
| **Tarih** | 16 Aralık 2026 (Hafta 2) |

---

## Adım 1: Kısa Özet

Üniversite kütüphanelerinde, özellikle sınav dönemlerinde, öğrenciler masaya çanta veya kitap bırakıp saatlerce dönmüyor. Bu "hayalet rezervasyonlar" yüzünden salon dolu görünüyor, öğrenciler boş yer bulmak için katları dolaşıyor, zaman ve motivasyon kaybediyor. Sorunun kaynağı kapasite eksikliği değil, belirsizlik ve adaletsiz yer tutma alışkanlığıdır.

**Dijital Düzen**, bu sorunu sensör ya da kamera kullanmadan, masaya yapıştırılan bir QR etiketi ve öğrencinin kendi telefonuyla çözen bir web uygulamasıdır. Öğrenci salonun canlı durumunu telefonundan görür; boş (yeşil), dolu (kırmızı) ve moladaki (turuncu) masaları ayırt eder. Seçtiği masadaki QR kodu okutunca 3 saatlik çalışma oturumu başlar. Kısa bir ara için 15 dakikalık mola sayacını başlatabilir; mola bitmeden 3 dakika önce telefonu uyarır, dönmezse masa otomatik olarak boşalır ve başkasına açılır.

**Hedef kitle:** Kütüphanenin çalışma salonlarını kullanan üniversite öğrencileri (birincil), kütüphane personeli (ikincil) ve kullanım verisini inceleyen araştırmacı.

**Temel işlev:** Masaların durumunu görünür kılmak ve herkese eşit uygulanan bir zaman kuralıyla (180 dk oturum, 15 dk mola) masa kullanımını adil hâle getirmek.

**Uygulanabilirlik:** Donanım maliyeti sıfıra yakındır; mevcut masalar, Wi-Fi/mobil internet ve öğrencilerin telefonları yeterlidir. Uygulama kurulum gerektirmeyen tek bir web sayfasıdır ve ücretsiz olarak yayınlanır.

**İnovasyon:** Çözüm teknolojiden çok bir *kural tasarımıdır*. Koltuk sensörleri çantanın ağırlığıyla kandırılabilirken, QR + süre sınırı eşya bırakarak yer tutmayı doğrudan anlamsız hâle getirir. Uygulama aynı zamanda kişisel veri toplamadan anonim kullanım verisi üreterek eğitim araştırmasına (Tasarım Tabanlı Araştırma) veri sağlar.

## Adım 2: Prototip Tipi

**Seçilen tip: Yüksek sadakatli (high fidelity), çalışan fonksiyonel prototip.** Süreç kâğıt üzerindeki düşük sadakatli taslaklarla başladı (bkz. Şekil 1), ardından doğrudan çalışan web prototipine geçildi.

**Gerekçeler:**
1. Projenin asıl değeri *zamana bağlı davranışta* yatıyor: geri sayım, mola uyarısı, otomatik boşaltma. Bu deneyim kâğıt veya statik mockup ile test edilemez; kullanıcının gerçek bir sayacı görmesi ve uyarıyı telefonunda hissetmesi gerekir.
2. QR okutma, gerçek bir telefon ve gerçek bir bağlantı ile denenmelidir.
3. Araştırma için anonim kullanım verisi (masa bulma süresi, oturum ve mola süreleri) gerekir; bunu yalnızca çalışan bir prototip üretebilir.

**Kaynak ve zaman kısıtlarına uygunluk:** Uygulama tek bir HTML dosyasıdır, sunucu gerektirmez ve GitHub Pages üzerinde ücretsiz yayınlanır. "Hızlı test modu" (1 dakika = 1 saniye) sayesinde 3 saatlik oturum ve 15 dakikalık mola, sınıfta birkaç dakikada gösterilebilir. Yerel modda tek cihazla çalışırken, Firebase adresi eklendiğinde ek kod yazmadan çok cihazlı canlı moda geçer. Bu yaklaşım 6 haftalık ders takvimine ve öğrenci bütçesine uygundur.

Düşük sadakatli taslaklar tamamen bırakılmamıştır. Buxton'ın (2007) vurguladığı gibi eskiz, "doğru tasarımı" bulmak için ucuz ve hızlı bir araçtır; bu nedenle ekran yerleşimleri ve kullanıcı akışı önce kâğıtta denenmiş, ardından koda aktarılmıştır. Yüksek sadakatli prototipin riski, kullanıcıların görsel ayrıntılara takılıp akışla ilgili geri bildirimi atlamasıdır. Bu risk, testlerde görev tabanlı senaryolar ve "sesli düşünme" tekniği kullanılarak azaltılacaktır.

## Adım 3: Malzeme İhtiyaç Listesi (BOM / MİL)

Prototip, bir çalışma salonundaki **12 masa** (6 Sessiz Salon, 6 Grup Çalışma Alanı) için planlanmıştır. Her kalem için daha ucuz alternatif değerlendirilmiş, seçim gerekçesi yazılmıştır.

| Parça Adı | Adet | Birim Fiyat (₺) | Toplam Maliyet (₺) |
| :--- | :---: | ---: | ---: |
| Suya/sürtünmeye dayanıklı PVC masa QR etiketi (M-01 – M-12) | 12 | 12,50 | 150,00 |
| Yedek PVC QR etiketi | 6 | 12,50 | 75,00 |
| Akrilik masaüstü bilgilendirme standı (A6) | 2 | 85,00 | 170,00 |
| A4 laminasyonlu kural ve kullanım panosu | 2 | 35,00 | 70,00 |
| Aydınlatılmış onam, anket ve gözlem formu baskısı | 40 | 3,00 | 120,00 |
| Yüzey temizleme ve etiket sabitleme sarf seti | 1 | 90,00 | 90,00 |
| Yapay zekâ destekli geliştirme platformu aboneliği (1 ay, 20 $) | 1 | 700,00 | 700,00 |
| Web barındırma (GitHub Pages) | 1 | 0,00 | 0,00 |
| Firebase Realtime Database (Spark ücretsiz plan) | 1 | 0,00 | 0,00 |
| Mobil test cihazları ve geliştirme bilgisayarı (mevcut) | 3 | 0,00 | 0,00 |
| **TOPLAM** | | | **1.375,00** |

Kur: 1 $ ≈ 35,00 ₺.

**Rasyonel maliyetlendirme ve alternatifler:**

| Kalem | Alternatif | Karar |
| --- | --- | --- |
| PVC etiket (12,50 ₺) | Kâğıt + soğuk laminasyon (≈4 ₺) | PVC seçildi: masada silinme ve ıslanmaya dayanıklı, sık temizlenen yüzeyde uzun ömürlü. Yedek 6 etiket kâğıtla değiştirilebilir. |
| Akrilik stand | Karton stand (≈20 ₺) | Akrilik 2 adet ile sınırlandı (salon girişi ve grup alanı); masalara stand yerine etiket üzerindeki kısa metin yeterli. |
| Google Play yayını (25 $ ≈ 875 ₺) | PWA (ana ekrana ekle) | Prototipte **ertelendi**. PWA aynı deneyimi ücretsiz sunuyor; mağaza yayını TÜBİTAK projesinin sonraki aşamasında. |
| Sunucu / barındırma | Ücretli hosting | GitHub Pages ücretsiz ve HTTPS veriyor; kamera ve bildirim izinleri için HTTPS zorunlu. |
| Koltuk sensörü, kamera | 12 masa × ≈1.500 ₺ = 18.000 ₺+ | Elendi: çantanın ağırlığı sensörü kandırır, kamera gizlilik sorunu doğurur. |

TÜBİTAK 2209-A projesinin tamamı (pilot dahil) için talep edilen bütçe 5.250 ₺'dir (bkz. TÜBİTAK önerisi taslağı).

## Adım 4: Teknik Plan

**Entegrasyon adımları (sırasıyla):**
1. **Kural tasarımı:** Masa durum makinesinin (BOŞ → DOLU → MOLADA → BOŞ) ve sürelerin (180/15/3 dk) belirlenmesi.
2. **Arayüz iskeleti:** Masalar ekranı, masa detayı, QR/masa seçimi, ayarlar (wireframe'den koda).
3. **Durum ve zaman motoru:** Kalan sürenin `hedef_zaman − şimdi` farkından hesaplanması, otomatik boşaltma kuralı.
4. **Veri katmanı:** `StorageService` soyutlaması; önce yerel depolama, ardından Firebase uyumlu sürüm.
5. **Anonim olay kaydı ve araştırmacı paneli:** `ANON-XXXXXX` kimliği, CSV/JSON dışa aktarım.
6. **QR etiketlerinin üretimi:** Her masa için `?desk=M-01` bağlantılı QR ve 4 haneli yedek kod; A4 baskı sayfası.
7. **Yayın:** GitHub Pages, PWA (çevrimdışı önbellek).
8. **Saha kurulumu:** Etiketlerin basılıp masalara yapıştırılması, panoların asılması.
9. **Canlı mod (pilot için):** Firebase veritabanının kurulması ve güvenlik kurallarının yazılması.

**Kritik bağımlılıklar:** Arayüz (2) ve zaman motoru (3) kural tasarımına (1) bağlıdır. Araştırmacı paneli (5) olay kaydını bekler. QR etiketleri (6) yayın adresinin (7) kesinleşmesini bekler; adres değişirse etiketler yeniden basılmalıdır. Saha kurulumu (8) hem etiketleri hem de kütüphane yönetiminin iznini bekler. Çok cihazlı pilot (9) ise etik kurul onayına bağlıdır.

**Teknik zorluklar ve çözümler:**

| Zorluk | Çözüm |
| --- | --- |
| Telefon kilitlenince sayaç durur | Süre saniye eksilterek değil, hedef zaman damgasından hesaplanır; uygulama açıldığında doğru kalan süre gösterilir. |
| Kamera izni verilmeyen cihazlar | Etiketin altındaki 4 haneli masa koduyla manuel giriş. |
| İki öğrencinin aynı anda aynı masayı alması | Firebase modunda ETag ile koşullu yazma; ikinci istek reddedilir. |
| Başkasının oturumunu bitirme | Oturumu yalnızca başlatan cihaz (anonim kimlik) yönetebilir. |
| Kişisel veri riski | Hiçbir kimlik bilgisi istenmez; rastgele anonim kimlik. |
| İnternet kesintisi | PWA önbelleği; yerel mod çevrimdışı çalışır. |

**Araç ve yazılımlar:** HTML5, CSS3, Vanilla JavaScript; Visual Studio Code; GitHub ve GitHub Pages; Firebase Realtime Database; qrcode-generator (MIT) kütüphanesi; Chrome DevTools ve Playwright (otomatik uçtan uca test); yapay zekâ destekli geliştirme platformu; A4 yazıcı ve PVC etiket baskısı.

## Adım 5: Test Planı

| | T1 · Görev tabanlı kullanılabilirlik | T2 · Mola ve otomatik boşaltma kuralı | T3 · QR ve 4 haneli kod ile erişim |
| --- | --- | --- | --- |
| **Açıklama** | Öğrenciden uygulamayı ilk kez açıp boş bir masa bulması, oturumu başlatması, molaya çıkıp dönmesi ve oturumu bitirmesi istenir. | Hızlı test modunda mola başlatılır; 3 dk uyarısının gelip gelmediği ve süre dolunca masanın kendiliğinden boşalıp loga düştüğü kontrol edilir. | Her masadaki QR farklı telefonlarla (Android/iOS) okutulur; kamera kullanmadan 4 haneli kodla giriş denenir. |
| **Metrikler** | Görev tamamlama oranı, masa bulma süresi (sn), hata sayısı, SUS kullanılabilirlik puanı, memnuniyet (5'li Likert) | Uyarının zamanında gösterilme oranı, otomatik boşaltma doğruluğu (beklenen/gerçekleşen), log tutarlılığı | QR okutma başarı oranı, okutmadan masa ekranına geçiş süresi (sn), kod girişi hata oranı |
| **Katılımcı / deney** | 6 öğrenci (sınıf arkadaşları, gönüllü) | 20 deneme (12 masa + 8 tekrar), 2 cihaz | 12 masa × 3 cihaz = 36 okutma; 5 kullanıcı ile kod girişi |
| **Başarı kriteri** | Görevlerin ≥ %90'ı yardımsız tamamlanır; ortalama masa bulma süresi ≤ 30 sn; SUS ≥ 70 | Uyarı ve boşaltma doğruluğu %100; her olay logda tam bir kez yer alır | QR başarı oranı ≥ %95; okutmadan ekrana geçiş ≤ 5 sn; kod girişi hata oranı ≤ %10 |

Geliştirici testleri (otomatik uçtan uca senaryolar) tamamlanmış ve hatasız geçmiştir. T1–T3, Hafta 3'te uygulanacaktır.

Testler gönüllü öğrencilerle, sözlü onam alınarak ve kişisel veri kaydedilmeden yapılacaktır. T1'de katılımcıya yalnızca görev kartı verilir, araştırmacı müdahale etmez; takılınan her nokta not edilir. T1 sonunda 10 maddelik Sistem Kullanılabilirlik Ölçeği (SUS) ve iki açık uçlu soru ("En çok neyi zor buldun?", "Neyi değiştirirdin?") uygulanır. T2 ve T3 hızlı test modunda yürütülür ve sonuçlar araştırmacı panelinden CSV olarak dışa aktarılarak doğrulanır.

## Adım 6: Görseller ve Belgeler

![Şekil 1. Düşük sadakatli wireframe](gorseller/wireframe.png)

*Şekil 1.* Üç temel ekranın düşük sadakatli wireframe'i: masalar, masa detayı ve gizli araştırmacı paneli. Kaynak: Yazar tarafından hazırlanmıştır (2026).

![Şekil 2. Sistem diyagramı](gorseller/sistem-diyagrami.png)

*Şekil 2.* Dijital Düzen sistem diyagramı: masa etiketi, telefon, web uygulaması, veri katmanı ve araştırmacı paneli. Kaynak: Yazar tarafından hazırlanmıştır (2026).

| Ana ekran | Salon haritası | Aktif oturum | Araştırmacı paneli |
| :---: | :---: | :---: | :---: |
| ![](ekran-goruntuleri/01-ana-ekran.png) | ![](ekran-goruntuleri/11-salon-haritasi.png) | ![](ekran-goruntuleri/05-aktif-oturum.png) | ![](ekran-goruntuleri/07-arastirma-paneli.png) |

*Şekil 3.* Çalışan prototipin (v1.2) ekran görüntüleri. Kaynak: Yazar tarafından hazırlanmıştır (2026).

Ek belgeler: [Teknik rapor](teknik-rapor.md), [kullanım kılavuzu](kullanim-kilavuzu.md), [QR etiket sayfası](../qr.html), [ilk vaka çalışması sunumu](../Akıllı_Kütüphane.pdf).

## Adım 7: Zaman Çizelgesi

![Şekil 4. 6 haftalık Gantt](gorseller/gantt-6-hafta.png)

*Şekil 4.* Altı haftalık Gantt şeması. Haftalar Çarşamba başlar. Kaynak: Yazar tarafından hazırlanmıştır (2026).

| Faz | Hafta | Süre | Bağımlılık |
| --- | --- | --- | --- |
| Keşif | H1 (9–15 Ara) | 1 hafta | — |
| Tasarım | H1–H2 | 2 hafta | Keşif çıktısı (problem tanımı) |
| Prototipleme | H1–H2 | 1,5 hafta | Tasarım (kurallar, wireframe) |
| Test | H3 (23–29 Ara) ve H5 (6–12 Oca) | 2 hafta | Çalışan prototip; ikinci test iterasyon sonrası |
| İterasyon | H4 (30 Ara–5 Oca) | 1 hafta | T1–T3 test bulguları |
| Sonuçlandırma | H6 (13–19 Oca) | 1 hafta | İkinci test sonuçları |

Fazlar sıralı ama örtüşen biçimde planlanmıştır. Tasarım ve prototipleme aynı haftalarda yürütülmüş, çünkü kodlanan her ekran tasarımı da sınamıştır. Test iki ayrı pencereye bölünmüştür: ilk test iterasyonu besler, iterasyon sonrası ikinci test ise sonuçlandırmanın girdisidir. Bu yapı, DBR döngüsünün altı hafta içinde iki kez tamamlanmasını sağlar.

Ayrıntılı haftalık görev tablosu: [alti-haftalik-calisma-plani.md](alti-haftalik-calisma-plani.md).

## Adım 8: İterasyon Planı

Aşağıdaki üç iyileştirme, ilk vaka çalışmasındaki kullanıcı testlerinden ve geliştirici testlerinden çıkan bulgulara dayanır. T1–T3 sonuçlarına göre öncelikleri güncellenecektir.

| # | İyileştirme | Neden (test bulgusu) | Beklenen fayda |
| --- | --- | --- | --- |
| 1 | **"15 dk yoldayım" geçici ayırma** | Vaka çalışması testinde öğrenciler "kütüphaneye varana kadar masa kapılır" kaygısını dile getirdi; yürüme süresi hesaba katılmamıştı. | Kütüphaneye gelmeden önce de planlama yapılabilir; masa arama kaygısı azalır. Süre dolarsa masa yine boşaldığı için yer tutma suistimali sınırlı kalır. |
| 2 | **Bekleyen yoksa "+1 saat uzat"** | Testte "sınavım var, sıra bekleyen yoksa neden kalkayım?" esneklik talebi geldi. | Öz-belirleme kuramındaki özerklik ihtiyacı desteklenir; kurallar adil kalırken gereksiz kesinti önlenir. |
| 3 | **İlk kullanımda 3 adımlı kısa rehber ve kural kartı** | Geliştirici testinde mola kuralının ve otomatik boşaltmanın ilk kez görenler için açık olmadığı, "neden masam boşaldı?" sorusunun çıkacağı görüldü. | Harici bilişsel yük azalır, kural uyumu ve adalet algısı artar; T1'deki hata sayısının düşmesi beklenir. |

Bu döngü Tasarım Tabanlı Araştırma (DBR) yaklaşımını izler: **tasarla → uygula → test et → analiz et → yeniden tasarla.** v1.0'da üç durumlu masa makinesi, v1.1'de mola uyarısı, bölge filtresi ve kod girişi, v1.2'de 12 masa, salon haritası ve QR indirme geliştirilmiştir. v1.3 yukarıdaki üç iyileştirmeyi içerecektir.

---

## Kaynakça

- Buxton, B. (2007). *Sketching user experiences: Getting the design right and the right design.* Morgan Kaufmann.
- Cross, N. (2008). *Engineering design methods: Strategies for product design* (4th ed.). Wiley.
- Interaction Design Foundation. (t.y.). *Prototyping.* https://www.interaction-design.org/literature/topics/prototyping
- Interaction Design Foundation. (t.y.). *Paper prototyping.* https://www.interaction-design.org/literature/topics/paper-prototyping
- Interaction Design Foundation. (t.y.). *Rapid prototyping.* https://www.interaction-design.org/literature/topics/rapid-prototyping
- Kirschner, P. A., Sweller, J., & Clark, R. E. (2006). Why minimal guidance during instruction does not work. *Educational Psychologist, 41*(2), 75–86.
- Ryan, R. M., & Deci, E. L. (2000). Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being. *American Psychologist, 55*(1), 68–78.
- Sweller, J. (2020). Cognitive load theory and educational technology. *Educational Technology Research and Development, 68*(1), 1–16.
- Walsh, A. (2011). Blurring the boundaries between our physical and electronic libraries: Location-aware technologies, QR codes and RFID tags. *The Electronic Library, 29*(4), 429–437.
- Wang, F., & Hannafin, M. J. (2005). Design-based research and technology-enhanced learning environments. *Educational Technology Research and Development, 53*(4), 5–23.

Tüm proje kaynakları ve doğrulama sonuçları: [kaynakca.md](kaynakca.md), [kaynakca-degerlendirmesi.md](kaynakca-degerlendirmesi.md).
