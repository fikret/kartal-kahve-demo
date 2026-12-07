# Kartal Kahve – Site Planı (implement için spec)

## Amaç
Kartal sahilindeki mahalle kafesi "Kartal Kahve" için tanıtım sitesi. Ziyaretçi menüyü ve iletişim bilgisini 10 saniyede bulmalı.

## Teknik kararlar
- Astro (statik çıktı, adapter yok) + Tailwind CSS v4
- Cloudflare Workers statik dosyalar: `wrangler.jsonc` → `assets.directory = ./dist`
- Alan adı: wpfat.net (Cloudflare Custom Domain)

## Sayfalar
1. **Ana Sayfa (/)**: başlık, kısa tanıtım, "Menüyü Gör" ve "Bize Ulaş" butonları, 3 özellik kartı (Taze Kavrum, Ev Yapımı Tatlılar, Sahile 2 Dakika)
2. **Menü (/menu)**: Sıcak Kahveler, Soğuk İçecekler, Tatlılar; ürün adı + fiyat (₺)
3. **İletişim (/iletisim)**: adres, çalışma saatleri, telefon, Instagram
4. **404**: dostça hata sayfası

## Tasarım
- Renkler: kahve #4a2c1d, krema #f6efe6, tarçın #c46a2f
- Başlıklar serif, metin sans-serif; mobil uyumlu

## Kabul kriterleri
- [ ] `npm run build` hatasız biter ve 4 sayfa üretir
- [ ] Üst menüden tüm sayfalara gidilebilir
- [ ] Telefonda (375px) yatay kaydırma yok
- [ ] Testler minimum: sadece build kontrolü
