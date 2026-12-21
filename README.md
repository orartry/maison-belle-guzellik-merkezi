# Linea Mobilya — Modern Mobilya İmalat Web Sitesi (v2)

Logo, görseller, iletişim bilgileri ve ürün koleksiyonlarını HTML/CSS kodlarına dokunmadan tek bir dosyadan (**`ayarlar.js`**) yönetebileceğiniz, **GitHub Pages** uyumlu modern web sitesi.

## Dosya Yapısı
- **`ayarlar.js`** — Logo, kapak fotoğrafı, hakkımızda görseli, iletişim bilgileri ve tüm ürünlerin tek merkezden düzenlendiği dosya.
- **`assets/`** — Kendi logo (`logo.png`) ve ürün fotoğraflarınızı koyacağınız klasör.
- `index.html`, `style.css`, `script.js` — Sayfa yapısı, tasarım ve etkileşim kodları.

## Hızlı Özelleştirme (`ayarlar.js`)
1. Kendi görsellerinizi `assets/` klasörüne yükleyin.
2. `ayarlar.js` dosyasını açın:
   - `logoResmi: "assets/logo.png"` yazarak resim logo kullanabilirsiniz (boş bırakırsanız metin logo görünür).
   - `heroArkaPlan` ve `hakkimizdaGorseli` satırlarını güncelleyin.
   - `urunler` listesinden mevcut ürünlerin resim/bilgilerini değiştirin veya yeni ürün ekleyin.
