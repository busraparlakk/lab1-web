# CSS Kararları (LAB-3)

Bu dosya, LAB-3 kapsamında kişisel portföy sayfası için alınan temel CSS kararlarını özetler.

## 1. Design Tokens (CSS Variables)
`:root` içinde renk, spacing, radius, tipografi, gölge ve geçiş değişkenleri tanımlandı.

### Neden?
- Tekrarlanan değerleri merkezi yönetmek
- Tasarım tutarlılığı sağlamak
- Sonradan tema/renk değişimini kolaylaştırmak

Örnek:
- `--color-bg`
- `--color-text`
- `--space-md`
- `--radius-md`
- `--text-2xl`

---

## 2. Fluid Typography (clamp)
Başlık ve gövde metinlerinde `clamp()` kullanıldı.

### Neden?
- Farklı ekran boyutlarında daha akıcı yazı boyutu
- Ekstra çok sayıda media query ihtiyacını azaltmak

Kullanılan örnekler:
- `--text-base`
- `--text-xl`
- `--text-2xl`
- `--text-3xl`

---

## 3. Flexbox Kullanımı
### Header / Navigation
`header` alanı `display: flex` ile düzenlendi.
`nav ul` için `flex-wrap` kullanıldı.

### Neden?
- Menü öğelerinin farklı ekranlarda taşmadan hizalanması
- Başlık + menü yerleşimini daha esnek yapmak

### Skill Tags
Kullanılan teknolojiler listesi `.skill-tags` sınıfı ile flex-wrap toolbar yapısına dönüştürüldü.

### Neden?
- Etiket görünümü sağlamak
- Küçük ekranlarda satır kırılımını doğal yapmak

---

## 4. Grid Kullanımı (Project Cards)
`.project-grid` için CSS Grid kullanıldı.

### Neden?
- Proje kartlarını responsive şekilde sütunlara ayırmak
- Mobilde tek sütun, tablette iki sütun düzenine kolay geçiş yapmak

Varsayılan:
- Mobil: `1` sütun

Tablet breakpoint:
- `min-width: 640px` sonrası `2` sütun

---

## 5. Responsive Yaklaşım
Mobile-first yaklaşım benimsendi.

### Breakpointler
- **Mobil (default):** Tek sütun düzen
- **Tablet (`min-width: 640px`):** Proje kartları 2 sütun
- **Masaüstü (`min-width: 992px`):** İçerik genişliği artırıldı, section padding büyütüldü

### Neden?
- Küçük ekranlardan başlayarak ilerlemek daha güvenli ve sürdürülebilir
- Media query karmaşıklığını azaltmak

---

## 6. Erişilebilirlik (A11y) CSS Kararları
- Skip link eklendi (`.skip-link`)
- Focus görünürlüğü korundu (`outline`)
- Form alanlarında yeterli boşluk bırakıldı

### Neden?
- Klavye ile erişilebilirlik
- Kullanıcının odak konumunu net görebilmesi
- Form kullanımını kolaylaştırmak

---

## 7. Görsel Stil Kararları
- Kart yapısı için açık arka plan + hafif border + shadow kullanıldı
- Köşeler için radius değerleri standardize edildi
- Renklerde yüksek kontrast korunmaya çalışıldı

### Neden?
- Okunabilirlik
- Tutarlı görünüm
- Sade ama modern bir arayüz

---

## Sonuç
Bu CSS yapısı; semantik HTML, erişilebilirlik ve responsive tasarım hedeflerini destekleyecek şekilde modüler ve geliştirilebilir bir temel sağlar.