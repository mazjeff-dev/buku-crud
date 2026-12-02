# Daftar Buku - CRUD REST API

Aplikasi CRUD data buku: backend REST API (Express + Prisma + SQLite) dan frontend HTML yang memanggil API lewat `fetch`.

## Teknologi
- Node.js, Express
- Prisma ORM + SQLite
- HTML, CSS, JavaScript (fetch API)

## Cara menjalankan
```bash
npm install
cp .env.example .env
npm run setup     # membuat database & tabel (prisma migrate)
npm start
```
Buka http://localhost:3000

## Endpoint API
| Method | Endpoint | Fungsi |
|--------|----------|--------|
| GET | /api/books | Daftar semua buku |
| GET | /api/books/:id | Detail satu buku |
| POST | /api/books | Tambah buku |
| PUT | /api/books/:id | Ubah buku |
| DELETE | /api/books/:id | Hapus buku |

Contoh body POST/PUT:
```json
{ "title": "Laskar Pelangi", "author": "Andrea Hirata", "year": 2005, "status": "selesai" }
```

## Identitas
Romeo Djefzy Romadhoni - 2024520022
