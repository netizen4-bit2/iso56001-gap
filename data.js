// ISO56001_GAP_Analizi_Sablonu.xlsx dosyasından otomatik üretilmiştir (extract.py)
const CLAUSES = [
 {
  "id": "4",
  "sheet": "Madde 4 - Kuruluşun Bağlamı",
  "title": "Madde 4 - Kuruluşun Bağlamı",
  "sections": [
   {
    "title": "4.1 Kuruluşu ve bağlamını anlama",
    "items": [
     {
      "code": "4.1.1",
      "req": "Kuruluşun amacı ve stratejik yönüyle ilgili dış konuları belirlemiştir.",
      "ref": "ISO 56002:2019 Md. 4.1",
      "q": "PESTLE / PEST analizi yapılmış mı? Siyasi, ekonomik, sosyal, teknolojik, yasal, çevresel dış konular dokümante edilmiş mi? İnovasyon perspektifinden fırsat alanları (opportunity areas) belirlenmiş mi?"
     },
     {
      "code": "4.1.2",
      "req": "Kuruluşun amacı ve stratejik yönüyle ilgili iç konuları belirlemiştir.",
      "ref": "ISO 56002:2019 Md. 4.1.3",
      "q": "İç bağlam analizi yapılmış mı? ISO 56002 Md. 4.1.3'te yer alan 9 boyutlu iç bağlam değerlendirmesi (vizyon, strateji, kültür, yetkinlikler, kaynaklar, vb.) uygulanmış mı? Güçlü ve zayıf yönler bu çerçevede tanımlanmış mı?"
     },
     {
      "code": "4.1.3",
      "req": "İnovasyon için fırsat alanları (opportunity areas) tanımlanmıştır.",
      "ref": "ISO 56002:2019 Md. 4.1",
      "q": "Dış ve iç bağlam analizinin çıktısı olarak inovasyon fırsat alanları açıkça belirlenmiş ve dokümante edilmiş mi?"
     },
     {
      "code": "4.1.4",
      "req": "Dış ve iç konular düzenli olarak gözden geçirilmektedir.",
      "ref": "ISO 56002:2019 Md. 4.1",
      "q": "Bağlam analizinin güncellenme sıklığı tanımlı mı? Son güncelleme ne zaman yapıldı? Değişiklikler kayıt altına alınıyor mu?"
     }
    ]
   },
   {
    "title": "4.2 İlgili paydaşların ihtiyaç ve beklentilerini anlama",
    "items": [
     {
      "code": "4.2.1",
      "req": "İnovasyon yönetim sistemiyle ilgili paydaşlar belirlenmiştir.",
      "ref": "ISO 56002:2019 Md. 4.2",
      "q": "Paydaş haritası mevcut mu? İç ve dış paydaşlar (müşteriler, tedarikçiler, çalışanlar, ortaklar, yatırımcılar, düzenleyiciler, akademi, vb.) listelenmiş mi?"
     },
     {
      "code": "4.2.2",
      "req": "Bu paydaşların inovasyon yönetim sistemiyle ilgili gereksinimleri belirlenmiştir.",
      "ref": "ISO 56002:2019 Md. 4.2",
      "q": "Her paydaşın ihtiyaç ve beklentileri analiz edilmiş mi? Paydaş güç-etki matrisi var mı?"
     },
     {
      "code": "4.2.3",
      "req": "Paydaşlarla iletişim ve katılım mekanizmaları kurulmuştur.",
      "ref": "ISO 56002:2019 Md. 4.2 / 7.4",
      "q": "Paydaşlarla nasıl iletişim kurulduğu tanımlı mı? Geri bildirim mekanizmaları işliyor mu?"
     }
    ]
   },
   {
    "title": "4.3 İnovasyon yönetim sisteminin kapsamının belirlenmesi",
    "items": [
     {
      "code": "4.3.1",
      "req": "İnovasyon yönetim sisteminin kapsamı (sınırları ve uygulanabilirliği) belirlenmiş ve dokümante edilmiştir.",
      "ref": "ISO 56002:2019 Md. 4.3",
      "q": "İYS kapsamı yazılı olarak tanımlı mı? Hangi birimleri, ürün/hizmetleri, coğrafi alanları kapsadığı belli mi?"
     },
     {
      "code": "4.3.2",
      "req": "Kapsam dış ve iç konuları, paydaş gereksinimlerini ve inovasyon niyetini dikkate almaktadır.",
      "ref": "ISO 56002:2019 Md. 4.3",
      "q": "Kapsam belirlenirken 4.1 ve 4.2 çıktıları kullanılmış mı? Kapsam dışı bırakılan alanlar gerekçeli mi?"
     },
     {
      "code": "4.3.3",
      "req": "İnovasyon türleri (artımlı, radikal, yıkıcı) ve inovasyon kategorileri (ürün, hizmet, süreç, iş modeli, vb.) tanımlanmıştır.",
      "ref": "ISO 56002:2019 Md. 4.3",
      "q": "Kuruluşun hedeflediği inovasyon türleri ve kategorileri açıkça belirlenmiş mi?"
     }
    ]
   },
   {
    "title": "4.4 İnovasyon yönetim sistemi",
    "items": [
     {
      "code": "4.4.1",
      "req": "İYS bu standardın gerekliliklerine uygun olarak kurulmuş, uygulanmış, sürdürülmekte ve sürekli iyileştirilmektedir.",
      "ref": "ISO 56002:2019 Md. 4.4",
      "q": "İYS'nin tüm süreçleri ve etkileşimleri belirlenmiş mi? Süreç akış şemaları/haritaları var mı?"
     },
     {
      "code": "4.4.2",
      "req": "İnovasyonu destekleyen bir kültür teşvik edilmektedir.",
      "ref": "ISO 56002:2019 Md. 4.4.2",
      "q": "Yaratıcılığı, denemeyi, öğrenmeyi, risk almayı, başarısızlıktan ders çıkarmayı, çeşitliliği teşvik eden bir kültür için somut uygulamalar var mı?"
     },
     {
      "code": "4.4.3",
      "req": "Çalışanların ve dış paydaşların katılımı (collaboration) sağlanmaktadır.",
      "ref": "ISO 56002:2019 Md. 4.4.3",
      "q": "İç ve dış işbirliği mekanizmaları (hackathon, fikir platformu, açık inovasyon, vb.) tanımlı mı?"
     }
    ]
   }
  ]
 },
 {
  "id": "5",
  "sheet": "Madde 5 - Liderlik",
  "title": "Madde 5 - Liderlik",
  "sections": [
   {
    "title": "5.1 Liderlik ve taahhüt",
    "items": [
     {
      "code": "5.1.1",
      "req": "Üst yönetim İYS için liderlik ve taahhüt göstermektedir.",
      "ref": "ISO 56002:2019 Md. 5.1.1",
      "q": "Üst yönetimin İYS'ye sahiplenmesi nasıl gösteriliyor? Toplantı tutanakları, iç iletişim mesajları, ayrılan kaynaklar gibi kanıtlar var mı?"
     },
     {
      "code": "5.1.2",
      "req": "Üst yönetim inovasyon vizyonu ve stratejisini belirlemiş ve iletmiştir.",
      "ref": "ISO 56002:2019 Md. 5.1.2",
      "q": "İnovasyon vizyonu yazılı mı? Kuruluş genelinde paylaşılmış mı? Stratejik plana entegre mi?"
     },
     {
      "code": "5.1.3",
      "req": "İYS, kuruluşun iş süreçleri ile entegre edilmiştir.",
      "ref": "ISO 56002:2019 Md. 5.1.1",
      "q": "İnovasyon yönetimi, diğer yönetim sistemleriyle (ISO 9001, ISO 27001, vb.) ve iş süreçleriyle nasıl ilişkilendirilmiş?"
     },
     {
      "code": "5.1.4",
      "req": "Sürekli iyileştirme teşvik edilmektedir.",
      "ref": "ISO 56002:2019 Md. 5.1.1 / 10",
      "q": "Sürekli iyileştirmeye yönelik düzenli mekanizmalar (gözden geçirme, iyi uygulama paylaşımı, vb.) var mı?"
     }
    ]
   },
   {
    "title": "5.2 İnovasyon politikası",
    "items": [
     {
      "code": "5.2.1",
      "req": "Üst yönetim bir inovasyon politikası oluşturmuş ve dokümante etmiştir.",
      "ref": "ISO 56002:2019 Md. 5.2",
      "q": "Yazılı bir inovasyon politikası var mı? Üst yönetim tarafından onaylanmış mı? Yayım tarihi ve revizyon bilgisi içeriyor mu?"
     },
     {
      "code": "5.2.2",
      "req": "Politika kuruluşun amacına uygun ve İYS hedefleri için bir çerçeve sağlamaktadır.",
      "ref": "ISO 56002:2019 Md. 5.2",
      "q": "Politika içeriği: amaç, kapsam, taahhütler, hedef çerçevesi, sürekli iyileştirme ifadesi içeriyor mu?"
     },
     {
      "code": "5.2.3",
      "req": "Politika kuruluş içinde iletilmiş ve ilgili paydaşlara sunulmuştur.",
      "ref": "ISO 56002:2019 Md. 5.2",
      "q": "Politika çalışanlara nasıl duyurulmuş? İntranet, panolar, oryantasyon eğitimleri vb. kullanılıyor mu?"
     }
    ]
   },
   {
    "title": "5.3 Roller, sorumluluk ve yetkiler",
    "items": [
     {
      "code": "5.3.1",
      "req": "İYS için roller, sorumluluk ve yetkiler atanmış ve iletişimi yapılmıştır.",
      "ref": "ISO 56002:2019 Md. 5.3",
      "q": "İYS yöneticisi/komite atanmış mı? Görev tanımları yazılı mı? Organizasyon şeması güncel mi?"
     },
     {
      "code": "5.3.2",
      "req": "Üst yönetim İYS'nin uygunluğunu raporlama sorumluluğu atamıştır.",
      "ref": "ISO 56002:2019 Md. 5.3",
      "q": "İYS performansının üst yönetime raporlanmasından sorumlu kişi/birim tanımlı mı?"
     },
     {
      "code": "5.3.3",
      "req": "Şampiyonlar/elçiler veya inovasyon liderleri tanımlanmıştır.",
      "ref": "ISO 56002:2019 Md. 5.3",
      "q": "Birim bazında inovasyon temsilcileri/şampiyonları belirlenmiş mi? Görev ve katkıları tanımlı mı?"
     }
    ]
   }
  ]
 },
 {
  "id": "6",
  "sheet": "Madde 6 - Planlama",
  "title": "Madde 6 - Planlama",
  "sections": [
   {
    "title": "6.1 Fırsat ve tehditleri ele almaya yönelik eylemler",
    "items": [
     {
      "code": "6.1.1",
      "req": "İYS planlamasında, 4.1 ve 4.2 maddelerinde belirlenen konular dikkate alınmıştır.",
      "ref": "ISO 56002:2019 Md. 6.1",
      "q": "Bağlam ve paydaş analizinin çıktıları planlamaya nasıl yansıtıldı? İzlenebilirlik var mı?"
     },
     {
      "code": "6.1.2",
      "req": "İnovasyona ilişkin fırsat ve tehditler belirlenmiş; belirsizlik ve risk türleri analiz edilmiştir.",
      "ref": "ISO 56002:2019 Md. 6.1",
      "q": "Risk yaklaşımı 'fırsat ve tehdit' olarak ele alınmış mı? Belirsizliklerin türleri (teknolojik, pazar, operasyonel) sınıflandırılmış mı?"
     },
     {
      "code": "6.1.3",
      "req": "Fırsatlardan yararlanmak ve tehditleri yönetmek için eylemler planlanmıştır.",
      "ref": "ISO 56002:2019 Md. 6.1",
      "q": "Belirlenen fırsat ve tehditler için somut eylem planları, sorumlular ve süreler tanımlı mı?"
     },
     {
      "code": "6.1.4",
      "req": "Eylemlerin etkinliği değerlendirilmektedir.",
      "ref": "ISO 56002:2019 Md. 6.1 / 9.1",
      "q": "Eylemlerin sonuçları izleniyor mu? Etkinlik değerlendirme yöntemi mevcut mu?"
     }
    ]
   },
   {
    "title": "6.2 İnovasyon hedefleri ve bunlara ulaşmak için planlama",
    "items": [
     {
      "code": "6.2.1",
      "req": "İnovasyon hedefleri belirlenmiş ve dokümante edilmiştir.",
      "ref": "ISO 56002:2019 Md. 6.2",
      "q": "Birim/süreç bazında hedefler var mı? Yazılı ve onaylı mı?"
     },
     {
      "code": "6.2.2",
      "req": "Hedefler SMART kriterlerine uygundur (Spesifik, Ölçülebilir, Ulaşılabilir, İlgili, Zamana Bağlı).",
      "ref": "ISO 56002:2019 Md. 6.2",
      "q": "Hedefler SMART kriterleri ile değerlendirildiğinde her kriter karşılanıyor mu? Ölçü birimi ve hedef değer net mi?"
     },
     {
      "code": "6.2.3",
      "req": "Hedeflere ulaşmak için ne yapılacağı, hangi kaynakların gerekli olduğu, kimin sorumlu olduğu ve ne zaman tamamlanacağı planlanmıştır.",
      "ref": "ISO 56002:2019 Md. 6.2",
      "q": "Hedef başına aksiyon planı, kaynak ihtiyacı, sorumlu ve takvim belirlenmiş mi?"
     },
     {
      "code": "6.2.4",
      "req": "İnovasyon portföyü RACI çerçevesinde yönetilmektedir.",
      "ref": "ISO 56002:2019 Md. 6.2 / 8.2",
      "q": "Portföydeki her girişim için sorumlu (R), hesap veren (A), danışılan (C), bilgilendirilen (I) rolleri tanımlı mı?"
     },
     {
      "code": "6.2.5",
      "req": "Hedefler düzenli olarak gözden geçirilmekte ve gerektiğinde güncellenmektedir.",
      "ref": "ISO 56002:2019 Md. 6.2 / 9.3",
      "q": "Hedef gözden geçirme sıklığı tanımlı mı? Değişiklikler kayıt altında mı?"
     }
    ]
   },
   {
    "title": "6.3 Organizasyonel yapılar",
    "items": [
     {
      "code": "6.3.1",
      "req": "İYS'yi desteklemek için organizasyonel yapılar belirlenmiştir.",
      "ref": "ISO 56002:2019 Md. 6.3",
      "q": "İnovasyon komitesi, inovasyon birimi, çekirdek ekipler, vb. yapılar tanımlı mı?"
     },
     {
      "code": "6.3.2",
      "req": "Yapılar inovasyon türlerine ve kuruluşun ihtiyaçlarına göre uyarlanmıştır.",
      "ref": "ISO 56002:2019 Md. 6.3",
      "q": "Yıkıcı/radikal inovasyon için ayrı yapılar (kuluçka, fikir laboratuvarı, vb.) öngörülmüş mü?"
     }
    ]
   },
   {
    "title": "6.4 İnovasyon portföyleri",
    "items": [
     {
      "code": "6.4.1",
      "req": "Bir veya daha fazla inovasyon portföyü oluşturulmuştur.",
      "ref": "ISO 56002:2019 Md. 6.4",
      "q": "Aktif inovasyon projelerinin listelendiği bir portföy mevcut mu? Portföy yapısı (horizonlar, kategoriler) tanımlı mı?"
     },
     {
      "code": "6.4.2",
      "req": "Portföyde girişimlerin önceliklendirme, kaynak tahsis ve sonlandırma kriterleri tanımlıdır.",
      "ref": "ISO 56002:2019 Md. 6.4",
      "q": "Portföye giriş/çıkış kriterleri yazılı mı? Karar otoritesi belli mi?"
     },
     {
      "code": "6.4.3",
      "req": "Portföy düzenli aralıklarla gözden geçirilmektedir.",
      "ref": "ISO 56002:2019 Md. 6.4",
      "q": "Portföy gözden geçirme toplantıları takvime bağlanmış mı? Tutanaklar tutuluyor mu?"
     }
    ]
   }
  ]
 },
 {
  "id": "7",
  "sheet": "Madde 7 - Destek",
  "title": "Madde 7 - Destek",
  "sections": [
   {
    "title": "7.1 Kaynaklar",
    "items": [
     {
      "code": "7.1.1",
      "req": "İYS için gerekli kaynaklar belirlenmiş ve sağlanmıştır (Genel).",
      "ref": "ISO 56002:2019 Md. 7.1.1",
      "q": "İYS'nin işletilmesi için gerekli kaynaklar (insan, finans, zaman, fiziksel altyapı) belirlenmiş mi?"
     },
     {
      "code": "7.1.2",
      "req": "İnsan kaynakları belirlenmiş ve sağlanmıştır.",
      "ref": "ISO 56002:2019 Md. 7.1.2",
      "q": "İYS için tam/yarı zamanlı görevlendirilen kişiler var mı? Görev tanımları yazılı mı?"
     },
     {
      "code": "7.1.3",
      "req": "Zaman kaynağı (çalışanlara inovasyon için ayrılan zaman) tanımlanmıştır.",
      "ref": "ISO 56002:2019 Md. 7.1.3",
      "q": "Çalışanlara fikir üretmek/proje yürütmek için ayrılmış zaman politikası var mı?"
     },
     {
      "code": "7.1.4",
      "req": "Bilgi (knowledge) yönetimi ele alınmıştır.",
      "ref": "ISO 56002:2019 Md. 7.1.6",
      "q": "Kuruluş içi bilgi paylaşım, ders çıkarma ve bilgi havuzu mekanizmaları mevcut mu?"
     },
     {
      "code": "7.1.5",
      "req": "Finansal kaynaklar belirlenmiş ve tahsis edilmiştir.",
      "ref": "ISO 56002:2019 Md. 7.1.4",
      "q": "İnovasyon bütçesi yıllık olarak tahsis ediliyor mu? Yatırım ve operasyonel ayrımı yapılmış mı?"
     },
     {
      "code": "7.1.6",
      "req": "Altyapı (fiziksel, dijital) kaynakları sağlanmıştır.",
      "ref": "ISO 56002:2019 Md. 7.1.5",
      "q": "İnovasyon merkezi, dijital platformlar, prototipleme imkanları gibi altyapılar mevcut mu?"
     },
     {
      "code": "7.1.7",
      "req": "Fikri mülkiyet (IP) yönetimi ele alınmıştır.",
      "ref": "ISO 56002:2019 Md. 7.1.7 / ISO 56005",
      "q": "Fikri mülkiyet politikası ve süreci var mı? Patent/marka/lisans yönetimi sistematik mi?"
     },
     {
      "code": "7.1.8",
      "req": "Stratejik istihbarat (strategic intelligence) yönetimi ele alınmıştır.",
      "ref": "ISO 56002:2019 Md. 7.1.7 / ISO 56006",
      "q": "Pazar, teknoloji ve rakip istihbaratı toplama/analiz mekanizmaları mevcut mu?"
     },
     {
      "code": "7.1.9",
      "req": "İnovasyon araç ve metodları (Design Thinking, Lean, Stage-Gate vb.) tanımlanmış ve kullanılmaktadır.",
      "ref": "ISO 56002:2019 Md. 7.1.8",
      "q": "Kuruluşun kullandığı standart inovasyon araç/metod seti tanımlı mı? Eğitim verilmiş mi?"
     }
    ]
   },
   {
    "title": "7.2 Yetkinlik",
    "items": [
     {
      "code": "7.2.1",
      "req": "İYS performansını etkileyen kişilerin yetkinlikleri belirlenmiştir.",
      "ref": "ISO 56002:2019 Md. 7.2",
      "q": "İnovasyon yetkinlik matrisi var mı? Hangi rolün hangi yetkinliklere sahip olması gerektiği yazılı mı?"
     },
     {
      "code": "7.2.2",
      "req": "Eğitim, deneyim ve geliştirme yoluyla yetkinlik sağlanmaktadır.",
      "ref": "ISO 56002:2019 Md. 7.2",
      "q": "Eğitim takvimleri ve planları mevcut mu? Mentorluk, koçluk uygulanıyor mu?"
     },
     {
      "code": "7.2.3",
      "req": "Yetkinlik kanıtları dokümante edilmektedir.",
      "ref": "ISO 56002:2019 Md. 7.2 / 7.5",
      "q": "Eğitim kayıtları, sertifikalar, performans değerlendirmeleri saklanıyor mu?"
     }
    ]
   },
   {
    "title": "7.3 Farkındalık",
    "items": [
     {
      "code": "7.3.1",
      "req": "Çalışanların inovasyon politikası, hedefleri ve katkı sağlama yolları konusunda farkındalığı sağlanmaktadır.",
      "ref": "ISO 56002:2019 Md. 7.3",
      "q": "Farkındalık eğitimleri yapıldı mı? Çalışanlar inovasyon politikasını biliyor mu? Anket sonuçları var mı?"
     },
     {
      "code": "7.3.2",
      "req": "İnovasyonu teşvik eden ödüllendirme ve takdir mekanizmaları vardır.",
      "ref": "ISO 56002:2019 Md. 7.3",
      "q": "İnovasyon ödülleri, takdir programları, kariyer yolları gibi mekanizmalar tasarlanmış mı?"
     }
    ]
   },
   {
    "title": "7.4 İletişim",
    "items": [
     {
      "code": "7.4.1",
      "req": "İYS ile ilgili iç ve dış iletişim belirlenmiştir (ne, ne zaman, kiminle, nasıl, kim).",
      "ref": "ISO 56002:2019 Md. 7.4",
      "q": "İletişim planı/matrisi var mı? Her paydaş için iletişim sıklığı ve kanalı belirlenmiş mi?"
     },
     {
      "code": "7.4.2",
      "req": "İç iletişim kanalları aktif olarak işletilmektedir.",
      "ref": "ISO 56002:2019 Md. 7.4",
      "q": "İntranet, bülten, toplantı, fikir platformu gibi kanallar aktif mi? Kullanım metriği var mı?"
     }
    ]
   },
   {
    "title": "7.5 Dokümante edilmiş bilgi",
    "items": [
     {
      "code": "7.5.1",
      "req": "İYS için standardın gerektirdiği dokümante edilmiş bilgi mevcuttur.",
      "ref": "ISO 56002:2019 Md. 7.5",
      "q": "İYS el kitabı, politika, prosedür, talimat ve form seti tam mı?"
     },
     {
      "code": "7.5.2",
      "req": "Dokümante edilmiş bilgi oluşturma ve güncelleme süreci tanımlıdır.",
      "ref": "ISO 56002:2019 Md. 7.5",
      "q": "Doküman hazırlama, gözden geçirme, onaylama, dağıtım süreci yazılı mı?"
     },
     {
      "code": "7.5.3",
      "req": "Dokümante edilmiş bilgi kontrolü uygulanmaktadır (erişim, sürüm, koruma).",
      "ref": "ISO 56002:2019 Md. 7.5",
      "q": "Doküman versiyon kontrolü, erişim yetkileri, koruma ve saklama süreleri tanımlı mı?"
     }
    ]
   }
  ]
 },
 {
  "id": "8",
  "sheet": "Madde 8 - Operasyon",
  "title": "Madde 8 - Operasyon",
  "sections": [
   {
    "title": "8.1 Operasyonel planlama ve kontrol",
    "items": [
     {
      "code": "8.1.1",
      "req": "İnovasyon girişimleri ve süreçleri için kriterler oluşturulmuştur.",
      "ref": "ISO 56002:2019 Md. 8.1",
      "q": "İnovasyon girişimlerinin başlatma, izleme, sonlandırma kriterleri yazılı mı?"
     },
     {
      "code": "8.1.2",
      "req": "Kriterlere uygun olarak inovasyon girişimleri ve süreçleri kontrol altında tutulmaktadır.",
      "ref": "ISO 56002:2019 Md. 8.1",
      "q": "Girişimlerin standart süreçlere uygunluğu izleniyor mu?"
     },
     {
      "code": "8.1.3",
      "req": "Planlanan değişiklikler ve istenmeyen sonuçlar yönetilmektedir.",
      "ref": "ISO 56002:2019 Md. 8.1",
      "q": "Değişiklik yönetimi süreci var mı? İstenmeyen sonuçların değerlendirilme mekanizması mevcut mu?"
     },
     {
      "code": "8.1.4",
      "req": "Dış kaynaklı ve işbirlikli inovasyon girişimleri kontrol edilmektedir.",
      "ref": "ISO 56002:2019 Md. 8.1 / ISO 56003",
      "q": "Dış işbirliği yönetimi süreci (ortak seçimi, anlaşma, etkileşim) tanımlı mı?"
     }
    ]
   },
   {
    "title": "8.2 İnovasyon girişimleri",
    "items": [
     {
      "code": "8.2.1",
      "req": "Her inovasyon girişimi için niyet, kapsam ve hedefler tanımlanmaktadır.",
      "ref": "ISO 56002:2019 Md. 8.2",
      "q": "Her proje/girişim için proje şartnamesi (charter) hazırlanıyor mu?"
     },
     {
      "code": "8.2.2",
      "req": "Girişimler için ekipler, kaynaklar, takvim ve karar noktaları belirlenmiştir.",
      "ref": "ISO 56002:2019 Md. 8.2",
      "q": "Standart proje yönetimi şablonları var mı? Karar kapıları (gates) tanımlı mı?"
     },
     {
      "code": "8.2.3",
      "req": "Başarısızlıklar öğrenme fırsatları olarak ele alınmaktadır.",
      "ref": "ISO 56002:2019 Md. 8.2",
      "q": "Durdurulan/başarısız projelerden ders çıkarma süreci var mı? Ders öğrenildi (lessons learned) raporları tutuluyor mu?"
     },
     {
      "code": "8.2.4",
      "req": "Farklı uygulama yaklaşımları (dahili, kitle kaynak, işbirlikli, dış kaynaklı, satın alma) değerlendirilmektedir.",
      "ref": "ISO 56002:2019 Md. 8.2.2",
      "q": "Hangi girişimde hangi yaklaşımın kullanılacağı kararı sistematik mi?"
     }
    ]
   },
   {
    "title": "8.3.2 Fırsatları tanımlama (Identify opportunities)",
    "items": [
     {
      "code": "8.3.2.1",
      "req": "İçgörü edinme (insight) ve fırsat belirleme süreci tanımlıdır.",
      "ref": "ISO 56002:2019 Md. 8.3.2",
      "q": "Pazar, müşteri, teknoloji, trend araştırması süreçleri yazılı mı? Hangi yöntemler kullanılıyor (etnografi, müşteri yolculuğu, vb.)?"
     },
     {
      "code": "8.3.2.2",
      "req": "Fırsatlar toplanır, kaydedilir ve değerlendirilir.",
      "ref": "ISO 56002:2019 Md. 8.3.2",
      "q": "Fırsat havuzu/portföyü var mı? Fırsat değerlendirme kriterleri tanımlı mı?"
     }
    ]
   },
   {
    "title": "8.3.3 Kavramları oluşturma (Create concepts)",
    "items": [
     {
      "code": "8.3.3.1",
      "req": "Fikir üretme süreçleri tanımlanmış ve uygulanmaktadır.",
      "ref": "ISO 56002:2019 Md. 8.3.3",
      "q": "Beyin fırtınası, çalıştay, hackathon, fikir platformu gibi mekanizmalar düzenli işliyor mu?"
     },
     {
      "code": "8.3.3.2",
      "req": "Değer önermesi (value proposition) tanımlama süreci mevcuttur.",
      "ref": "ISO 56002:2019 Md. 8.3.3",
      "q": "Her konsept için değer önermesi kanvası, müşteri segmenti analizi yapılıyor mu?"
     },
     {
      "code": "8.3.3.3",
      "req": "Konseptlerin değerlendirme/seçim kriterleri tanımlıdır.",
      "ref": "ISO 56002:2019 Md. 8.3.3",
      "q": "Konsept seçim/eleme matrisi var mı? Karar otoritesi belli mi?"
     }
    ]
   },
   {
    "title": "8.3.4 Kavramları doğrulama (Validate concepts)",
    "items": [
     {
      "code": "8.3.4.1",
      "req": "Hipotez tabanlı doğrulama (if...then formatında) yapılmaktadır.",
      "ref": "ISO 56002:2019 Md. 8.3.4",
      "q": "Her konsept için temel hipotezler 'eğer...öyleyse' formatında yazılıp test ediliyor mu?"
     },
     {
      "code": "8.3.4.2",
      "req": "Deney, test ve prototipleme süreçleri uygulanmaktadır.",
      "ref": "ISO 56002:2019 Md. 8.3.4",
      "q": "MVP, A/B test, prototip, pilot uygulama gibi yöntemler kullanılıyor mu? Sonuçlar belgeleniyor mu?"
     },
     {
      "code": "8.3.4.3",
      "req": "Belirsizlik azaltma yaklaşımı sistematiktir.",
      "ref": "ISO 56002:2019 Md. 8.3.4",
      "q": "Hangi belirsizliğin ne zaman azaltılacağı planlı mı? Öğrenme döngüleri kısa mı?"
     }
    ]
   },
   {
    "title": "8.3.5 Çözümleri geliştirme (Develop solutions)",
    "items": [
     {
      "code": "8.3.5.1",
      "req": "Doğrulanmış konseptler tam ölçekli çözümlere geliştirilmektedir.",
      "ref": "ISO 56002:2019 Md. 8.3.5",
      "q": "Geliştirme aşamasının süreci (ürün geliştirme, hizmet tasarımı) tanımlı mı?"
     },
     {
      "code": "8.3.5.2",
      "req": "Yayılım (deployment) için hazırlık yapılmaktadır.",
      "ref": "ISO 56002:2019 Md. 8.3.5",
      "q": "Pazara çıkış stratejisi, üretim hazırlığı, iş modeli son hali tanımlı mı?"
     }
    ]
   },
   {
    "title": "8.3.6 Çözümleri konuşlandırma (Deploy solutions)",
    "items": [
     {
      "code": "8.3.6.1",
      "req": "Çözümler hedef paydaşlara sunulmaktadır.",
      "ref": "ISO 56002:2019 Md. 8.3.6",
      "q": "Lansman planı, dağıtım kanalları, iletişim planı hazırlanıyor mu?"
     },
     {
      "code": "8.3.6.2",
      "req": "Konuşlandırma sonrası izleme ve değer gerçekleştirme yapılmaktadır.",
      "ref": "ISO 56002:2019 Md. 8.3.6",
      "q": "Lansman sonrası KPI takibi var mı? Değer gerçekleşmesi (financial + non-financial) ölçülüyor mu?"
     },
     {
      "code": "8.3.6.3",
      "req": "Konuşlandırma sonrası iyileştirmeler yapılmaktadır.",
      "ref": "ISO 56002:2019 Md. 8.3.6",
      "q": "Müşteri geri bildirimleri toplanıyor mu? Sürekli iyileştirme döngüsü işliyor mu?"
     }
    ]
   }
  ]
 },
 {
  "id": "9",
  "sheet": "Madde 9 - Performans Değerl.",
  "title": "Madde 9 - Performans Değerl.",
  "sections": [
   {
    "title": "9.1 İzleme, ölçüm, analiz ve değerlendirme",
    "items": [
     {
      "code": "9.1.1",
      "req": "Neyin izleneceği, ölçüleceği, nasıl ve ne zaman yapılacağı belirlenmiştir.",
      "ref": "ISO 56002:2019 Md. 9.1.1.1",
      "q": "Performans ölçüm planı var mı? Ölçüm aralıkları ve yöntemleri tanımlı mı?"
     },
     {
      "code": "9.1.2",
      "req": "İnovasyon performans göstergeleri (KPI) tanımlanmış ve izlenmektedir (girdiler, çıktılar, sonuçlar).",
      "ref": "ISO 56002:2019 Md. 9.1.1.2 / ISO 56008",
      "q": "İnovasyon KPI seti (örn. yeni ürün gelir oranı, ar-ge yoğunluğu, time-to-market, çalışan başına fikir sayısı) tanımlı ve izleniyor mu?"
     },
     {
      "code": "9.1.3",
      "req": "İYS'nin etkinliği analiz ve değerlendirilmektedir.",
      "ref": "ISO 56002:2019 Md. 9.1.2",
      "q": "KPI sonuçlarına dayalı analiz raporları üretiliyor mu? Trend takibi yapılıyor mu?"
     },
     {
      "code": "9.1.4",
      "req": "Sonuçlar dokümante edilmekte ve ilgili paydaşlarla paylaşılmaktadır.",
      "ref": "ISO 56002:2019 Md. 9.1",
      "q": "Düzenli performans raporları yayınlanıyor mu? Dashboard mevcut mu?"
     }
    ]
   },
   {
    "title": "9.2 İç denetim",
    "items": [
     {
      "code": "9.2.1",
      "req": "Planlı aralıklarla iç denetim gerçekleştirilmektedir.",
      "ref": "ISO 56002:2019 Md. 9.2",
      "q": "İç denetim programı var mı? Yıllık plan onaylı mı?"
     },
     {
      "code": "9.2.2",
      "req": "Denetim programı (sıklık, yöntem, sorumluluklar) tanımlıdır.",
      "ref": "ISO 56002:2019 Md. 9.2",
      "q": "İç denetim prosedürü mevcut mu? Denetim formları standart mı?"
     },
     {
      "code": "9.2.3",
      "req": "Denetçilerin tarafsızlığı ve yetkinliği sağlanmaktadır.",
      "ref": "ISO 56002:2019 Md. 9.2",
      "q": "İç denetçi eğitimleri yapıldı mı? Denetçi kendi çalıştığı alanı denetlemiyor mu?"
     },
     {
      "code": "9.2.4",
      "req": "Denetim sonuçları üst yönetime raporlanmakta ve düzeltici faaliyet başlatılmaktadır.",
      "ref": "ISO 56002:2019 Md. 9.2",
      "q": "Denetim bulguları yönetim gözden geçirme toplantısına giriyor mu? Aksiyon takibi yapılıyor mu?"
     }
    ]
   },
   {
    "title": "9.3 Yönetim gözden geçirmesi",
    "items": [
     {
      "code": "9.3.1",
      "req": "Üst yönetim İYS'yi planlı aralıklarla gözden geçirmektedir.",
      "ref": "ISO 56002:2019 Md. 9.3",
      "q": "Yönetim Gözden Geçirme (YGG) toplantı takvimi var mı? En az yılda bir yapılıyor mu?"
     },
     {
      "code": "9.3.2",
      "req": "YGG girdileri (önceki YGG, performans, denetim sonuçları, paydaş geri bildirimi, vb.) ele alınmaktadır.",
      "ref": "ISO 56002:2019 Md. 9.3.2",
      "q": "YGG gündem şablonu standart girdileri içeriyor mu?"
     },
     {
      "code": "9.3.3",
      "req": "YGG çıktıları (kararlar, iyileştirme fırsatları, kaynak ihtiyaçları) dokümante edilmektedir.",
      "ref": "ISO 56002:2019 Md. 9.3.3",
      "q": "YGG tutanakları kararları ve sorumluları içeriyor mu? Aksiyon takibi yapılıyor mu?"
     }
    ]
   }
  ]
 },
 {
  "id": "10",
  "sheet": "Madde 10 - İyileştirme",
  "title": "Madde 10 - İyileştirme",
  "sections": [
   {
    "title": "10.1 Sürekli iyileştirme",
    "items": [
     {
      "code": "10.1.1",
      "req": "İYS'nin uygunluğu, yeterliliği ve etkinliği sürekli iyileştirilmektedir.",
      "ref": "ISO 56002:2019 Md. 10.1",
      "q": "Sürekli iyileştirme döngüsü (PUKÖ/PDCA) sistematik işletiliyor mu?"
     },
     {
      "code": "10.1.2",
      "req": "İyileştirme fırsatları belirlenmekte ve önceliklendirilmektedir.",
      "ref": "ISO 56002:2019 Md. 10.1",
      "q": "İyileştirme fırsat havuzu var mı? Kaynak: denetim, KPI, çalışan/müşteri geri bildirimi mi?"
     }
    ]
   },
   {
    "title": "10.2 Sapmalar, uygunsuzluklar ve düzeltici faaliyetler",
    "items": [
     {
      "code": "10.2.1",
      "req": "Uygunsuzluk meydana geldiğinde tepki verilmekte ve sonuçları kontrol altına alınmaktadır.",
      "ref": "ISO 56002:2019 Md. 10.2",
      "q": "Uygunsuzluk yönetimi prosedürü var mı? Kayıt formu standart mı?"
     },
     {
      "code": "10.2.2",
      "req": "Uygunsuzlukların kök nedenleri analiz edilmektedir.",
      "ref": "ISO 56002:2019 Md. 10.2",
      "q": "Kök neden analizi yöntemleri (5 Neden, Balık Kılçığı, vb.) kullanılıyor mu?"
     },
     {
      "code": "10.2.3",
      "req": "Düzeltici faaliyetlerin etkinliği gözden geçirilmektedir.",
      "ref": "ISO 56002:2019 Md. 10.2",
      "q": "DÖF kapanış kontrolleri yapılıyor mu? Tekrarlanma izlenmekte mi?"
     },
     {
      "code": "10.2.4",
      "req": "Düzeltici faaliyet kayıtları muhafaza edilmektedir.",
      "ref": "ISO 56002:2019 Md. 10.2 / 7.5",
      "q": "DÖF kayıtları arşivleniyor mu? İzlenebilirlik var mı?"
     }
    ]
   }
  ]
 }
];
