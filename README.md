# 🔳 NexQR Generator

## 📌 Deskripsi Project

NexQR Generator merupakan aplikasi berbasis web yang digunakan untuk membuat QR Code secara cepat, sederhana, dan modern. Aplikasi ini memungkinkan pengguna untuk menghasilkan berbagai jenis QR Code seperti URL, Text, Email, WhatsApp, dan Payment hanya dengan memasukkan data yang diinginkan.

Selain dapat menghasilkan QR Code secara realtime, aplikasi ini juga menyediakan fitur penyimpanan riwayat QR Code ke dalam database MySQL sehingga data QR yang pernah dibuat dapat ditampilkan kembali dan dikelola dengan mudah.

Project ini dikembangkan menggunakan teknologi frontend dan backend modern seperti ReactJS, Bootstrap 5, PHP Native, dan MySQL. Tampilan aplikasi dibuat responsive dan minimalis agar nyaman digunakan pada berbagai ukuran perangkat seperti desktop maupun smartphone.

---

# 🎯 Tujuan Pengembangan

Tujuan utama dari pengembangan aplikasi ini adalah:

* Mempelajari implementasi QR Code berbasis web
* Memahami penggunaan ReactJS dalam pembuatan antarmuka modern
* Mempelajari integrasi frontend dan backend
* Memahami proses CRUD sederhana menggunakan PHP dan MySQL
* Melatih pembuatan tampilan web responsive
* Menambah pengalaman dalam pengembangan aplikasi web modern

---

# ✨ Fitur Aplikasi

Aplikasi NexQR Generator memiliki beberapa fitur utama, yaitu:

## ✅ Generate QR Code
Pengguna dapat membuat QR Code secara otomatis berdasarkan data yang dimasukkan.

## ✅ Support Banyak Jenis QR
Jenis QR yang didukung:
- URL
- Text
- Email
- WhatsApp
- Payment

## ✅ Download QR Code
QR Code dapat diunduh langsung dalam format PNG.

## ✅ Simpan QR Code
Data QR yang dibuat dapat disimpan ke database MySQL.

## ✅ Riwayat QR Code
Semua QR yang disimpan akan muncul pada bagian riwayat.

## ✅ Hapus Riwayat QR
Pengguna dapat menghapus riwayat QR yang tidak digunakan.

## ✅ Responsive Design
Tampilan dapat menyesuaikan ukuran layar desktop maupun mobile.

## ✅ Modern UI
Menggunakan tampilan sederhana, bersih, dan modern.

---

# 🛠️ Teknologi yang Digunakan

## Frontend

### 🔹 ReactJS
Digunakan untuk membuat tampilan antarmuka yang dinamis dan interaktif.

### 🔹 Bootstrap 5
Digunakan untuk membantu pembuatan layout responsive dan komponen UI.

### 🔹 QRCodeJS
Library JavaScript yang digunakan untuk menghasilkan QR Code.

### 🔹 HTML & CSS
Digunakan untuk struktur halaman dan desain tampilan aplikasi.

---

## Backend

### 🔹 PHP Native
Digunakan untuk menangani request data dan komunikasi dengan database.

### 🔹 MySQL
Digunakan sebagai media penyimpanan data QR Code.

### 🔹 XAMPP
Digunakan sebagai web server lokal untuk menjalankan project.

---

# 📂 Struktur Folder Project

```plaintext
QR-CODE-PROJECT/
│
├── backend/
│   ├── koneksi.php
│   ├── simpan.php
│   ├── get_qr.php
│   └── hapus.php
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md
```

---

# 📖 Penjelasan Folder dan File

## 📁 backend/

Folder backend berisi file PHP yang digunakan untuk mengelola data dan database.

### 🔹 koneksi.php
Berfungsi untuk menghubungkan aplikasi dengan database MySQL.

### 🔹 simpan.php
Digunakan untuk menyimpan data QR Code ke database.

### 🔹 get_qr.php
Digunakan untuk mengambil data riwayat QR dari database.

### 🔹 hapus.php
Digunakan untuk menghapus data QR dari database.

---

## 📁 frontend/

Folder frontend berisi tampilan utama aplikasi.

### 🔹 index.html
File utama struktur halaman aplikasi.

### 🔹 style.css
Berisi seluruh desain dan tampilan aplikasi.

### 🔹 script.js
Berisi seluruh logika ReactJS dan fungsi utama aplikasi.

---

# ⚙️ Cara Instalasi dan Menjalankan Project

Ikuti langkah berikut untuk menjalankan project di komputer lokal.

---

# 1️⃣ Install XAMPP

Download dan install XAMPP melalui website resmi:

```bash
https://www.apachefriends.org/
```

Setelah selesai install, buka XAMPP Control Panel lalu aktifkan:

- Apache
- MySQL

---

# 2️⃣ Pindahkan Folder Project

Pindahkan folder project ke dalam folder:

```plaintext
xampp/htdocs/
```

Contoh:

```plaintext
xampp/htdocs/QR-CODE-PROJECT
```

---

# 3️⃣ Membuat Database

Buka browser kemudian akses:

```plaintext
http://localhost/phpmyadmin
```

Setelah masuk ke phpMyAdmin:

1. Klik tombol **New**
2. Buat database baru dengan nama:

```plaintext
qr_db
```

3. Klik tombol **Create**

---

# 4️⃣ Membuat Table Database

Masuk ke database `qr_db`, kemudian buka menu SQL dan jalankan query berikut:

```sql
CREATE TABLE qr_codes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type VARCHAR(50),
    content TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Query di atas digunakan untuk membuat tabel penyimpanan data QR Code.

---

# 5️⃣ Konfigurasi Database

Buka file:

```plaintext
backend/koneksi.php
```

Kemudian pastikan isi file seperti berikut:

```php
<?php

$host = "localhost";
$user = "root";
$pass = "";
$db   = "qr_db";

$conn = mysqli_connect($host, $user, $pass, $db);

if(!$conn){
    die("Koneksi gagal");
}

?>
```

Penjelasan:
- `localhost` → alamat server database
- `root` → username default MySQL
- `""` → password default kosong
- `qr_db` → nama database yang digunakan

---

# 6️⃣ Menjalankan Project

Setelah semua konfigurasi selesai:

1. Pastikan Apache dan MySQL sudah aktif
2. Buka browser
3. Akses link berikut:

```plaintext
http://localhost/QR-CODE-PROJECT/frontend/
```

Jika berhasil, maka aplikasi NexQR Generator akan tampil di browser.

---

# 🧑‍💻 Cara Menggunakan Aplikasi

Berikut langkah penggunaan aplikasi:

---

## 🔹 Membuat QR Code

1. Pilih jenis QR pada dropdown:
   - URL
   - Text
   - Email
   - WhatsApp
   - Payment

2. Masukkan data pada input yang tersedia

3. Klik tombol:

```plaintext
Generate QR
```

4. QR Code akan otomatis muncul pada bagian hasil.

---

## 🔹 Menyimpan QR Code

Setelah QR berhasil dibuat:

1. Klik tombol:

```plaintext
Simpan QR
```

2. Data QR akan disimpan ke database MySQL

3. QR akan muncul pada bagian riwayat.

---

## 🔹 Download QR Code

Untuk mengunduh QR:

1. Klik tombol:

```plaintext
Download QR
```

2. QR akan otomatis terdownload dalam format PNG.

---

## 🔹 Menghapus Riwayat QR

Untuk menghapus riwayat:

1. Cari data QR pada bagian riwayat
2. Klik tombol:

```plaintext
Hapus
```

3. Data QR akan dihapus dari database.

---

# 🎨 Tampilan Aplikasi

Aplikasi menggunakan konsep desain:
- Modern Minimalist
- Responsive Layout
- Simple Color Palette
- Clean User Interface
- Soft Shadow Card

Tujuan desain ini adalah memberikan pengalaman pengguna yang nyaman dan mudah digunakan.

---

# 📱 Responsive Design

Aplikasi dapat berjalan dengan baik pada:

- Desktop
- Laptop
- Tablet
- Smartphone

Layout akan otomatis menyesuaikan ukuran layar perangkat pengguna.

---

# 🔒 Keamanan Dasar

Beberapa keamanan dasar yang digunakan:

- Validasi input sederhana
- encodeURIComponent()
- Pengelolaan request menggunakan PHP

Untuk pengembangan lebih lanjut dapat ditambahkan:
- Prepared Statement
- Authentication System
- Session Login
- CSRF Protection

---

# 🚀 Pengembangan Selanjutnya

Fitur yang dapat dikembangkan di masa depan:

- Custom warna QR
- Upload logo QR
- Scan QR Code
- Login & Register
- Dashboard pengguna
- Search & Filter riwayat
- Export PDF
- Statistik penggunaan QR
- Dark Mode / Light Mode

---

# 👨‍💻 Pembuat
 **Nama** : Said Mirza Fakhrulah
 **NIM** : (240180098) 
 **Kelas**: (A3 )

---

# 📄 License

Project ini bebas digunakan untuk:
- Pembelajaran
- Portfolio
- Pengembangan pribadi
- Tugas sekolah atau kuliah

---

# ❤️ Penutup

NexQR Generator merupakan aplikasi sederhana namun bermanfaat untuk membuat dan mengelola QR Code berbasis web. Project ini juga menjadi media pembelajaran dalam memahami penggunaan ReactJS, PHP Native, MySQL, CRUD sederhana, serta desain antarmuka modern.

Dengan adanya project ini diharapkan dapat membantu meningkatkan pemahaman dalam pengembangan aplikasi web modern serta menjadi dasar untuk pengembangan aplikasi yang lebih kompleks di masa depan.

🚀 Terima kasih telah menggunakan NexQR Generator.