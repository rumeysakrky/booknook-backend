const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// JSON dosyası ile basit veritabanı
const DB_FILE = path.join(__dirname, 'data', 'books.json');

// Data klasörünü oluştur
if (!fs.existsSync(path.join(__dirname, 'data'))) {
    fs.mkdirSync(path.join(__dirname, 'data'));
}

// Kitapları oku
const getBooks = () => {
    try {
        if (!fs.existsSync(DB_FILE)) {
            fs.writeFileSync(DB_FILE, '[]');
            return [];
        }
        const data = fs.readFileSync(DB_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

// Kitapları kaydet
const saveBooks = (books) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(books, null, 2));
};

// ID oluştur
const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// ============= API ROUTES =============

// GET - Tüm kitapları getir
app.get('/api/books', (req, res) => {
    try {
        const books = getBooks();
        res.json(books);
    } catch (error) {
        res.status(500).json({ error: 'Kitaplar getirilemedi' });
    }
});

// POST - Yeni kitap ekle
app.post('/api/books', (req, res) => {
    try {
        const books = getBooks();

        const newBook = {
            id: generateId(),
            title: req.body.title,
            author: req.body.author,
            status: req.body.status || 'Okuyacağım',
            review: req.body.review || '',
            quote: req.body.quote || '',
            isLiked: req.body.isLiked || false,
            createdDate: new Date().toISOString()
        };

        books.push(newBook);
        saveBooks(books);

        res.status(201).json(newBook);
    } catch (error) {
        res.status(400).json({ error: 'Kitap eklenemedi' });
    }
});

// PUT - Kitap güncelle
app.put('/api/books/:id', (req, res) => {
    try {
        const books = getBooks();
        const index = books.findIndex(b => b.id == req.params.id);

        if (index === -1) {
            return res.status(404).json({ error: 'Kitap bulunamadı' });
        }

        books[index] = {
            ...books[index],
            status: req.body.status,
            review: req.body.review,
            quote: req.body.quote,
            isLiked: req.body.isLiked
        };

        saveBooks(books);
        res.json(books[index]);
    } catch (error) {
        res.status(400).json({ error: 'Kitap güncellenemedi' });
    }
});

// DELETE - Kitap sil
app.delete('/api/books/:id', (req, res) => {
    try {
        let books = getBooks();
        const index = books.findIndex(b => b.id == req.params.id);

        if (index === -1) {
            return res.status(404).json({ error: 'Kitap bulunamadı' });
        }

        books.splice(index, 1);
        saveBooks(books);

        res.json({ message: 'Kitap silindi' });
    } catch (error) {
        res.status(400).json({ error: 'Kitap silinemedi' });
    }
});

// Ana sayfa
app.get('/', (req, res) => {
    res.json({
        message: 'BookNook API çalışıyor!',
        endpoints: {
            'GET /api/books': 'Tüm kitapları getir',
            'POST /api/books': 'Yeni kitap ekle',
            'PUT /api/books/:id': 'Kitap güncelle',
            'DELETE /api/books/:id': 'Kitap sil'
        }
    });
});

// Server başlat
const PORT = process.env.PORT || 5063;
app.listen(PORT, () => {
    console.log(`🚀 Server çalışıyor: http://localhost:${PORT}`);
});
