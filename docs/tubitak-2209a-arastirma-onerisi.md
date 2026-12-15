# TÜBİTAK 2209-A Araştırma Önerisi (Taslak)

> Bu belge, 2209-A Üniversite Öğrencileri Araştırma Projeleri Destekleme Programı **Araştırma Önerisi Formu** başlıklarına göre hazırlanmış çalışma taslağıdır. Başvuru sistemindeki metinle karşılaştırılarak güncellenmelidir. Kişisel bilgiler (kimlik, iletişim, banka) bilerek bu depoya eklenmemiştir.

| | |
| --- | --- |
| **Program / Dönem** | 2209-A · 2026/1 |
| **Proje başlığı** | Üniversite Kütüphanelerinde QR Kod Tabanlı Akıllı Alan Yönetiminin Öğrenme Motivasyonuna Etkisi |
| **Proje yürütücüsü** | Ahmet Bera Kızıloğlu, Ankara Üniversitesi, Bilgisayar ve Öğretim Teknolojileri Öğretmenliği, 4. sınıf |
| **Akademik danışman** | Doç. Dr. Serkan Keleşoğlu, Ankara Üniversitesi Eğitim Bilimleri Fakültesi |
| **Bilimsel alan** | Sosyal ve Beşeri Bilimler › Eğitim › Bilgisayar ve Öğretim Teknolojisi Eğitimi |
| **Öncelikli alan** | Eğitimde dijitalleşme ve yenilikçilik |
| **Anahtar kelimeler** | Akıllı Kütüphane, Tasarım Tabanlı Araştırma, Bilişsel Yük, Öğrenme Mühendisliği, QR Kod |
| **Süre** | 12 ay |
| **Talep edilen bütçe** | 5.250 ₺ |

---

## ÖZET

Üniversite kütüphanelerinde, özellikle sınav dönemlerinde, çalışma masalarının kitap veya çanta bırakılarak uzun süre işgal edilmesi ("hayalet rezervasyon") ve boş masaların görünür olmaması, öğrencilerin yer aramak için zaman ve dikkat harcamasına, adalet algısının zedelenmesine ve çalışma motivasyonunun düşmesine yol açmaktadır. Bilişsel Yük Kuramı'na göre bu belirsizlik, öğrenmeye ayrılması gereken sınırlı çalışma belleği kapasitesini tüketen harici bir bilişsel yük üretmektedir. Bu projenin amacı, sensör veya kamera gerektirmeyen, QR kod tabanlı bir akıllı alan yönetim sistemi olan "Dijital Düzen"i geliştirmek ve sistemin masa kullanımına, öğrencilerin algıladığı bilişsel yüke ve öğrenme motivasyonuna etkisini incelemektir. Sistemde her masaya bir QR etiketi yerleştirilmekte; öğrenci etiketi okuttuğunda 180 dakikalık oturum başlamakta, 15 dakikalık mola süresi içinde dönülmezse masa otomatik olarak boşalmaktadır. Masaların anlık durumu renk kodlarıyla öğrencinin telefonunda görüntülenmektedir. Araştırma, Tasarım Tabanlı Araştırma modeliyle ve karma yöntemle yürütülecektir. Ankara Üniversitesi Eğitim Bilimleri Fakültesi Kütüphanesi'nde en az 30 gönüllü öğrenciyle yapılacak pilot uygulamada uygulama içi anonim kullanım logları, kullanılabilirlik ve algı ölçekleri ile yarı yapılandırılmış görüşmelerden veri toplanacaktır. Hiçbir kişisel veri toplanmayacak, her cihaza rastgele anonim bir kimlik atanacaktır. Projenin, düşük maliyetli ve ölçeklenebilir bir çözümle kütüphane alanlarının adil kullanımına, öğrenme ortamı tasarımı literatürüne ve açık veri setleriyle eğitimde dijitalleşmeye katkı sağlaması beklenmektedir.

**Anahtar kelimeler:** Akıllı Kütüphane, Tasarım Tabanlı Araştırma, Bilişsel Yük, Öğrenme Mühendisliği, QR Kod

## 1. ÖZGÜN DEĞER

### 1.1. Konunun Önemi, Projenin Özgün Değeri ve Araştırma Soruları

**Konunun önemi.** Kütüphaneler, üniversite öğrencilerinin bireysel ve grup çalışması için en çok tercih ettiği öğrenme ortamlarındandır. Ancak yoğun dönemlerde masaların önemli bir bölümü fiilen kullanılmadığı hâlde eşyalarla tutulmakta, öğrenciler katlar arasında yer aramakta ve çoğu zaman kütüphaneden ayrılmaktadır. Bu durum, öğrencinin öğrenme görevine başlamadan önce dikkatini ve zamanını tüketen bir belirsizlik yaratır. Bilişsel Yük Kuramı, öğrenmeyle ilgisiz bu tür bilgi işleme taleplerini *harici bilişsel yük* olarak tanımlar ve öğrenme ortamlarının bu yükü en aza indirecek biçimde tasarlanması gerektiğini vurgular (Paas vd., 2003; Kirschner vd., 2006; Sweller, 2020). Öz-Belirleme Kuramı ise öğrencinin çalışma ortamını öngörülebilir biçimde yönetebilmesinin (özerklik), kuralların herkese eşit uygulanmasının (ilişkisellik) ve çalışma düzenini sürdürebilmesinin (yetkinlik) içsel motivasyonu desteklediğini ortaya koyar (Ryan ve Deci, 2000).

**Özgün değer.** Kütüphane alan yönetimine yönelik mevcut çözümler çoğunlukla koltuk sensörleri, kameralar veya turnike gibi yüksek maliyetli donanımlara dayanmaktadır. Bu çözümler hem pahalıdır hem de çantanın ağırlığıyla sensörün "dolu" algılanması gibi nedenlerle asıl sorunu (eşyayla yer tutmayı) çözmemekte, kamera tabanlı sistemler ise gizlilik kaygısı doğurmaktadır. Kütüphanelerde QR kodlar ise ağırlıklı olarak katalog ve bilgiye yönlendirme amacıyla kullanılmıştır (Walsh, 2009; Walsh, 2011; Massis, 2011). Bu projenin özgün yönleri şunlardır:

1. QR kodu yalnızca bilgiye yönlendiren statik bir araç olarak değil, **fiziksel masa ile dijital durum yönetimi arasında köprü kuran bir etkileşim noktası** olarak konumlandırması,
2. Sorunu teknolojiyle değil, **adil bir zaman kuralının tasarımıyla** (oturum ve mola süresi, otomatik boşaltma) çözmesi; böylece donanım maliyetinin neredeyse sıfır olması,
3. Kişisel veri toplamadan anonim kullanım verisi üreterek **öğrenme ortamı tasarımının etkisini nesnel verilerle** incelemeye olanak tanıması,
4. Mobil öğrenme teknolojilerinin öğrenme tutumu ve performansı üzerindeki olumlu etkisine ilişkin bulguları (Hwang ve Chang, 2011; Sung vd., 2016; Zydney ve Warner, 2016; Chen ve Li, 2010) öğrenmenin *fiziksel ortamına* taşıması.

**Araştırma soruları.**
1. Dijital Düzen, öğrencilerin boş masa bulma süresini nasıl etkilemektedir?
2. Mola kuralı ve otomatik boşaltma, masaların eşya ile uzun süreli işgalini nasıl etkilemektedir?
3. Öğrenciler sistemin kullanılabilirliğini, bilişsel yükünü ve adaletini nasıl değerlendirmektedir?
4. Sistem kullanımı, öğrencilerin kütüphanede çalışma motivasyonu algısıyla nasıl ilişkilidir?

### 1.2. Amaç ve Hedefler

**Amaç:** QR kod tabanlı, donanımsız bir akıllı alan yönetim sistemi geliştirmek ve bu sistemin üniversite kütüphanesinde masa kullanımına, algılanan bilişsel yüke ve öğrenme motivasyonuna etkisini Tasarım Tabanlı Araştırma yaklaşımıyla incelemek.

**Hedefler (ölçülebilir):**
- H1. 12 masalık bir çalışma salonu için çalışan, mobil uyumlu bir web uygulaması ve QR etiket setinin geliştirilmesi (prototip v1.2 tamamlanmıştır).
- H2. Kullanılabilirlik testlerinde görevlerin en az %90'ının yardımsız tamamlanması ve SUS puanının en az 70 olması.
- H3. Pilot uygulamada en az 30 öğrenciden anonim log, ölçek ve görüşme verisinin toplanması.
- H4. Ortalama boş masa bulma süresinin ön gözleme göre azaldığının gösterilmesi.
- H5. Anonim veri setinin FAIR ilkelerine uygun biçimde açık erişimle paylaşılması ve sonuçların en az bir bildiri ile yayımlanması.

## 2. YÖNTEM

**Araştırma modeli.** Çalışma, gerçek öğrenme ortamında tekrarlı tasarım–uygulama–analiz–yeniden tasarım döngülerine dayanan Tasarım Tabanlı Araştırma (DBR) modeliyle yürütülecektir (Wang ve Hannafin, 2005; Anderson ve Shattuck, 2012; Zheng, 2015). Döngüler Bannan-Ritland'ın (2003) Bütünleşik Öğrenme Tasarımı Çerçevesi'nin bilgilendirici keşif, geliştirme, yerel değerlendirme ve geniş değerlendirme aşamalarına göre yapılandırılacaktır. Nicel ve nitel veriler birlikte toplanacağından karma yöntem kullanılacaktır.

**Çalışma ortamı ve katılımcılar.** Araştırma Ankara Üniversitesi Eğitim Bilimleri Fakültesi Kütüphanesi çalışma salonlarında, 12 masada (6 sessiz çalışma, 6 grup çalışma) yürütülecektir. Kullanılabilirlik döngüsüne 6, saha denemesine 10–12, pilot uygulamaya en az 30 gönüllü öğrenci katılacaktır. Katılımcılar uygun ve amaçlı örnekleme ile belirlenecektir.

**Sistem.** Dijital Düzen, tek dosyalı bir web uygulaması (HTML5, CSS3, JavaScript) olarak geliştirilmiş, PWA olarak telefona kurulabilir ve çevrimdışı çalışabilir yapıdadır. Masalar BOŞ, DOLU ve MOLADA durumlarından birindedir. QR okutulduğunda 180 dakikalık oturum başlar; 15 dakikalık mola süresinde dönülmezse masa otomatik olarak boşalır; molanın bitmesine 3 dakika kala görsel ve titreşimli uyarı verilir. Kalan süre hedef zaman damgasından hesaplandığı için uygulama kapatılsa da süre kaymaz. Veri katmanı soyutlanmış olup yerel depolamadan Firebase Realtime Database'e geçilerek tüm cihazlar canlı senkronize edilebilir. Kamera kullanamayan öğrenciler için 4 haneli masa kodu ile giriş sağlanır.

**Veri toplama araçları.**
1. *Uygulama içi anonim loglar:* masa bulma süresi, oturum ve mola süreleri, otomatik boşa düşme sıklığı, giriş yolu, masa ve bölge kullanımı (zaman damgalı, `ANON-XXXXXX` kimlikli).
2. *Sistem Kullanılabilirlik Ölçeği (SUS)* ve araştırmacı tarafından hazırlanacak, uzman görüşüyle geliştirilecek kısa algı ölçeği (bilişsel yük, adalet, motivasyon; 5'li Likert).
3. *Yarı yapılandırılmış görüşme formu* (8–10 gönüllü).
4. *Gözlem formu:* uygulama öncesi ve sırasında belirli saatlerde eşya ile işgal edilen masa sayısı.

**Uygulama süreci.** (i) Etik kurul onayı ve kütüphane izni; (ii) ön gözlem; (iii) QR etiketlerinin ve bilgilendirme materyallerinin yerleştirilmesi; (iv) katılımcı bilgilendirmesi ve aydınlatılmış onam; (v) 2–4 haftalık pilot uygulama; (vi) ölçeklerin uygulanması ve görüşmeler; (vii) her döngü sonunda bulgulara göre sistemin iyileştirilmesi.

**Veri analizi.** Log verileri betimsel istatistiklerle (ortalama, medyan, standart sapma, dağılım) analiz edilecek; otomatik boşa düşme oranı ve masa bulma süresindeki değişim hesaplanacaktır. Ön ve son gözlemdeki eşya ile işgal oranları karşılaştırılacaktır. SUS puanları standart yöntemle hesaplanacak, algı ölçeği maddeleri betimsel olarak raporlanacaktır. Görüşme verileri tematik analizle çözümlenecek, kodlayıcılar arası tutarlılık hesaplanacaktır. Bulgular her DBR döngüsünde tasarım ilkelerine dönüştürülecektir.

**Etik ve veri yönetimi.** Ad, soyad, öğrenci numarası, T.C. kimlik numarası veya e-posta toplanmayacaktır. Katılımcılardan gönüllülük ve çekilme hakkını içeren aydınlatılmış onam alınacaktır. Anonim veri seti CSV/JSON biçiminde, alan sözlüğü ve sürüm bilgisiyle FAIR ilkelerine uygun olarak açık bir depoda paylaşılacaktır.

## 3. PROJE YÖNETİMİ

### 3.1. İş-Zaman Çizelgesi

| İP No | İş paketlerinin adı ve hedefleri | Kim(ler) tarafından | Zaman aralığı (ay) | Başarı ölçütü ve projenin başarısına katkısı |
| :---: | --- | --- | :---: | --- |
| 1 | Literatür taraması, problem analizi, kaynakça doğrulama | Yürütücü, danışman | 1 | Doğrulanmış kaynakça ve kuramsal çerçeve hazırlanması (%10) |
| 2 | Sistemin tasarımı ve prototip geliştirme (v1.2) | Yürütücü | 1–2 | Çalışan prototip ve QR etiket seti; geliştirici testlerinin hatasız geçmesi (%20) |
| 3 | Etik kurul onayı, kütüphane izni, veri toplama araçlarının hazırlanması | Yürütücü, danışman | 2–3 | Etik kurul onayının alınması, ölçek ve formların uzman görüşüyle son hâli (%10) |
| 4 | Kullanılabilirlik testi (Döngü 1) ve iterasyon (v1.3) | Yürütücü | 3–4 | Görevlerin ≥%90'ının tamamlanması, SUS ≥ 70; üç öncelikli iyileştirmenin yapılması (%15) |
| 5 | Pilot uygulama (≥30 öğrenci) ve veri toplama (Döngü 2) | Yürütücü | 5–7 | En az 30 katılımcıdan log, ölçek ve görüşme verisinin toplanması (%20) |
| 6 | Veri analizi ve tasarım ilkelerinin çıkarılması | Yürütücü, danışman | 8–9 | Nicel ve nitel analizlerin tamamlanması (%10) |
| 7 | Raporlama, yaygınlaştırma ve veri setinin paylaşımı | Yürütücü, danışman | 10–12 | Sonuç raporu, en az bir bildiri başvurusu, açık veri seti (%15) |

### 3.2. Risk Yönetimi

| İP No | En önemli riskler | Risk yönetimi (B planı) |
| :---: | --- | --- |
| 3 | Etik kurul onayının gecikmesi | Başvuru erken yapılır; onay beklenirken kullanılabilirlik testleri ders kapsamında gönüllülerle sürdürülür. |
| 3 | Kütüphane yönetiminden izin alınamaması | Fakültenin başka bir çalışma alanı veya grup çalışma odası alternatif uygulama alanı olarak kullanılır. |
| 4–5 | Öğrencilerin QR okutmadan masa kullanması, düşük katılım | Bilgilendirme panoları, masaüstü standlar, kısa tanıtım; katılımcı sayısı hedefin altında kalırsa uygulama süresi uzatılır. |
| 5 | Kamera izni verilmemesi, eski cihazlar | 4 haneli masa kodu ile manuel giriş; web tabanlı olduğu için uygulama mağazası gerekmez. |
| 5 | İnternet kesintisi | PWA çevrimdışı önbellek; yerel modda çalışmaya devam. |
| 5 | Teknik arıza veya veri kaybı | Veriler düzenli olarak CSV/JSON dışa aktarılır; kod GitHub'da sürümlenir. |

### 3.3. Araştırma Olanakları

| Kuruluşta bulunan altyapı / ekipman | Projede kullanım amacı |
| --- | --- |
| Eğitim Bilimleri Fakültesi Kütüphanesi çalışma salonları | Uygulama ve veri toplama alanı |
| Kampüs kablosuz ağı (Eduroam) | Uygulamaya erişim ve canlı senkronizasyon |
| Yürütücüye ait bilgisayar ve mobil test cihazları | Geliştirme ve test |
| GitHub, GitHub Pages, Firebase (ücretsiz planlar) | Kaynak kod yönetimi, yayın, veri senkronizasyonu |

## 4. YAYGIN ETKİ

| Çıktı türü | Önerilen projeden beklenen çıktı, sonuç ve etkiler |
| --- | --- |
| **Bilimsel / Akademik** (makale, bildiri, kitap bölümü, veri seti) | Ulusal bir eğitim teknolojileri kongresinde bildiri; anonim kullanım veri setinin açık erişimle paylaşılması; donanımsız akıllı alan yönetimi için tasarım ilkeleri |
| **Ekonomik / Ticari / Sosyal** (ürün, prototip, hizmet) | Açık kaynak, düşük maliyetli ve diğer kütüphanelere uyarlanabilir masa yönetim sistemi; kütüphane alanlarının daha adil ve verimli kullanımı; öğrencilerin zaman kaybının azalması |
| **Araştırmacı yetiştirilmesi ve yeni proje oluşturma** | Yürütücünün DBR, karma yöntem ve yazılım geliştirme becerilerinin gelişmesi; sonuçlara dayalı lisansüstü tez veya daha kapsamlı (ör. 1001/1002) proje önerisi |

## 5. BÜTÇE TALEP ÇİZELGESİ

| Bütçe türü | Talep edilen bütçe (₺) |
| --- | ---: |
| Sarf malzemesi | 2.250 |
| Makine / teçhizat (demirbaş) | 0 |
| Hizmet alımı | 3.000 |
| Ulaşım | 0 |
| **Toplam** | **5.250** |

**Önerilen kalem kırılımı ve gerekçesi** *(başvuruda girilen kalemlerle karşılaştırılmalıdır)*:

| Tür | Kalem | Adet | Birim (₺) | Toplam (₺) | Gerekçe |
| --- | --- | :---: | ---: | ---: | --- |
| Sarf | Suya dayanıklı PVC masa QR etiketi (12 + 12 yedek) | 24 | 12,50 | 300 | Masaların sisteme bağlanması |
| Sarf | Akrilik masaüstü bilgilendirme standı | 12 | 85,00 | 1.020 | Her masada kuralların görünür olması, katılımın artması |
| Sarf | A4 laminasyonlu kural ve yönlendirme panosu | 4 | 35,00 | 140 | Salon girişi ve bölgelerde bilgilendirme |
| Sarf | Onam, ölçek ve gözlem formu baskısı | 150 | 3,00 | 450 | Pilot ve kullanılabilirlik testleri |
| Sarf | Kırtasiye, etiket sabitleme ve temizlik sarfı | 1 | 340,00 | 340 | Saha kurulumu ve bakım |
| Hizmet | Yapay zekâ destekli geliştirme platformu aboneliği (2 ay × 20 $) | 2 | 700,00 | 1.400 | Prototip geliştirme ve iterasyonlar |
| Hizmet | Google Play geliştirici hesabı ve yayın (25 $) | 1 | 875,00 | 875 | Uygulamanın mobil mağazada yaygınlaştırılması |
| Hizmet | Ses kaydı deşifre (transkripsiyon) hizmeti | 1 | 725,00 | 725 | Görüşme verilerinin analize hazırlanması |
| | | | | **5.250** | |

Kur: 1 $ ≈ 35,00 ₺.

## 6. BELİRTMEK İSTEDİĞİNİZ DİĞER KONULAR

- Prototip (v1.2) çalışır durumdadır ve açık kaynak olarak yayımlanmıştır: https://github.com/AhmetBeraKiziloglu/akilli-kutuphane-projesi
- Proje, BOZ405 Proje Geliştirme dersi kapsamında başlatılmış; tasarım odaklı düşünme vaka çalışması ve prototip planı ders çıktıları olarak tamamlanmıştır.
- Başvuruda yer alan kaynakların tamamı ÜYZ taahhütnamesi gereği tek tek doğrulanmış; hatalı künyeler düzeltilmiş, doğrulanamayan bir kaynak değiştirilmiştir (bkz. [kaynakca-degerlendirmesi.md](kaynakca-degerlendirmesi.md)).

## 7. EKLER

### Kaynaklar

Anderson, T., Shattuck, J. 2012. "Design-based research: A decade of progress in education research?", Educational Researcher, 41(1), 16-25.

Bannan-Ritland, B. 2003. "The role of design in research: The integrative learning design framework", Educational Researcher, 32(1), 21-24.

Chen, C. M., Li, Y. L. 2010. "Personalised context-aware ubiquitous learning system for supporting effective English vocabulary learning", Interactive Learning Environments, 18(4), 341-364.

Hwang, G. J., Chang, H. F. 2011. "A formative assessment-based mobile learning approach to improving the learning attitudes and achievements of students", Computers & Education, 56(4), 1023-1031.

Kirschner, P. A., Sweller, J., Clark, R. E. 2006. "Why minimal guidance during instruction does not work: An analysis of the failure of constructivist, discovery, problem-based, experiential, and inquiry-based teaching", Educational Psychologist, 41(2), 75-86.

Massis, B. 2011. "QR codes in the library", New Library World, 112(9/10), 466-469.

Paas, F., Renkl, A., Sweller, J. 2003. "Cognitive load theory and instructional design: Recent developments", Educational Psychologist, 38(1), 1-4.

Ryan, R. M., Deci, E. L. 2000. "Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being", American Psychologist, 55(1), 68-78.

Sung, Y. T., Chang, K. E., Liu, T. C. 2016. "The effects of integrating mobile devices with teaching and learning on students' learning performance: A meta-analysis and research synthesis", Computers & Education, 94, 252-275.

Sweller, J. 2020. "Cognitive load theory and educational technology", Educational Technology Research and Development, 68(1), 1-16.

Walsh, A. 2009. "Quick response codes and libraries", Library Hi Tech News, 26(5/6), 7-9.

Walsh, A. 2011. "Blurring the boundaries between our physical and electronic libraries: Location-aware technologies, QR codes and RFID tags", The Electronic Library, 29(4), 429-437.

Wang, F., Hannafin, M. J. 2005. "Design-based research and technology-enhanced learning environments", Educational Technology Research and Development, 53(4), 5-23.

Zheng, L. 2015. "A systematic literature review of design-based research from 2004 to 2013", Journal of Computers in Education, 2(4), 399-420.

Zydney, J. M., Warner, Z. 2016. "Mobile apps for science learning: Review of research", Computers & Education, 94, 1-17.
