# VibeMatch — Çoklu Ruh Hali ve Benzer Şarkı Öneri Platformu

VibeMatch; kullanıcıların birden fazla ruh hali/tema (Dram, Chill, Spor, Doğa, Pop, Rap, Rock, Gece Sürüşü, Odaklanma, Melankolik, Enerjik, Akustik, Elektronik, Arabesk/Damar, R&B, Indie) ve dil (Türkçe / Yabancı) seçerek 1.000 şarkılık havuzdan kendilerine uygun şarkılar keşfetmesini, beğendikleri bir şarkıya benzer parçaları bulmasını ve kendi şarkı önerilerini Supabase veritabanına ekleyerek topluluk listesini genişletmesini sağlayan mobil uyumlu web uygulamasıdır.

## Canlı Site Linki
- **GitHub Pages:** file:///C:/Users/kucuk/Desktop/sarki%20%C3%B6nerisi/index.html

## Kullanılan Teknolojiler ve Güvenlik Önlemleri
- **Frontend:** Saf HTML5, CSS3 ve Vanilla JavaScript (390 px mobil uyumlu responsive tasarım).
- **Veritabanı:** Supabase (`@supabase/supabase-js` CDN).
- **Güvenlik:** Yalnızca Publishable (`anon`) anahtar kullanılmıştır. Row Level Security (RLS) aktiftir ve `anon` rolüne yalnızca `SELECT` ve `INSERT` yetkisi verilmiştir. XSS saldırılarına karşı tüm kullanıcı girdileri DOM'a `innerHTML` yerine `textContent` ile yazdırılmaktadır.

## Ekran Görüntüleri
`screenshots/` klasörü içerisinde masaüstü görünümü, 390 px mobil görünümü ve Supabase veritabanı kayıt ekranı yer almaktadır.

## Yapay Zekâ Kullanım Beyanı
Bu proje, Kapadokya Üniversitesi MYE104 Yapay Zekâ Destekli Modern Yazılım Geliştirme dersi Ödev 4 kapsamında hazırlanmıştır. Proje planlaması, arayüz ve veritabanı kodlarının oluşturulması ile 1.000 şarkılık veri setinin derlenmesi süreçlerinde **Claude** ve **Gemini** büyük dil modellerinden yararlanılmış; üretilen kodlar tarafımdan düzenlenmiş, Supabase ile entegre edilmiş ve test edilmiştir.
