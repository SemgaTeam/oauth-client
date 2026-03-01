# OAuth2 SSO Client (Next.js + TypeScript)

Конфиденциальный OAuth2 клиент на Next.js (App Router) для интеграции с SSO.

## Что реализовано

- `Authorization Code` flow через серверные API-роуты.
- `client_secret` хранится только на сервере (в env).
- Компонент фронтенда с кнопкой `Войти через SSO`.
- Обратный callback, обмен `code -> token`, серверная сессия в `HttpOnly` cookie.
- Эндпоинты:
  - `GET /api/auth/login` - редирект на SSO authorize.
  - `GET /api/auth/callback` - callback и создание сессии.
  - `GET /api/auth/me` - проверка текущей сессии.
  - `POST /api/auth/logout` - удаление сессии.

## Быстрый старт

1. Заполните `.env.local` на основе `.env.example`.
2. Установите зависимости:
   - `npm install`
3. Запустите проект:
   - `npm run dev`

## Переменные окружения

См. `.env.example`:

- `APP_URL`
- `OAUTH_CLIENT_ID`
- `OAUTH_CLIENT_SECRET`
- `OAUTH_AUTHORIZE_URL`
- `OAUTH_TOKEN_URL`
- `OAUTH_REDIRECT_URI`
- `OAUTH_SCOPE`
- `OAUTH_USERINFO_URL` (опционально)