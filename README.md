# ISO 56001:2024 GAP Analizi — Web Öz Değerlendirme Aracı

İnovasyon Yönetim Sistemi (İYS) için GAP analizi ve kontrol listesinin web sürümü.
İçerik `ISO56001_GAP_Analizi_Sablonu.xlsx` şablonundan birebir alınmıştır (Madde 4–10, 94 gereklilik).

**Canlı sürüm:** https://netizen4-bit2.github.io/iso56001-gap/

## Özellikler
- Firma ve analiz bilgileri (Kapak sayfası)
- Madde 4–10 için her gerekliliğe 0–4 uyum puanı, kanıt, tespit edilen boşluk, öncelik, önerilen aksiyon, sorumlu, hedef tarih
- Yönetici Özeti: madde bazında ortalama puan, uyum %, durum (Hazır / Yakın / Çalışma Gerekli / Kritik), radar ve dağılım grafikleri, öncelikli 3 adım
- Aksiyon Planı: puanı 0–2 olan veya boşluk yazılan gereklilikler otomatik listelenir; tür, durum, ilerleme, çaba, maliyet takibi
- Excel (.xlsx) dışa aktarma, PDF/yazdırma, JSON ile kaydet/yükle, e-posta ile özet gönderme
- Veriler yalnızca tarayıcıda (localStorage) saklanır; sunucu yoktur

## Dosyalar
| Dosya | Açıklama |
|---|---|
| `index.html` | Sayfa yapısı |
| `style.css` | Görünüm |
| `app.js` | Hesaplama ve etkileşim |
| `data.js` | Gereklilikler (Excel'den üretilir) |
| `extract.py` | Excel şablonundan `data.js` üretir |

## Gereklilikleri güncelleme
Excel şablonu değişirse:
```bash
pip install openpyxl
python extract.py ISO56001_GAP_Analizi_Sablonu.xlsx   # data.js'i yeniden üretir
```

## Yerel çalıştırma
```bash
python -m http.server 8000
# http://localhost:8000
```
