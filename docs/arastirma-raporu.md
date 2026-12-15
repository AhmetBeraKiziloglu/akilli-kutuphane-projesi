# Araştırma Raporu ve Yöntem Planı

**Proje:** Dijital Düzen: Üniversite Kütüphanelerinde QR Kod Tabanlı Akıllı Alan Yönetiminin Öğrenme Motivasyonuna Etkisi
**Hazırlayan:** Ahmet Bera Kızıloğlu · Bilgisayar ve Öğretim Teknolojileri Öğretmenliği, 4. sınıf
**Danışman:** Doç. Dr. Serkan Keleşoğlu
**Rapor tarihi:** 16 Aralık 2026 (Hafta 2) · **Sürüm:** Ara rapor 1

---

## 1. Araştırma şu an hangi aşamada?

Araştırma, Tasarım Tabanlı Araştırma (DBR) döngüsünün **ilk tasarım–geliştirme turunu tamamlamış**, **ilk test turuna hazırlanma** aşamasındadır.

| DBR aşaması | Durum | Kanıt / çıktı |
| --- | --- | --- |
| 1. Problemin analizi (keşif) | ✅ Tamamlandı | Empati haritası ve vaka çalışması ([belge](tasarim-odakli-dusunme-vaka-calismasi.md)), literatür taraması, kaynakça doğrulaması ([belge](kaynakca-degerlendirmesi.md)) |
| 2. Çözümün tasarımı | ✅ Tamamlandı | Masa durum makinesi, zaman kuralları, wireframe, sistem diyagramı ([prototip planı](prototip-plani.md)) |
| 3. Prototipin geliştirilmesi | ✅ v1.2 hazır | Çalışan web uygulaması, QR etiketleri, otomatik uçtan uca testler ([teknik rapor](teknik-rapor.md)) |
| TÜBİTAK 2209-A başvurusu | ✅ Yapıldı | 2026/1 dönemi başvurusu tamamlandı, değerlendirme sürecinde |
| 4. Etik izinler | ⏳ Hazırlanıyor (H2) | Etik kurul başvuru dosyası, onam formu ([protokol](arastirma-ve-etik-protokolu.md)) |
| 5. Kullanılabilirlik testi (1. döngü) | ○ H3 | T1–T3 test senaryoları hazır |
| 6. İterasyon (v1.3) | ○ H4 | 3 öncelikli iyileştirme belirlendi |
| 7. Saha denemesi (2. döngü) | ○ H5 | Kütüphane izni gerekiyor |
| 8. Pilot uygulama (≥30 öğrenci) | ○ Etik onaydan sonra | TÜBİTAK proje takvimi |
| 9. Analiz ve raporlama | ○ H6 ve sonrası | — |

**Bu hafta sunulacaklar:** Prototip planı (Ödev1001), çalışan prototip taslağı ve aşağıdaki yöntem planı.

## 2. Problem ve amaç

Sınav dönemlerinde kütüphanede yer bulamama sorununun asıl nedeni kapasite eksikliği değil, masaya eşya bırakılarak uzun süre dönülmeyen **hayalet rezervasyonlar** ve boş masaların görünmez olmasıdır. Bu belirsizlik öğrencinin çalışma belleğini gereksiz yere meşgul eder (harici bilişsel yük; Sweller, 2020; Paas vd., 2003) ve adalet algısını zedeleyerek motivasyonu düşürür (Ryan ve Deci, 2000).

**Amaç:** QR kod tabanlı, donanımsız bir masa yönetim sisteminin (Dijital Düzen) masa kullanımına, öğrencilerin algıladığı bilişsel yüke ve öğrenme motivasyonuna etkisini incelemek ve sistemi kullanıcı geri bildirimleriyle döngüsel olarak geliştirmek.

## 3. Araştırma soruları

1. Dijital Düzen, öğrencilerin boş masa bulma süresini nasıl etkilemektedir?
2. Mola kuralı ve otomatik boşaltma, masaların eşya ile uzun süreli işgalini nasıl etkilemektedir?
3. Öğrenciler sistemin kullanılabilirliğini, bilişsel yükünü ve adaletini nasıl değerlendirmektedir?
4. Sistem kullanımı, öğrencilerin kütüphanede çalışma motivasyonu algısıyla nasıl ilişkilidir?
5. Kullanıcı geri bildirimleri doğrultusunda sistem hangi tasarım ilkeleriyle iyileştirilebilir?

## 4. Yöntem planı

### 4.1. Araştırma modeli

Çalışma, gerçek öğrenme ortamında tekrarlı **tasarla → uygula → değerlendir → yeniden tasarla** döngülerine dayanan **Tasarım Tabanlı Araştırma** modeliyle yürütülür (Wang ve Hannafin, 2005; Anderson ve Shattuck, 2012). Döngülerin yapılandırılmasında Bannan-Ritland'ın (2003) Bütünleşik Öğrenme Tasarımı Çerçevesi kullanılır. Nicel (log verisi, ölçek) ve nitel (görüşme) veriler birlikte toplandığından yaklaşım **karma yöntemli**dir.

```
Döngü 0          Döngü 1                 Döngü 2                 Pilot
Keşif     →   Tasarım + v1.2   →   Test (T1–T3) → v1.3   →   Saha denemesi   →   ≥30 öğrenci
(tamam)        (tamam)               (H3–H4)                  (H5)                (etik onay sonrası)
```

### 4.2. Çalışma ortamı ve katılımcılar

- **Ortam:** Ankara Üniversitesi Eğitim Bilimleri Fakültesi Kütüphanesi çalışma salonu; 12 masa (6 Sessiz Salon, 6 Grup Çalışma Alanı).
- **Döngü 1 (kullanılabilirlik):** 6 gönüllü öğrenci (amaçlı/uygun örnekleme).
- **Döngü 2 (saha denemesi):** 10–12 gönüllü öğrenci, 2 gün.
- **Pilot:** En az 30 gönüllü üniversite öğrencisi, 2–4 hafta.
- **Dahil etme ölçütleri:** 18 yaş üstü, akıllı telefon sahibi, kütüphaneyi kullanan ve onam veren öğrenci.

### 4.3. Veri toplama araçları

| Araç | Toplanan veri | Araştırma sorusu |
| --- | --- | --- |
| Uygulama içi anonim loglar | Masa bulma süresi, oturum ve mola süreleri, otomatik boşa düşme sıklığı, giriş yolu (QR/kod/liste), masa ve bölge kullanımı | AS1, AS2 |
| Görev tabanlı kullanılabilirlik testi (T1–T3) | Görev tamamlama oranı, hata sayısı, süre | AS3, AS5 |
| Sistem Kullanılabilirlik Ölçeği (SUS) | Kullanılabilirlik puanı (0–100) | AS3 |
| Kısa algı ölçeği (5'li Likert) | Algılanan bilişsel yük, adalet algısı, motivasyon | AS3, AS4 |
| Yarı yapılandırılmış görüşme | Deneyim, kuralların adilliği, öneriler | AS3, AS4, AS5 |
| Gözlem formu | Masaya eşya bırakma, QR kullanımı | AS2 |

### 4.4. Uygulama süreci

1. Etik kurul onayı ve kütüphane yönetimi izninin alınması.
2. QR etiketlerinin masalara, bilgilendirme panolarının salona yerleştirilmesi.
3. Katılımcılara bilgilendirme ve aydınlatılmış onam.
4. **Ön gözlem** (uygulama öncesi): belirli saatlerde eşya ile işgal edilen masa sayısı ve boş yer arama davranışının gözlenmesi.
5. Uygulama dönemi: öğrenciler sistemi doğal çalışma rutininde kullanır; loglar anonim olarak toplanır.
6. Dönem sonu: SUS ve algı ölçeği, gönüllülerle görüşmeler.
7. Her döngü sonunda bulguların analizi ve prototipin iyileştirilmesi.

### 4.5. Veri analizi

- **Loglar:** Betimsel istatistikler (ortalama, medyan, dağılım). Otomatik boşa düşme oranı = (mola_suresi_doldu + oturum_suresi_doldu) / oturum_basladi. Hızlı test modunda üretilen kayıtlar analizden çıkarılır.
- **Ön ve son gözlem karşılaştırması:** Eşya ile işgal edilen masa oranındaki değişim.
- **Ölçekler:** SUS puanının standart yöntemle hesaplanması; Likert maddeleri için betimsel istatistik.
- **Görüşmeler:** Tematik analiz; iki kodlayıcı ile kodlayıcılar arası tutarlılık.
- **Bütünleştirme:** Nicel ve nitel bulgular her DBR döngüsünün sonunda tasarım kararlarına dönüştürülür.

### 4.6. Geçerlik, güvenirlik ve sınırlılıklar

- Loglar sistem tarafından otomatik ve zaman damgalı tutulduğundan ölçüm hatası düşüktür; ancak QR okutmadan oturan öğrenciler loglara yansımaz (gözlem formu ile desteklenir).
- Gönüllü örneklem sonuçların genellenebilirliğini sınırlar.
- Katılımcı teşhisi (doğrulama) ve uzman görüşü ile nitel bulguların inandırıcılığı artırılır.

### 4.7. Etik

Kişisel veri toplanmaz; her cihaza rastgele `ANON-XXXXXX` kimliği atanır. Katılım gönüllüdür ve her an çekilme hakkı vardır. Ayrıntılar: [Araştırma ve etik protokolü](arastirma-ve-etik-protokolu.md).

## 5. Şimdiye kadarki bulgular (geliştirme aşaması)

- Prototip, mobil tarayıcıda otomatik uçtan uca senaryolarla test edilmiş; QR bağlantısı, oturum, mola, uyarı, otomatik boşaltma, kod girişi ve dışa aktarma senaryolarının tamamı hatasız geçmiştir.
- İlk vaka çalışmasındaki kullanıcı testlerinden iki tasarım ihtiyacı belirlenmiştir: yürüme süresi için **geçici ayırma** ve sıra bekleyen yokken **süre uzatma**. Bunlar v1.3'te uygulanacaktır.
- Kaynakça doğrulamasında 15 kaynaktan 12'sinin doğru, 2'sinin künyesinin hatalı, 1'inin doğrulanamadığı görülmüş ve liste düzeltilmiştir.

## 6. Sonraki adımlar

| Ne zaman | Ne |
| --- | --- |
| Hafta 2 | Prototip planı teslimi ve sunumu; etik kurul başvurusu; QR etiketlerinin basımı |
| Hafta 3 | T1–T3 kullanılabilirlik testleri |
| Hafta 4 | v1.3 iterasyonu |
| Hafta 5 | Saha denemesi |
| Hafta 6 | Analiz, final rapor ve video sunum |

Ayrıntılı plan: [6 haftalık çalışma planı](alti-haftalik-calisma-plani.md).

## 7. Sunum akışı (yaklaşık 5 dakika)

1. **Problem (45 sn):** "Kütüphanede yer yok" yanılsaması, hayalet rezervasyonlar.
2. **Kuramsal temel (45 sn):** Bilişsel yük ve öz-belirleme; QR kodun fiziksel–dijital köprü olması.
3. **Çözüm ve canlı demo (90 sn):** Hızlı test modunu aç → QR okut → oturum başlat → molaya çık → 12. saniyede uyarı → 15. saniyede otomatik boşalma → başlığa 5 dokunuşla araştırmacı paneli.
4. **Yöntem planı (60 sn):** DBR döngüleri, katılımcılar, veri toplama araçları, analiz.
5. **Şu anki aşama ve takvim (30 sn):** Gantt şeması, Hafta 2.
6. **Kapanış (15 sn):** Beklenen katkı ve sonraki adımlar.

## Kaynakça

Bkz. [kaynakca.md](kaynakca.md).
