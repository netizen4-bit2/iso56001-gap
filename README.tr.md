# ISO 56001:2024 GAP Analizi — İnovasyon Yönetim Sistemi (İYS) Öz Değerlendirme Aracı

<p align="center">
  <strong>Ücretsiz ve Açık Kaynaklı ISO 56001:2024 İnovasyon Yönetim Sistemi (İYS) GAP Analizi, Kontrol Listesi ve Belgelendirmeye Hazırlık Web Uygulaması — Madde 4–10 (94 Gereklilik), Çift Modlu Arayüz, %100 Tarayıcı İçi Gizlilik.</strong>
</p>

<p align="center">
  <a href="README.md"><b>English 🇬🇧</b></a> • <b>Türkçe 🇹🇷</b>
</p>

<p align="center">
  <a href="https://netizen4-bit2.github.io/iso56001-gap/"><img src="https://img.shields.io/badge/Canl%C4%B1_Uygulama-Hemen_Kullan-16A34A?style=for-the-badge&logo=google-chrome&logoColor=white" alt="Canlı Uygulama"></a>
  <a href="https://github.com/netizen4-bit2/iso56001-gap/blob/main/LICENSE"><img src="https://img.shields.io/badge/Lisans-MIT-blue.svg?style=for-the-badge" alt="MIT Lisansı"></a>
  <a href="https://opencollective.com/alpai"><img src="https://img.shields.io/badge/Open_Collective-Destekle-3385FF?style=for-the-badge&logo=open-collective&logoColor=white" alt="Open Collective"></a>
  <a href="https://www.patreon.com/netizen4_bit"><img src="https://img.shields.io/badge/Patreon-Destekle-F96854?style=for-the-badge&logo=patreon&logoColor=white" alt="Patreon"></a>
  <a href="https://www.linkedin.com/in/nihatkasim"><img src="https://img.shields.io/badge/LinkedIn-Ba%C4%9Flant%C4%B1-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
</p>

---

## 🌐 Canlı Sürüm (Kurulum Gerektirmez)

👉 **[ISO 56001:2024 GAP Analizi Web Aracını Aç](https://netizen4-bit2.github.io/iso56001-gap/)**

*(Tüm veriler yalnızca tarayıcınızda `localStorage` üzerinde saklanır; sunucu, üyelik veya bulut paylaşımı yoktur.)*

---

## ✨ Temel Özellikler

* **Tam ISO 56001:2024 Kapsamı:** Madde 4–10 arası toplam **94 gereklilik** (Kuruluşun Bağlamı, Liderlik, Planlama, Destek, Operasyon, Performans Değerlendirme, İyileştirme) ve **ISO 56002 / ISO/TR 56004** uyumlu yapı.
* **Çift Görünüm Modu (Firma & Danışman):**
  * **🏢 Firma Modu (Öz Değerlendirme):** Sade firma dili, örnek açıklamalar ve emin olunmayan maddeler için *"Emin değilim (`?`)"* seçeneği.
  * **📋 Danışman Modu (Standart / Denetim):** ISO 56001 gereklilik metinleri, denetim soruları, kanıt, tespit edilen boşluk, öncelik, sorumlu ve hedef tarih takibi.
* **Yönetici Özeti ve Grafikler:** Madde bazında ortalama puan (0–4), genel uyum %, belgelendirme hazırlık durumu (**Hazır ≥%85 · Yakın ≥%60 · Çalışma Gerekli ≥%30 · Kritik <%30**), **Kanıt Güveni KPI**, etkileşimli radar ve dağılım grafikleri, otomatik **Öncelikli 3 Adım**.
* **Otomatik Aksiyon Planı:** Puanı 0–2 olan veya boşluk yazılan tüm maddeler otomatik listelenir; tür, durum, ilerleme %, çaba (G/A) ve maliyet (TL) takibi yapılır.
* **Çoklu Firma Kayıt Yönetimi:** Danışmanlar tek tarayıcıda birden fazla firma için ayrı değerlendirme kaydı tutabilir; açık/koyu tema desteklidir.
* **Zengin Dışa Aktarma:** Tek tıkla **Excel (`.xlsx`)**, **PDF / Yazdır**, **JSON kaydet/yükle** ve **E-posta ile özet gönderme**.

---

## 📁 Dosya Yapısı

| Dosya | Açıklama |
| :--- | :--- |
| `index.html` | Sayfa yapısı, SEO ve Schema.org yapılandırılmış verisi |
| `style.css` | Açık/koyu tema ve yazdırma/PDF stilleri |
| `app.js` | Puanlama, Çift Mod, Chart.js grafikleri, çoklu kayıt ve Excel/JSON dışa aktarma |
| `data.js` | 94 maddelik ISO 56001:2024 gereklilik seti |
| `extract.py` | Excel şablonundan `data.js` üreten Python aracı |

---

## 💻 Yerel Çalıştırma ve Şablon Güncelleme

```bash
git clone https://github.com/netizen4-bit2/iso56001-gap.git
cd iso56001-gap
python -m http.server 8000
# Tarayıcıda http://localhost:8000 adresini açın
```

Excel şablonu güncellendiğinde `data.js` dosyasını yeniden üretmek için:
```bash
pip install openpyxl
python extract.py ISO56001_GAP_Analizi_Sablonu.xlsx
```

---

## 🖥️ Yerel Denetim İş Akışları İçin ALP AI Ajanik Terminalini Kullanın

Dışa aktardığınız ISO 56001 `.json` veya `.xlsx` boşluk analizi raporlarından şirket içi gizli verilerinizi buluta göndermeden politika taslakları ve yol haritaları üretmek ister misiniz?

**[ALP (Agentic Local Processing) Terminal](https://github.com/netizen4-bit2/alpai)** — yerel **Ollama** modelleri ve bulut LLM'lerle çalışan sıfır telemetrili, açık kaynaklı masaüstü yapay zeka terminali:
* 🔗 **[ALP Terminal v1.8 İndir (Windows Kurulum Sihirbazı & macOS DMG)](https://github.com/netizen4-bit2/alpai/releases/tag/v1.8)**

---

## ☕ Projeye Sponsor Olun ve Destekleyin

Bu ISO 56001:2024 GAP Analizi aracı ücretsiz ve açık kaynaklı olarak bağımsız şekilde geliştirilmektedir. Kurumunuzun belgelendirme hazırlığına veya danışmanlık projelerinize katkı sağlıyorsa geliştirmeye destek olabilirsiniz:

<p align="center">
  <a href="https://opencollective.com/alpai">
    <img src="https://img.shields.io/badge/Open_Collective-Open_Collective'da_Destekle-3385FF?style=for-the-badge&logo=open-collective&logoColor=white" alt="Open Collective'da Destekle"/>
  </a>
  &nbsp;&nbsp;
  <a href="https://www.patreon.com/netizen4_bit">
    <img src="https://img.shields.io/badge/Patreon-Patreon'da_Destekle-F96854?style=for-the-badge&logo=patreon&logoColor=white" alt="Patreon'da Destekle"/>
  </a>
</p>

* 🌐 **Open Collective Üzerinden Sponsor Olun:** [opencollective.com/alpai](https://opencollective.com/alpai)
* 💖 **Patreon Üzerinden Bağımsız Geliştirmeyi Destekleyin:** [patreon.com/netizen4_bit](https://www.patreon.com/netizen4_bit)
* 💼 **ISO 56001 Danışmanlık, Özel Kurumsal Araçlar ve İş Birliği:** [LinkedIn (Nihat Kasim)](https://www.linkedin.com/in/nihatkasim)

---

## 📄 Lisans

Bu proje **MIT Lisansı** kapsamında dağıtılmaktadır. Detaylar için [LICENSE](LICENSE) dosyasına bakabilirsiniz.

Telif Hakkı © 2026 [netizen4-bit2](https://github.com/netizen4-bit2).
