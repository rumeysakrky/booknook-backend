# BookNook Backend (Node.js)

Express.js + MongoDB ile yazılmış BookNook API.

## Kurulum

```bash
npm install
```

## Çalıştırma (Lokal)

1. `.env.example` dosyasını `.env` olarak kopyalayın
2. MongoDB Atlas'tan connection string alıp `.env`'e yapıştırın
3. Çalıştırın:

```bash
npm start
```

## API Endpoints

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| GET | /api/books | Tüm kitapları getir |
| POST | /api/books | Yeni kitap ekle |
| PUT | /api/books/:id | Kitap güncelle |
| DELETE | /api/books/:id | Kitap sil |

## Deploy (Render.com)

1. GitHub'a push edin
2. Render.com'da yeni Web Service oluşturun
3. GitHub repo'yu bağlayın
4. Environment Variables'a `MONGODB_URI` ekleyin
5. Build Command: `npm install`
6. Start Command: `npm start`
