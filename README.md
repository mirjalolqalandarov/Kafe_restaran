# Kafe Restoran

Kafe-restoran uchun bir sahifali sayt: menyu, savat, onlayn buyurtma va stol band qilish.

## Imkoniyatlar

- Kategoriyalar bo'yicha menyu va taom qidirish
- Savat: soni o'zgartiriladi, brauzerda saqlanib qoladi
- Buyurtma turi: yetkazib berish, olib ketish yoki zalda; yetkazish narxi avtomatik hisoblanadi
- Stol band qilish formasi: sana, vaqt, mehmonlar soni
- Buyurtma va bron matni Telegram orqali yuboriladi yoki nusxalanadi (server kerak emas)
- Telefon va kompyuter uchun moslashgan, yorug' va qorong'i rejim

## Ma'lumotlarni o'zgartirish

Hamma ma'lumot **`js/data.js`** faylida:

- `nomi`, `telefon`, `telegram`, `instagram`, `manzil`, `ishVaqti`: kafe ma'lumotlari
- `yetkazish`: yetkazib berish narxi va qaysi summadan bepul
- `taomlar`: menyu. Har bir taom uchun nomi, tavsifi, vazni va narxi (so'mda, masalan `45000`)

Hozirgi manzil, telefon, Telegram va narxlar **namuna**. Ularni o'zingiznikiga almashtiring.

Taomga rasm qo'shish: rasmni `img/` papkasiga qo'ying va taomga `rasm: "img/osh.jpg"` deb yozing.

## Internetga chiqarish (GitHub Pages)

1. Repository'da **Settings → Pages** ga kiring.
2. **Source**: *Deploy from a branch*, **Branch**: `main`, papka: `/ (root)`. **Save** ni bosing.
3. 1–2 daqiqadan keyin sayt `https://<username>.github.io/kafe_restaran/` manzilida ochiladi.

## Fayllar

```
index.html      sahifa
css/style.css   dizayn
js/data.js      kafe ma'lumotlari va menyu
js/app.js       menyu, savat va formalar
```
