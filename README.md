# Chuck Norris Gerçeği 🥋
> Gerçekler sizi özgürleştirir, Chuck Norris ise gerçeği kırar.

[![Live](https://img.shields.io/badge/live-Netlify-green)](https://chuck-norris-gercegi.netlify.app)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

## ✨ Özellikler

- **API Entegrasyonu:** `icanhazdadjoke` API'sinden kategori bazlı (dev, explicit vb.) şaka çekme.
- **Dayanıklı Yapı:** Ağ hatalarında veya API limitlerinde devreye giren **yerel 10 şaka** yedek sistemi (fallback).
- **Etkileşimli Arayüz:** CSS 3D **Flip (Kart Çevirme)** animasyonu ile "bilgi kartı" hissiyatı.
- **Paylaşılabilir Çıktı:** Canvas API kullanılarak anlık **görsel kart (PNG)** oluşturma ve indirme/paylaşma.
- **Saf Teknoloji:** Framework, bundler veya bağımlılık **yok**. Sadece tarayıcı standartları.

## 🛠 Teknolojiler

| Katman | Teknoloji | Not |
| :--- | :--- | :--- |
| **Yapı** | `HTML5` | Semantik, erişilebilir (a11y) işaretleme |
| **Stil** | `CSS3` | Custom Properties, Flexbox/Grid, 3D Transforms, `prefers-reduced-motion` desteği |
| **Mantık** | `Vanilla JavaScript (ES6+)` | Modüler yapı (IIFE/Modules), `fetch/async-await`, Canvas API |

## 🚀 Kurulum ve Çalıştırma

Bağımlılık kurulumu (`npm install`, `yarn` vb.) **gerektirmez**.

```bash
# 1. Depoyu klonlayın
git clone https://github.com/kullanici-adi/chuck-norris-gercegi.git

# 2. Klasöre gidin
cd chuck-norris-gercegi

# 3. Tarayıcıda açın (Çift tıklama veya Live Server)
# index.html dosyası doğrudan çalışır.
```

> **İpucu:** VS Code kullanıyorsanız "Live Server" eklentisi ile `index.html` > `Open with Live Server` deyin.

## 📂 Proje Yapısı

```text
chuck-norris-gercegi/
├── index.html          # Ana yapı, meta etiketleri, SEO
├── style.css           # Tüm stiller, animasyonlar, temalar
├── app.js              # Uygulama mantığı (API, DOM, Canvas, State)
├── data/
│   └── fallback.json   # Yerel yedek şakalar (10 adet)
└── assets/
    └── favicon.ico     # Chuck ikonu
```

## 📜 Lisans

Bu proje **MIT Lisansı** ile lisanslanmıştır. Detaylar için [`LICENSE`](LICENSE) dosyasına bakın.

---

<p align="center">
  <sub>Eğlence amaçlı yapılmıştır. Chuck Norris'un izniyle derlenmiştir. 😎</sub>
</p>
