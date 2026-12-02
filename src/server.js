require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 3000;
const STATUS = ["belum dibaca", "sedang dibaca", "selesai"];

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

function validate(body) {
  const { title, author, year, status } = body;
  if (!title || !String(title).trim()) return "Judul wajib diisi";
  if (!author || !String(author).trim()) return "Penulis wajib diisi";
  const y = Number(year);
  if (!Number.isInteger(y) || y < 1000 || y > 2100) return "Tahun tidak valid";
  if (status && !STATUS.includes(status)) return "Status tidak valid";
  return null;
}

// READ (list)
app.get("/api/books", async (req, res) => {
  const books = await prisma.book.findMany({ orderBy: { id: "desc" } });
  res.json(books);
});

// READ (detail)
app.get("/api/books/:id", async (req, res) => {
  const book = await prisma.book.findUnique({ where: { id: Number(req.params.id) } });
  if (!book) return res.status(404).json({ message: "Buku tidak ditemukan" });
  res.json(book);
});

// CREATE
app.post("/api/books", async (req, res) => {
  const err = validate(req.body);
  if (err) return res.status(400).json({ message: err });
  const { title, author, year, status } = req.body;
  const book = await prisma.book.create({
    data: { title: title.trim(), author: author.trim(), year: Number(year), status: status || "belum dibaca" },
  });
  res.status(201).json(book);
});

// UPDATE
app.put("/api/books/:id", async (req, res) => {
  const err = validate(req.body);
  if (err) return res.status(400).json({ message: err });
  const id = Number(req.params.id);
  const exists = await prisma.book.findUnique({ where: { id } });
  if (!exists) return res.status(404).json({ message: "Buku tidak ditemukan" });
  const { title, author, year, status } = req.body;
  const book = await prisma.book.update({
    where: { id },
    data: { title: title.trim(), author: author.trim(), year: Number(year), status: status || exists.status },
  });
  res.json(book);
});

// DELETE
app.delete("/api/books/:id", async (req, res) => {
  const id = Number(req.params.id);
  const exists = await prisma.book.findUnique({ where: { id } });
  if (!exists) return res.status(404).json({ message: "Buku tidak ditemukan" });
  await prisma.book.delete({ where: { id } });
  res.json({ message: "Buku dihapus" });
});

app.listen(PORT, () => console.log(`Server jalan di http://localhost:${PORT}`));
