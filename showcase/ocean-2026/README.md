# ИМО в «Океане»

- [Сайт](https://imo-expedition.vercel.app)
- [Слайд с QR](https://imo-expedition.vercel.app/slide)

Статический сайт для ярмарки ДВФУ 4 декабря 2026 года. Включает четыре истории о проектах ИМО, три идеи и проекта СНО в подготовке и интерактив из трёх вопросов о том, с чего начать знакомство.

## Локальный запуск и публикация

1. `node prepare-assets.mjs` восстанавливает фотографию, шрифт и PNG QR из `assets.base64.json`.
2. `npx serve .` запускает статический сервер.
3. `node --check app.js` проверяет синтаксис.

На Vercel в режиме Other используйте Build Command `node prepare-assets.mjs` и Output Directory `.`. Для привязанной Git-ветки Root Directory — `showcase/ocean-2026`.

Шрифты: Georgia и Manrope. Фото: [Артём Светлов, мыс Тобизина](https://commons.wikimedia.org/wiki/File:Tobizin_cape_2022_silberra50.jpg), CC0. Для сайта фотография уменьшена, при показе может быть обрезана. QR ведёт на постоянный адрес сайта.
