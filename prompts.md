# VibeMatch — Kullanılan Yapay Zekâ Araçları, Promptlar ve Hata Çözümleri

## Kullanılan LLM Araçları
- **Claude (Anthropic):** Mimari planlama, `index.html`, `style.css`, `script.js` ve ilk `supabase.sql` yapısının oluşturulması.
- **Gemini (Google):** `CONTEXT.md` gereksinim analizi, SQL yetki (`GRANT`) doğrulaması, 1.000 şarkılık (`500 Türkçe + 500 Yabancı`) `songs_data.js` veri setinin kompakt dizi formatında üretilmesi ve konsol/sözdizimi hatalarının giderilmesi.

---

## Aşama Aşama Kullanılan Promptlar

### 1. Prompt — Mimari Plan ve Temel Uygulama Kodları (Claude)
> "Aşağıdaki CONTEXT.md bilgi dosyasına göre mobil uyumlu (390 px) bir web uygulaması geliştirmek istiyorum. Tek seferde hem kısa mimari planı hem de 3 dosyanın tam çalışan kodlarını üretmeni istiyorum.
> Kurallar: Sadece saf HTML, CSS ve JavaScript (`index.html`, `style.css`, `script.js`), `@supabase/supabase-js` CDN bağlantısı, `sarki_onerileri` tablosu, `SUPABASE_URL` ve `SUPABASE_KEY` yer tutucuları, XSS koruması için tüm metinlerin `textContent` ile eklenmesi, çoklu konu filtresi, benzer şarkı algoritması ve 390 px mobil uyum. [CONTEXT.md içeriği eklendi]"

### 2. Prompt — Şarkı Havuzunun Kompakt Veri Formatında Genişletilmesi (Claude)
> "Mevcut VibeMatch web uygulamamdaki başlangıç şarkı havuzunu büyütmek istiyorum. Token sınırına takılmaman için şarkıları uzun nesne yerine kompakt dizi formatında yazmanı istiyorum. `songs_data.js` adında `const EK_SARKILAR = [ ... ];` dizisi oluştur, `index.html` bağlantısını ve `script.js` dönüştürücü bloğunu ver."

### 3. Prompt — Havuzun 500 Türkçe + 500 Yabancı (1.000 Şarkı) Seviyesine Çıkarılması (Gemini)
> "Mevcut `songs_data.js` dosyasındaki şarkı sayısını token/çıktı limitine takılmadan iki parça halinde (önce 425 Türkçe şarkı eklemesiyle toplam 500 Türkçe, ardından 425 Yabancı şarkı eklemesiyle toplam 500 Yabancı) 1.000 şarkıya tamamla."

---

## Karşılaşılan Hatalar ve Çözümleri

### Hata 1: Sayfada "0 şarkı havuzda" Görünmesi ve Etiketlerin Yüklenmemesi (`SyntaxError`)
- **Sorun:** `songs_data.js` dosyasına 500 Türkçe ve 500 Yabancı şarkı blokları birleştirilirken 499. satırdaki `["Buz Kırağı","Yıldız Tilbe","Türkçe",["Dram","Melankolik"],"Derin"]` elemanının sonuna virgül (`,`) eklenmediği için tarayıcı konsolunda `SyntaxError: Unexpected token '['` hatası oluştu ve tüm dizi yüklenemedi. Ayrıca dosya adının `songs_data_2.js` olarak kaydedilmesi nedeniyle `index.html` içindeki `<script src="songs_data.js">` bağlantısı dosyayı bulamadı.
- **Çözüm:** 499. satırın sonuna virgül eklendi, dosya adı `songs_data.js` olarak düzeltildi ve sayfa yenilendiğinde 1.000 şarkılık havuzun sorunsuz yüklendiği doğrulandı.

### Hata 2: Supabase Anon Rolü Yetki Kontrolü
- **Sorun:** RLS (Row Level Security) aktifken dışarıdan `anon` anahtarıyla veri okuma ve ekleme işlemlerinde yetki hatası alınmaması için şema ve tablo izinlerinin açıkça tanımlanması gerekti.
- **Çözüm:** `supabase.sql` içerisine `grant select, insert on public.sarki_onerileri to anon;` ve `grant usage, select on all sequences in schema public to anon;` komutları eklenerek SQL Editor'de çalıştırıldı.
