const express = require("express");
const app = express();
const port = 8001;

// Middleware untuk parsing JSON
app.use(express.json());

// Data dummy artikel
const articles = [
  {
    id: 1,
    title: "Belajar Express.js untuk Pemula",
    urlimage: "https://images.unsplash.com/photo-1592609931095-5462168ae893",
    description:
      "Express.js adalah framework Node.js yang ringan dan fleksibel untuk membangun aplikasi web maupun API dengan cepat.",
    author: "Raden Walangsungsang",
  },
  {
    id: 2,
    title: "Membuat API dengan Node.js",
    urlimage: "https://miro.medium.com/v2/1*00n4m1nvItiTF7GsLb40kA.jpeg",
    description:
      "Langkah awal membuat API di Node.js adalah memastikan Node.js sudah terinstal, lalu gunakan Express sebagai framework utama.",
    author: "Empu Gandring",
  },
];

// Route utama
app.get("/", (req, res) => {
  res.send("Server berjalan dengan Express 🚀");
});

// Route untuk ambil semua artikel
app.get("/articles", (req, res) => {
  res.json({
    status: "success",
    data: articles,
  });
});

// Jalankan server
app.listen(port, () => {
  console.log(`✅ Server berjalan di http://localhost:${port}`);
});
