# 🗺️ Note Map

Harita üzerinde konum bazlı not almanı sağlayan bir web uygulaması. Haritada bir noktaya tıklayıp o konuma not ekleyebilir, notlarını listede görebilir ve istediğin notun konumuna harita üzerinde gidebilirsin.

🔗 **Canlı Demo:** [hasankoparan.github.io/note-map](https://hasankoparan.github.io/note-map/)

## ✨ Özellikler

- 📍 Kullanıcının konumunu alarak haritayı bulunduğu yerde açar (izin verilmezse varsayılan konum kullanılır)
- 📝 Haritada tıklanan noktaya başlık, tarih ve durum bilgisiyle not ekleme
- 🏷️ Durumuna göre farklı ikonlarla gösterilen notlar (Ziyaret, Park, Ev, İş)
- ✈️ Bir notun konumuna tek tıkla harita üzerinde gitme
- 🗑️ Onay alarak not silme
- 💾 Notların localStorage ile tarayıcıda saklanması, sayfa yenilense de kaybolmaz
- 📂 Açılıp kapanabilen not paneli

## 🛠️ Kullanılan Teknolojiler

- HTML5
- CSS3
- JavaScript (ES6 Modülleri)
- [Leaflet.js 1.9.4](https://leafletjs.com/)
- OpenStreetMap
- Geolocation API
- localStorage

## 🚀 Bilgisayarında Çalıştırma

1. Repoyu klonla:
   ```
   git clone https://github.com/HasanKoparan/note-map.git
   ```
2. Klasörü VS Code ile aç.
3. `index.html` dosyasını **Live Server** eklentisiyle başlat.

> Proje ES6 modülleri kullandığı için `index.html` dosyasına doğrudan çift tıklayarak açıldığında çalışmaz, bir yerel sunucu gerekir.

## 👤 Geliştirici

**Hasan Koparan** – [GitHub](https://github.com/HasanKoparan)
