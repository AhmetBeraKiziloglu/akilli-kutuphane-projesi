# Araştırma ve Etik Protokolü

## 1. Araştırmanın amacı ve soruları

**Amaç:** QR kod tabanlı, donanımsız bir masa yönetim sisteminin üniversite kütüphanesinde masa kullanımına, öğrencilerin bilişsel yük algısına ve öğrenme motivasyonuna etkisini incelemek.

**Araştırma soruları:**
1. Dijital Düzen kullanımı, öğrencilerin boş masa bulma süresini nasıl etkilemektedir?
2. Mola kuralı ve otomatik boşaltma, masaların uzun süreli eşya ile işgalini (hayalet rezervasyon) nasıl etkilemektedir?
3. Öğrenciler sistemin kullanılabilirliğini, bilişsel yükünü ve adaletini nasıl değerlendirmektedir?
4. Sistem kullanımı, öğrencilerin kütüphanede çalışmaya ilişkin motivasyon algısıyla nasıl ilişkilidir?

## 2. Yöntem: Tasarım tabanlı araştırma (DBR)

Çalışma, gerçek öğrenme ortamında tekrarlı tasarım-uygulama-analiz-yeniden tasarım döngülerine dayanan tasarım tabanlı araştırma yaklaşımıyla yürütülür (Wang ve Hannafin, 2005; Anderson ve Shattuck, 2012; Bannan-Ritland, 2003; Zheng, 2015).

| Döngü | Odak | Çıktı |
| --- | --- | --- |
| 0 – Keşif | Empati haritası, gözlem | Problem tanımı, vaka çalışması |
| 1 – MVP v1.0–v1.2 | Durum makinesi, mola kuralı, anonim loglar, salon haritası | Bu depodaki prototip |
| 2 – Kullanılabilirlik | 6 öğrenci ile T1–T3 test senaryoları | v1.3 iyileştirmeleri |
| 3 – Pilot | ≥ 30 gönüllü öğrenci, 2–4 hafta | Anonim veri seti, ölçek ve görüşme verileri |

## 3. Çalışma grubu

- **Yer:** Ankara Üniversitesi Eğitim Bilimleri Fakültesi Kütüphanesi çalışma salonları
- **Katılımcılar:** Kütüphaneyi kullanan, gönüllü en az 30 üniversite öğrencisi
- **Dahil etme ölçütleri:** 18 yaş ve üzeri, akıllı telefon sahibi, onam veren öğrenci
- **Örnekleme:** Uygun/gönüllü örnekleme; salona asılan duyurular ve masaüstü standları ile

## 4. Veri toplama araçları

| Araç | Veri | Zaman |
| --- | --- | --- |
| Uygulama içi anonim loglar | Masa bulma süresi, oturum ve mola süreleri, otomatik boşa düşme sıklığı, giriş yolu (QR/kod/liste), masa ve bölge kullanımı | Pilot boyunca sürekli |
| Kısa değerlendirme ölçeği | Kullanılabilirlik, algılanan bilişsel yük, motivasyon ve adalet algısı (5'li Likert) | Pilot sonu |
| Yarı yapılandırılmış görüşme | Deneyim, kuralların adilliği, öneriler | Pilot sonu, 8–10 gönüllü |
| Gözlem formu | Masa başında eşya bırakma, QR kullanımı | Pilot öncesi ve sırası, belirli saatler |

### 4.1. Ölçek taslağı (örnek maddeler)

1. Uygulama sayesinde boş masa bulmak kolaylaştı.
2. Masa ararken eskisine göre daha az zihinsel çaba harcadım.
3. 3 saat ve 15 dakika kuralları herkes için adil.
4. Masamın kaybolma kaygısı olmadan mola verebildim.
5. Kütüphanede çalışmaya daha istekli hissettim.
6. Uygulamayı arkadaşlarıma öneririm.

### 4.2. Görüşme soruları (taslak)

1. Uygulamayı kullanmadan önce kütüphanede yer bulma deneyimini anlatır mısın?
2. Uygulamayı ilk kez kullandığında neler hissettin? Zorlandığın bir an oldu mu?
3. Mola kuralı (15 dakika) çalışma düzenini nasıl etkiledi?
4. Sistemin adil olduğunu düşünüyor musun? Neden?
5. Neyi değiştirmek isterdin?

## 5. Veri analizi

- **Loglar:** Betimsel istatistikler (ortalama, medyan, dağılım); masa bulma süresinin haftalara göre değişimi; otomatik boşa düşme oranı = (`mola_suresi_doldu` + `oturum_suresi_doldu`) / `oturum_basladi`. `hizli_mod = true` kayıtlar analizden çıkarılır.
- **Ölçek:** Betimsel istatistikler, uygun olduğunda madde-toplam korelasyonları.
- **Görüşmeler:** Tematik analiz; iki kodlayıcı ile kodlayıcılar arası tutarlılık.

## 6. Etik güvenceler

- **Kişisel veri toplanmaz.** Ad, soyad, öğrenci numarası, T.C. kimlik numarası, e-posta istenmez. Her cihaza rastgele `ANON-XXXXXX` kimliği atanır.
- Ölçek ve görüşme verileri loglarla eşleştirilmez; görüşme kayıtlarında takma ad kullanılır.
- Katılım gönüllüdür; katılmamak veya çekilmek kütüphane kullanımını hiçbir şekilde etkilemez. Uygulamayı kullanmayan öğrenciler masalara eskisi gibi oturabilir.
- Pilot öncesinde üniversite etik kurulundan onay ve kütüphane yönetiminden izin alınır.
- Ses kayıtları analiz tamamlandıktan sonra silinir.

### 6.1. Aydınlatılmış onam formu (metin)

> **Araştırmanın adı:** Dijital Düzen: Üniversite Kütüphanelerinde QR Kod Tabanlı Akıllı Alan Yönetiminin Öğrenme Motivasyonuna Etkisi
> **Araştırmacı:** Ahmet Bera Kızıloğlu, Ankara Üniversitesi Eğitim Bilimleri Fakültesi
>
> Bu araştırmada kütüphane masalarının QR kodlu bir uygulama ile yönetilmesinin, boş yer bulma ve çalışma deneyiminize etkisi incelenmektedir. Katılmayı kabul ederseniz, pilot süresince Dijital Düzen uygulamasını kullanmanız, sonunda yaklaşık 5 dakikalık kısa bir anketi doldurmanız ve isterseniz 15–20 dakikalık bir görüşmeye katılmanız beklenmektedir.
>
> Uygulama sizden ad, numara, e-posta gibi hiçbir kişisel bilgi istemez; yalnızca telefonunuza rastgele atanan anonim bir kimlik, masa kodu ve zaman bilgisi kaydedilir. Toplanan veriler yalnızca bilimsel amaçla kullanılacak, anonim olarak raporlanacak ve kimliğinizi belirleyecek hiçbir bilgi yayımlanmayacaktır.
>
> Katılım tamamen gönüllüdür. İstediğiniz anda gerekçe göstermeden çalışmadan çekilebilirsiniz; bu durum kütüphane kullanımınızı hiçbir şekilde etkilemez. Sorularınız için araştırmacıyla iletişime geçebilirsiniz.
>
> ☐ Yukarıdaki bilgileri okudum, araştırmaya gönüllü olarak katılmayı kabul ediyorum.
> ☐ Görüşmeye katılmayı ve görüşmenin ses kaydının alınmasını kabul ediyorum.
>
> Tarih: ____ / ____ / 20__  İmza: ______________________

## 7. FAIR veri yönetimi

| İlke | Uygulama |
| --- | --- |
| **Bulunabilir (Findable)** | Anonim veri seti sürüm numarasıyla (ör. `v1.0-pilot`) bu GitHub deposunda ve kalıcı tanımlayıcı (DOI) veren açık bir depoda (ör. Zenodo) yayımlanır; README'de açıklanır. |
| **Erişilebilir (Accessible)** | Veri seti açık, standart protokollerle (HTTPS) indirilebilir. |
| **Birlikte çalışabilir (Interoperable)** | CSV (UTF-8) ve JSON biçimleri; ISO 8601 zaman damgaları; JSON dosyasında alan sözlüğü. |
| **Yeniden kullanılabilir (Reusable)** | CC BY 4.0 lisansı; veri toplama bağlamı, sürüm ve alan tanımları dosyanın içinde; bu protokol belgesi veri setine eşlik eder. |

### Veri sözlüğü

Alanların tam listesi için bkz. [teknik-rapor.md › Olay şeması](teknik-rapor.md#5-olay-şeması-anonim-loglar). JSON dışa aktarımı alan sözlüğünü dosyanın içinde de taşır.
