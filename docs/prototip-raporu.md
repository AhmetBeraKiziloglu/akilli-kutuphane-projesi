# Dijital Düzen: Prototip Raporu

**Ekran ekran prototip tanıtımı ve gereksinim karşılama raporu**

| | |
| --- | --- |
| **Proje** | Dijital Düzen: Üniversite Kütüphanelerinde QR Kod Tabanlı Akıllı Alan Yönetimi |
| **Hazırlayan** | Ahmet Bera Kızıloğlu, Bilgisayar ve Öğretim Teknolojileri Öğretmenliği, 4. sınıf |
| **Ders** | BOZ405u10a01 Proje Geliştirme |
| **Prototip sürümü** | v1.2 (12 masa: M-01–M-06 Sessiz Salon, M-07–M-12 Grup Çalışma Alanı) |
| **Prototip adresi** | https://ahmetberakiziloglu.github.io/akilli-kutuphane-projesi/ |
| **Kaynak kod** | https://github.com/AhmetBeraKiziloglu/akilli-kutuphane-projesi |
| **Tarih** | 16 Aralık 2026 (Hafta 2) |

---

## 1. Raporun Amacı

Bu rapor, Ödev1001 kapsamında planlanan Dijital Düzen prototipinin şu anki çalışan hâlini belgeler. Her ekran için ne gösterdiği, kullanıcının orada ne yaptığı ve hangi ihtiyacı ya da kuralı karşıladığı açıklanmıştır. Raporun sonunda gereksinimlerin prototipte nasıl karşılandığını gösteren bir izlenebilirlik tablosu, yapılan geliştirici testlerinin sonuçları, prototipin sınırlılıkları ve sonraki adımlar yer alır.

Ekran görüntüleri prototipin kendisinden, 12 masalık örnek verilerle alınmıştır (6 boş, 4 dolu, 2 molada). Görüntülerdeki anonim kimlikler ve süreler örnek veridir; gerçek kullanıcı verisi içermez.

## 2. Prototipin Özeti

Dijital Düzen, kütüphane çalışma salonundaki "hayalet rezervasyon" sorununu (masaya eşya bırakıp uzun süre dönmeme) sensör veya kamera kullanmadan çözmeyi hedefleyen bir web uygulamasıdır. Her masaya bir QR etiketi yapıştırılır. Öğrenci telefonuyla QR kodu okutur, masa 180 dakikalığına onun olur. Kısa aralar için 15 dakikalık mola hakkı vardır; mola bitmeden 3 dakika önce uyarı gelir, dönülmezse masa otomatik olarak boşalır.

| Özellik | Prototipteki karşılığı |
| --- | --- |
| Platform | Tarayıcıda çalışan, telefona uygulama gibi kurulabilen (PWA) tek sayfa web uygulaması |
| Masa durumları | **BOŞ** (yeşil, #16a34a), **DOLU** (kırmızı, #dc2626), **MOLADA** (turuncu, #d97706) |
| Kurallar | Oturum 180 dk · Mola 15 dk · Mola bitmeden 3 dk önce uyarı · Dönülmezse otomatik boşaltma |
| Giriş yolları | QR okutma (doğrudan masa sayfası) veya QR altındaki 4 haneli masa kodu |
| Kimlik | Ad, e-posta veya öğrenci numarası istenmez; cihaza özel rastgele `ANON-XXXXXX` kimlik |
| Veri | Şu an "Yerel görünüm": durumlar yalnızca o cihazda tutulur. Firebase ile ortak (canlı) moda geçiş altyapısı hazır |
| Araştırma | Gizli araştırmacı paneli: özet istatistikler, masa kullanım dağılımı, olay kayıtları, CSV/JSON dışa aktarma |

## 3. Tasarım Çizimleri

### 3.1 Düşük sadakatli wireframe

![Şekil 1. Düşük sadakatli wireframe](gorseller/wireframe.png)

*Şekil 1. Dört ana ekranın kâğıt-kalem düzeyindeki yerleşimi ve aralarındaki geçişler.*

Wireframe, prototip kodlanmadan önce ekranların içerik önceliğini belirlemek için hazırlandı. Ana ekranda en üstte salonun genel durumu, hemen altında tek ve belirgin bir "QR tara / Masa seç" eylemi, sonra masa listesi yer alır. Masa detay ekranında tek bir ana buton bulunur (boşsa "çalışmaya başla", doluysa "molaya çık", moladaysa "moladan döndüm"). Bu sadelik, kütüphaneye yeni gelen ve acelesi olan bir öğrencinin düşünmeden doğru işlemi yapabilmesi için seçildi. Çalışan prototip bu yerleşime bağlı kalmıştır.

### 3.2 Sistem diyagramı

![Şekil 2. Sistem diyagramı](gorseller/sistem-diyagrami.png)

*Şekil 2. Masadaki QR etiketinden araştırma verisine kadar veri akışı.*

QR etiketi, masanın kimliğini taşıyan bir bağlantı içerir (`?desk=M-01`). Bağlantı açıldığında uygulama doğrudan o masanın sayfasına gider. Tüm okuma ve yazma işlemleri tek bir `StorageService` katmanından geçer. Bu katmanın bugün kullanılan hâli tarayıcının yerel deposudur; aynı arayüzle Firebase Realtime Database'e geçildiğinde bütün telefonlar aynı salon durumunu canlı olarak görür ve uygulamanın geri kalanında değişiklik gerekmez. Kural motoru (oturum ve mola sürelerini kontrol edip süresi dolan masaları boşaltan bölüm) süreleri hedef zamana göre hesaplar, böylece telefon kilitlense ya da sekme kapansa bile süreler doğru kalır. Her işlem anonim bir olay kaydı olarak saklanır ve araştırmacı panelinden dışa aktarılır.

## 4. Ekranlar

<table class="screens">
<tr><td class="shot"><img src="ekran-goruntuleri/01-ana-ekran.png"></td><td>

<h3>Ekran 1. Ana ekran (Çalışma alanı)</h3>

<p><b>Ne gösteriyor:</b> Salonun genel durumunu tek bakışta özetleyen kart (12 toplam, 6 boş, 4 dolu, 2 molada), "QR tara / Masa seç" butonu, masa kodu arama kutusu, durum filtreleri (Tümü, Boş, Dolu, Molada) ve bölge filtreleri (Sessiz Salon, Grup Çalışma Alanı). Sağ üstteki "Yerel görünüm" etiketi verinin hangi modda tutulduğunu belirtir.</p>

<p><b>Kullanıcı ne yapar:</b> Salona girmeden önce boş masa olup olmadığına bakar, istediği bölgeyi ya da yalnızca boş masaları filtreler.</p>

<p><b>Karşıladığı ihtiyaç:</b> Vaka çalışmasında öğrencilerin en çok yakındığı "boş yer bulmak için katları dolaşma" sorunu. Durum bilgisi sayılarla ve renklerle verilir, okumak için masaya kadar yürümek gerekmez.</p>

</td></tr>
<tr><td class="shot"><img src="ekran-goruntuleri/11-salon-haritasi.png"></td><td>

<h3>Ekran 2. Salon haritası</h3>

<p><b>Ne gösteriyor:</b> Ana ekrandaki "Kart görünümü / Salon haritası" seçicisiyle açılan basit kat planı. Masalar iki bölge (Sessiz Salon, Grup Çalışma Alanı) hâlinde, giriş işaretiyle birlikte gösterilir ve durum rengine boyanır. Dolu ve moladaki masaların üzerinde kalan süre yazar.</p>

<p><b>Kullanıcı ne yapar:</b> Hangi bölgede boş masa olduğunu tek bakışta görür ve masaya dokunarak masa detayına geçer.</p>

<p><b>Karşıladığı ihtiyaç:</b> Kullanıcının kendi planındaki "harita / kart görünümü" isteği. Mekânsal görünüm, liste görünümüne göre masayı salonda bulmayı kolaylaştırır.</p>

</td></tr>
<tr><td class="shot"><img src="ekran-goruntuleri/02-masa-listesi.png"></td><td>

<h3>Ekran 3. Masa listesi (kart görünümü)</h3>

<p><b>Ne gösteriyor:</b> Her masa için bir kart: masa kodu, bölgesi, durum etiketi ve dolu ya da moladaki masalarda ne zaman boşalacağı.</p>

<p><b>Kullanıcı ne yapar:</b> Masaları sırayla inceler, kalan sürelere bakarak birazdan boşalacak bir masa için bekleyip beklememeye karar verir.</p>

<p><b>Karşıladığı ihtiyaç:</b> Belirsizliği azaltmak. "Bu masa ne zaman boşalır?" sorusunun yanıtı ekranda olduğu için öğrenci masanın başında beklemek zorunda kalmaz.</p>

</td></tr>
<tr><td class="shot"><img src="ekran-goruntuleri/03-qr-masa-sec.png"></td><td>

<h3>Ekran 4. QR tara / Masa seç</h3>

<p><b>Ne gösteriyor:</b> Masaya gitmek için iki yol: telefonun kamerasıyla masadaki QR kodu okutmak ya da kamera kullanılamıyorsa QR etiketinin altındaki <b>4 haneli masa kodunu</b> girmek. Altında masaların durumlarıyla listesi bulunur.</p>

<p><b>Kullanıcı ne yapar:</b> Masaya oturduğunda QR'ı okutur. Gerçek QR bağlantısı uygulamayı doğrudan o masanın sayfasında açar. Kamerası çalışmayan öğrenci 4 haneli kodu girip "Doğrula"ya basar; yanlış kod reddedilir.</p>

<p><b>Karşıladığı ihtiyaç:</b> Masayı fiziksel olarak orada bulunan kişinin almasını sağlamak. 4 haneli kod masaya özeldir ve yalnızca etikette yazar, böylece uzaktan masa tutmak zorlaşır. Kamera izni vermek istemeyen ya da eski telefonu olan öğrenciler için erişilebilir bir alternatif sunar.</p>

</td></tr>
<tr><td class="shot"><img src="ekran-goruntuleri/04-bos-masa.png"></td><td>

<h3>Ekran 5. Boş masa detayı</h3>

<p><b>Ne gösteriyor:</b> Masa kodu (M-01), bölgesi, yeşil BOŞ etiketi, kuralın kısa açıklaması ("3 saatliğine senin olur, 15 dakikalık mola hakkın var") ve tek ana buton: "Bu masada çalışmaya başla". Altında açılır "Masanın QR kodu" bölümü vardır.</p>

<p><b>Kullanıcı ne yapar:</b> Kuralı okur ve tek dokunuşla oturumu başlatır.</p>

<p><b>Karşıladığı ihtiyaç:</b> Kuralın oturum başlamadan önce açıkça söylenmesi, sonradan "neden masam boşaldı?" tartışmasını önler. "Masada başka biri oturuyorsa başka masa seç" notu, yerel modda durumların cihazlar arasında paylaşılmamasından doğabilecek karışıklığa karşı eklenmiştir.</p>

</td></tr>
<tr><td class="shot"><img src="ekran-goruntuleri/05-aktif-oturum.png"></td><td>

<h3>Ekran 6. Aktif oturum</h3>

<p><b>Ne gösteriyor:</b> Masa DOLU durumuna geçmiştir. Büyük geri sayım (02:59:58), ilerleme çubuğu, turuncu "15 dk molaya çık" butonu ve kırmızı çerçeveli "Süreyi bitir ve masadan ayrıl" butonu.</p>

<p><b>Kullanıcı ne yapar:</b> Kalan süresini takip eder. Kısa bir ara için molaya çıkar ya da işi bittiğinde oturumu kendisi bitirerek masayı hemen başkasına açar.</p>

<p><b>Karşıladığı ihtiyaç:</b> 180 dakikalık adil kullanım kuralı. Süreler hedef zamana göre hesaplandığı için telefon kilitlense ya da sayfa kapansa bile sayaç doğru kalır. "Süreyi bitir" butonu, masayı gereksiz yere tutmamayı teşvik eden bir davranış tasarımı öğesidir.</p>

</td></tr>
<tr><td class="shot"><img src="ekran-goruntuleri/06-mola.png"></td><td>

<h3>Ekran 7. Mola</h3>

<p><b>Ne gösteriyor:</b> Masa MOLADA durumundadır ve turuncu renge döner. 15 dakikalık geri sayım (14:59), "Molan sürüyor. Süre dolduğunda dönmezsen masa otomatik olarak boşaltılır." uyarısı, "Moladan döndüm" ve "Süreyi bitir ve masadan ayrıl" butonları.</p>

<p><b>Kullanıcı ne yapar:</b> Molaya çıkar, döndüğünde "Moladan döndüm"e basarak oturumuna kaldığı yerden devam eder. Mola bitmeden 3 dakika önce sayaç kırmızıya döner ve (izin verildiyse) telefonuna bildirim gelir.</p>

<p><b>Karşıladığı ihtiyaç:</b> Projenin çekirdek sorunu olan hayalet rezervasyon. Kısa aralar meşru kabul edilir, ama süresi aşılan mola masanın otomatik olarak boşalmasıyla sonuçlanır. Bu kural herkese aynı uygulanır ve görevli müdahalesi gerektirmez.</p>

</td></tr>
<tr><td class="shot"><img src="ekran-goruntuleri/07-arastirma-paneli.png"></td><td>

<h3>Ekran 8. Araştırmacı paneli</h3>

<p><b>Ne gösteriyor:</b> Anonim kullanım verilerinin özeti: ortalama oturum süresi, ortalama mola süresi, başlatılan oturum ve anonim kullanıcı sayısı, otomatik boşa düşme sayısı, ortalama masa bulma süresi ve masa kullanım dağılımı grafiği.</p>

<p><b>Kim kullanır:</b> Yalnızca araştırmacı. Sekme öğrencilere görünmez; başlığa beş kez dokunarak ya da <code>?admin=1</code> adresiyle açılır.</p>

<p><b>Karşıladığı ihtiyaç:</b> TÜBİTAK 2209-A araştırmasının veri toplama aracı. Otomatik boşa düşme sayısı kuralın işleyip işlemediğini, masa bulma süresi ise uygulamanın temel vaadini (boş yer bulmayı hızlandırmak) ölçer.</p>

</td></tr>
<tr><td class="shot"><img src="ekran-goruntuleri/08-olay-kayitlari.png"></td><td>

<h3>Ekran 9. Olay kayıtları tablosu</h3>

<p><b>Ne gösteriyor:</b> Her işlemin zaman, anonim kimlik (ör. ANON-RDKTEL) ve olay türüyle (oturum başladı, molaya çıkıldı, moladan dönüldü, mola süresi doldu, oturum bitirildi) listelendiği tablo. Üstte "CSV aktar" ve "JSON aktar" butonları.</p>

<p><b>Kullanıcı ne yapar:</b> Araştırmacı kayıtları inceler ve analiz için dışa aktarır. CSV dosyası Excel'de Türkçe karakterlerle doğru açılır; JSON dosyası alan açıklamalarını (veri sözlüğü) da içerir.</p>

<p><b>Karşıladığı ihtiyaç:</b> Araştırma ve etik protokolündeki "kişisel veri toplanmaz" ilkesi. Kayıtlarda ad, e-posta, öğrenci numarası ya da konum yoktur; yalnızca rastgele kimlik, zaman, olay türü ve masa kodu bulunur.</p>

</td></tr>
<tr><td class="shot"><img src="ekran-goruntuleri/09-ayarlar.png"></td><td>

<h3>Ekran 10. Ayarlar</h3>

<p><b>Ne gösteriyor:</b> Hızlı test modu (1 dakika = 1 saniye), bildirim izni, kullanıcının anonim kimliği, veri modu, kuralların özeti, araştırmacı panelini kapatma, QR etiketlerini açma ve tüm verileri sıfırlama.</p>

<p><b>Kullanıcı ne yapar:</b> Öğrenci bildirim iznini verir ve kendi anonim kimliğini görür. Araştırmacı sunum ve test sırasında hızlı test modunu açarak 3 saatlik oturumu 3 dakikada gösterebilir.</p>

<p><b>Karşıladığı ihtiyaç:</b> Şeffaflık (kullanıcı hangi kimlikle kaydedildiğini görür) ve test edilebilirlik (T2 testinde mola ve otomatik boşaltma kuralı gerçek süre beklenmeden denenebilir).</p>

</td></tr>
</table>

### Ekran 11. Yazdırılabilir QR etiketleri

<img src="ekran-goruntuleri/10-qr-etiketleri.png" alt="Şekil 3. QR etiketleri sayfası" style="width:110mm">

*Şekil 3. A4 kâğıda yazdırılmak üzere hazırlanan 12 masa etiketi.*

`qr.html` sayfası, her masa için masa kodu, bölge adı, QR kod ve 4 haneli yedek kod içeren bir etiket üretir. Etiketler A4'e yazdırılıp masalara yapıştırılacak şekilde düzenlenmiştir. QR kod, telefonun kendi kamera uygulamasıyla okutulduğunda doğrudan o masanın sayfasını açar, ayrı bir QR okuyucu uygulaması gerekmez. Ayrıca her masanın detay ekranındaki "Masanın QR kodu" bölümünden tek bir masanın QR'ı PNG veya SVG olarak indirilebilir. Bu, Prototip Planı'ndaki malzeme listesinin (etiket kâğıdı, laminasyon) uygulamadaki karşılığıdır.

## 5. Kullanıcı Akışı

Bir öğrencinin uygulamayı uçtan uca kullanımı aşağıdaki gibidir:

1. **Bak:** Ana ekranda ya da salon haritasında boş masaları görür (Ekran 1–3).
2. **Otur ve okut:** Masaya oturur, QR'ı okutur veya 4 haneli kodu girer (Ekran 4).
3. **Başlat:** "Bu masada çalışmaya başla"ya basar, 180 dakikalık oturum başlar (Ekran 5–6).
4. **Mola ver:** Gerekirse 15 dakikalık molaya çıkar; mola bitmeden 3 dakika önce uyarılır (Ekran 7).
5. **Dön ya da bırak:** "Moladan döndüm" ile devam eder ya da "Süreyi bitir" ile masayı bırakır. Mola süresi dolarsa masa otomatik olarak BOŞ olur.
6. **Kayıt:** Her adım anonim olarak kaydedilir ve araştırmacı panelinde görünür (Ekran 8–9).

## 6. Gereksinim İzlenebilirlik Tablosu

| # | Gereksinim (kaynak) | Prototipteki karşılığı | Durum |
| --- | --- | --- | --- |
| G1 | Salonun canlı doluluk durumunu görmek (vaka çalışması) | Genel durum kartı, liste ve harita görünümü (Ekran 1–3) | Karşılandı (yerel modda) |
| G2 | 12 masa, iki bölge (kullanıcı planı) | M-01–M-06 Sessiz Salon, M-07–M-12 Grup Çalışma Alanı | Karşılandı |
| G3 | QR ile masaya giriş (proje önerisi) | QR bağlantısı doğrudan masa sayfasını açar (Ekran 4) | Karşılandı |
| G4 | Kamerasız erişim (erişilebilirlik) | Masaya özel 4 haneli kod (Ekran 4) | Karşılandı |
| G5 | 180 dk oturum sınırı | Geri sayım ve süre dolunca otomatik bitiş (Ekran 6) | Karşılandı |
| G6 | 15 dk mola, 3 dk kala uyarı, dönülmezse boşaltma | Mola sayacı, kırmızı uyarı, bildirim, otomatik BOŞ (Ekran 7) | Karşılandı |
| G7 | Kişisel veri toplamamak (etik protokol) | `ANON-XXXXXX` kimlik, kayıtlarda ad/e-posta/numara yok (Ekran 8–10) | Karşılandı |
| G8 | Araştırma verisi ve dışa aktarma (TÜBİTAK 2209-A) | Gizli araştırmacı paneli, CSV ve JSON (Ekran 8–9) | Karşılandı |
| G9 | QR görüntüleme ve indirme (kullanıcı planı) | Masa detayında QR, PNG/SVG indirme; toplu etiket sayfası (Ekran 11) | Karşılandı |
| G10 | Tüm telefonların aynı durumu görmesi | Firebase altyapısı kodda hazır, veritabanı adresi henüz girilmedi | Kısmen (saha denemesinden önce, H4) |
| G11 | Telefona kurulabilme | PWA manifesti ve çevrimdışı önbellek | Karşılandı |

## 7. Geliştirici Testleri

Prototip, tarayıcıyı otomatik olarak kullanan uçtan uca test senaryolarıyla denenmiştir. Aşağıdaki senaryoların tamamı başarıyla geçmiş, tarayıcı konsolunda hata görülmemiştir.

| Senaryo | Beklenen sonuç | Sonuç |
| --- | --- | --- |
| QR bağlantısıyla açılış (`?desk=M-01`) | Doğrudan M-01 detay sayfası açılır | Geçti |
| Oturum başlatma | Masa DOLU olur, 180 dk sayaç başlar | Geçti |
| Molaya çıkma ve dönme | Masa MOLADA olur, dönüşte DOLU'ya geri geçer | Geçti |
| Mola bitimine 3 dk kala | Sayaç uyarı rengine (kırmızı) döner | Geçti |
| Mola süresinin dolması | Masa otomatik olarak BOŞ olur, olay kaydedilir | Geçti |
| Yanlış 4 haneli kod | Kod reddedilir; doğru kod masayı açar | Geçti |
| Oturumu bitirme | Masa hemen BOŞ olur | Geçti |
| Araştırmacı paneli | Varsayılan olarak gizli, 5 dokunuşta açılır | Geçti |
| CSV ve JSON dışa aktarma | Dosyalar iner, Türkçe karakterler doğru | Geçti |
| QR etiket sayfası | 12 etiket üretilir | Geçti |
| QR indirme | PNG (600×680) ve geçerli SVG iner | Geçti |

Bu testler prototipin teknik olarak doğru çalıştığını gösterir. Kullanılabilirliği henüz göstermez; bunun için Prototip Planı'nda tanımlanan T1–T3 kullanıcı testleri Hafta 3'te gönüllü öğrencilerle yapılacaktır.

## 8. Sınırlılıklar

- **Yerel mod:** Şu an masa durumları yalnızca uygulamanın açıldığı cihazda tutulur. Bir öğrencinin başlattığı oturumu başka bir öğrencinin telefonu görmez. Gerçek salonda kullanım için Firebase veritabanının bağlanması gerekir; bu, saha denemesinden önce (Hafta 4) yapılacaktır.
- **Fiziksel doğrulama yok:** Sistem, masada gerçekten kimin oturduğunu bilmez. QR ve 4 haneli kod, masayı uzaktan tutmayı zorlaştırır ama tamamen engellemez. Bu, sensörsüz ve düşük maliyetli tasarımın bilinçli bir ödünleşimidir.
- **Bildirimler:** Telefon bildirimi tarayıcı iznine bağlıdır ve bazı iOS sürümlerinde uygulama ana ekrana eklenmeden çalışmaz.
- **Örnek veri:** Ekran görüntülerindeki istatistikler örnek veridir; gerçek kullanım verisi Hafta 5'teki saha denemesinde toplanacaktır.

## 9. Sonraki Adımlar

| Hafta | Yapılacak |
| --- | --- |
| H3 (23–29 Ara) | T1–T3 kullanıcı testleri (görev tabanlı kullanılabilirlik, mola/otomatik boşaltma, QR ve kod erişimi); SUS anketi; bulguların analizi |
| H4 (30 Ara–5 Oca) | Test bulgularına göre iyileştirmeler ("15 dk yoldayım", "+1 saat uzat", ilk kullanım rehberi); Firebase ortak veri modunun açılması; v1.3 |
| H5 (6–12 Oca) | Kütüphane izniyle salonda kısa saha denemesi (v1.3); anonim kayıtların toplanması; kısa görüşmeler |
| H6 (13–19 Oca) | Verilerin analizi, araştırma raporunun sonuçlandırılması, 3–5 dk video sunum |

Ayrıntılı takvim için *6 Haftalık Çalışma Planı*, test tasarımı için *Prototip Planı (Ödev1001)*, yöntem için *Araştırma Raporu* belgelerine bakınız.
