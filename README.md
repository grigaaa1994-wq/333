# Поддержка — Mental Health App

## Структура проекта

```
app-project/
├── index.html      — главная страница
├── style.css       — все стили
├── app.js          — весь JavaScript
├── manifest.json   — PWA манифест
├── sw.js           — service worker (офлайн)
├── icons/          — иконки приложения (добавить вручную)
│   ├── icon-192.png
│   └── icon-512.png
└── README.md
```

## Как открыть локально

Просто открой `index.html` в браузере.

## Как установить как PWA (Android)

1. Загрузи папку на любой веб-хостинг (GitHub Pages, Netlify, Vercel)
2. Открой сайт в Chrome на Android
3. Нажми «Добавить на главный экран»

## Как задеплоить на Netlify (бесплатно, 2 минуты)

1. Зайди на [netlify.com](https://netlify.com)
2. Перетащи папку `app-project` прямо на сайт
3. Получи URL — приложение онлайн

## Как собрать под Android/iOS через Capacitor

```bash
npm init @capacitor/app
cp -r app-project/* .
npx cap add android
npx cap add ios
npx cap copy
npx cap open android   # Android Studio
npx cap open ios       # Xcode (только macOS)
```

## Иконки

Нужно добавить два файла в папку `icons/`:
- `icon-192.png` — 192×192 px
- `icon-512.png` — 512×512 px

Можно сгенерировать на [realfavicongenerator.net](https://realfavicongenerator.net)

## Данные

Все данные хранятся в `localStorage` устройства.
Ничего не отправляется на сервер.

## Disclaimer

Приложение предназначено для поддержки и самопомощи.
Не является медицинским инструментом.
