## Запуск

### 1. Створити `.env`

```bash
cp .env.example .env
```

Потрібно заповнити такі змінні:

- `JWT_ACCESS_SECRET`
- `JWT_REFRESH_SECRET`
- `ADMIN_PASSWORD`
- `DB_USER`
- `DB_PASSWORD`
- `SHEET_URL`

### 2. Запустити контейнери

```bash
docker compose up -d
```

Після запуску будуть доступні:

- веб-інтерфейс: `http://localhost`
- API: `http://localhost:<PORT>/api`
