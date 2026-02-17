# 💌 Love Story API

RESTful API untuk mengelola cerita dan chapter perasaan. Project ini merupakan modifikasi dari Submission **Belajar Back-End Pemula dengan JavaScript (Dicoding)** yang dikembangkan ulang dengan konsep Love Story API.

## ✨ Tentang Project

Awalnya proyek ini dibuat untuk memenuhi kriteria submission Bookshelf API dari Dicoding. Struktur dan arsitektur tetap mempertahankan standar RESTful API, namun entitas buku diubah menjadi cerita dan love stories.

Sekarang API ini digunakan untuk:

* Menulis cerita baru
* Mengelola chapter
* Memperbarui perasaan
* Menyimpan kisah yang belum selesai

## 🛠️ Tech Stack

* Node.js
* Express.js
* nanoid
* In-memory storage (tanpa database)

## 🚀 Menjalankan Project

1. Clone Repository
    ```bash
    git clone https://github.com/RozhakDev/LoveStoryAPI.git
    cd LoveStoryAPI
    ```

2. Install Dependencies
    ```bash
    npm install
    ```
3. Jalankan Server
    ```bash
    npm run start
    ```

Server akan berjalan di:

```
http://localhost:9000
```

## 📚 Endpoint

### 🔹 Ringkasan Endpoint

| Method | Endpoint       | Deskripsi                              | Validasi / Catatan                                         |
| ------ | -------------- | -------------------------------------- | ---------------------------------------------------------- |
| POST   | `/stories`     | Menambahkan cerita baru                | `title` wajib diisi, `readPage ≤ pageCount`                |
| GET    | `/stories`     | Mengambil semua cerita                 | Mendukung query filter                                     |
| GET    | `/stories/:id` | Mengambil detail cerita berdasarkan ID | Mengembalikan 404 jika tidak ditemukan                     |
| PUT    | `/stories/:id` | Memperbarui cerita berdasarkan ID      | `title` wajib, `readPage ≤ pageCount`, auto set `finished` |
| DELETE | `/stories/:id` | Menghapus cerita berdasarkan ID        | Mengembalikan 404 jika ID tidak ditemukan                  |

### 🔹 Query Parameters (GET `/stories`)

| Parameter  | Tipe   | Deskripsi                                   |
| ---------- | ------ | ------------------------------------------- |
| `title`    | string | Filter berdasarkan judul (case insensitive) |
| `mood`     | string | Filter berdasarkan suasana cerita           |
| `reading`  | 0 / 1  | Filter status sedang dibaca                 |
| `finished` | 0 / 1  | Filter status cerita selesai                |

### 🔹 Contoh Response Sukses (POST `/stories`)

```json
{
  "status": "success",
  "message": "Love story berhasil ditulis",
  "data": {
    "storyId": "generatedId"
  }
}
```

## 🧪 API Testing

Pengujian dilakukan menggunakan Postman. Screenshot hasil pengujian CRUD tersedia pada folder:

```
docs/screenshots/postman/
```

## 📝 Catatan

Project ini merupakan bentuk eksplorasi lanjutan dari submission Dicoding, dengan konsep yang lebih personal namun tetap mengikuti standar RESTful API dan clean code structure.