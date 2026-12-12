# Proje Adı: VibeMatch — Çoklu Ruh Hali ve Benzer Şarkı Öneri Platformu

## 1. Sitenin Amacı
Kullanıcıların birden fazla ruh hali/tema (Dram, Chill, Spor, Doğa, Pop, Rap, Rock, Gece Sürüşü, Odaklanma, Nostalji, Melankolik, Enerjik, Akustik, Elektronik, Arabesk/Damar, R&B, Indie) ve dil (Türkçe / Yabancı) seçerek 1.000 şarkılık geniş havuzdan kendilerine uygun parçaları keşfetmesini, beğendikleri bir şarkıya benzer parçaları tek tıkla bulmasını ve kendi şarkı önerilerini Supabase veritabanına ekleyerek topluluk havuzunu büyütmesini sağlamak.

## 2. Hedef Kitle
Müzik keşfetmeyi seven üniversite öğrencileri, ders çalışma/oyun/spor/gece sürüşü sırasında ruh haline göre hızlı şarkı arayan dinleyiciler.

## 3. Sayfa Bölümleri
- **Üst Başlık (Header):** Site adı (VibeMatch), kısa açıklama ve toplam şarkı sayacı (1.000 hazır havuz + Supabase'den gelen topluluk şarkıları).
- **Akıllı Filtreleme ve Çoklu Konu Seçimi Alanı:**
  - Dil filtresi: Tümü, Türkçe, Yabancı.
  - Çoklu konu/etiket seçimi (Multi-select): Dram, Chill, Spor, Doğa, Pop, Rap, Rock, Gece Sürüşü, Odaklanma, Melankolik, Enerjik, Akustik, Elektronik, Arabesk/Damar, R&B, Indie.
  - Arama çubuğu: Şarkı adı veya sanatçıya göre anlık filtreleme.
- **Benzer Şarkı Bulucu:** Her şarkı kartında bulunan "Benzer Şarkılar" butonu ile seçilen şarkının diline ve ortak konu etiketlerine göre benzerlik puanı hesaplayarak en yakın şarkıları listeleme.
- **Şarkı Öneri Kartları Listesi:** Şarkı adı, sanatçı, dil rozeti, konu etiketleri, kısa atmosfer notu ve benzer şarkı bulma butonu.
- **Topluluk Şarkı Ekleme Formu (Supabase Entegrasyonu):** Kullanıcıların takma ad (rumuz), şarkı adı, sanatçı, dil, konu etiketleri ve kısa not girerek Supabase `sarki_onerileri` tablosuna yeni kayıt eklemesini sağlayan form.

## 4. Tasarım ve Ton
- Modern, koyu tema (yüksek kontrastlı), okunaklı, genç ve dinamik arayüz.
- Mobil uyumlu: 390 px telefon ekranında yatay taşma olmadan tek sütunlu kart düzeni ve dokunmaya uygun etiket butonları.

## 5. Olmayacaklar Listesi (Kapsam Dışı)
- Gerçek kişisel veri (e-posta, telefon, şifre, kimlik bilgisi vb.) kesinlikle toplanmayacak; testlerde yalnızca takma ad ve hayali veriler kullanılacak.
- Kullanıcı girişi (Auth / Login) veya admin paneli olmayacak.
- Veritabanından veri silme (DELETE) veya güncelleme (UPDATE) işlemi olmayacak; yalnızca okuma (SELECT) ve ekleme (INSERT) yapılacak.
- Telifli ses/MP3 dosyası barındırma veya indirme olmayacak.
- XSS güvenliği için kullanıcı verileri sayfaya `innerHTML` ile değil yalnızca `textContent` ile yazılacak.

## 6. Eksik / Sonradan Tamamlanan Bilgiler
- [TAMAMLANDI] Supabase Project URL (`SUPABASE_URL`)
- [TAMAMLANDI] Supabase Publishable Key (`SUPABASE_KEY`)
- [EKSİK] GitHub Pages canlı yayın linki (Yayınlandıktan sonra README.md dosyasına eklendi)
