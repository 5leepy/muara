# Project Vision: Muara (MUA & Event Management ERP)

## 1. Project Context & Legacy History
- **Current Project:** "Muara" - Sebuah sistem ERP multi-tenant, modular, dan terukur (scalable).
- **Legacy System:** Proyek ini adalah pembangunan ulang (rebuild) dari aplikasi "Rana Luxe Suite" (atau Rana Invoice).
- **Core Problem to Solve:** Sistem lama (Rana Luxe Suite) menderita "God Object" di mana tabel `Invoice` menyimpan semua data klien, finansial, dan jadwal operasional secara bersamaan. Logika UI dan kalkulasi harga saling tumpang tindih (tightly coupled), dan banyak aturan bisnis yang di-hardcode.
- **Goal:** Muara harus menyelesaikan masalah tersebut dengan memisahkan domain data, menerapkan arsitektur *event-driven* sederhana, dan mendukung skalabilitas (Multi-Tenant).

## 2. Terminology & Legacy Mapping (Kamus AI)
Saat membaca kode lama "Rana Luxe Suite", AI WAJIB menerjemahkannya ke dalam struktur "Muara" berikut:
- **Legacy `Invoice` (God Object)** ➔ Dipecah menjadi 3 entitas di Muara:
  1. `Project` / `Job` (Entitas Induk).
  2. `Invoice` (Khusus modul Uang/Tagihan).
  3. `EventItinerary` (Khusus modul Waktu & Lokasi operasional).
- **Legacy `ServiceItem` (dengan harga)** ➔ Dipecah menjadi:
  1. `InvoiceLineItem` (Menyimpan nama jasa dan nominal Rp).
  2. `EventTask` (Menyimpan siapa yang bertugas dan jam berapa).

## 3. Tech Stack & Infrastructure
- **Framework:** Next.js (App Router), React, TypeScript.
- **Styling:** Tailwind CSS.
- **UI Components:** `shadcn/ui` (Wajib digunakan untuk Form, Select, Button, Table, Dialog, Toast).
- **Database:** PostgreSQL (via Neon).
- **ORM:** Prisma atau Drizzle (Gunakan salah satu secara konsisten).
- **Deployment:** Vercel.

## 4. Strict Architectural Rules (Batas Suci)

### A. Data Modeling (Multi-Tenant First)
- Semua tabel utama (Client, Project, Invoice, Config) **WAJIB** memiliki kolom `workspace_id` (String/UUID).
- Setiap query ke database WAJIB memfilter berdasarkan `workspace_id` agar data antar MUA/Tenant tidak pernah bocor.
- JANGAN simpan file gambar mentah di database. Siapkan struktur untuk menyimpan URL string saja.

### B. Decoupled Business Logic (Domain-Driven)
- **Modul Finansial vs Operasional:** Entitas finansial tidak boleh memiliki kolom jadwal. Entitas jadwal tidak boleh memiliki kolom harga.
- **API/Server-First:** Logika kalkulasi harga (Price Engine) TIDAK BOLEH diletakkan di dalam React Components (`useEffect`). Buat fungsi murni (pure function) di `src/lib/logic/` atau gunakan *Server Actions*.

### C. Rule Engine & No Hardcoding
- DILARANG KERAS melakukan hardcode untuk: Keyword auto-rental (misal: 'kebaya'), Buffer waktu makeup (misal: 1.5 jam), format pesan WhatsApp, atau Tiering harga (Rana vs Team).
- Semua aturan di atas harus bisa dibaca dari tabel konfigurasi database (`SystemConfig`) atau JSON terpusat.

## 5. Development Workflow untuk AI (Antigravity)
- **Tanya Sebelum Menambah:** Jangan menginstal library NPM yang berat tanpa izin dari user. Gunakan bawaan web standar jika memungkinkan.
- **Backend First:** Jika diminta membuat fitur baru, bangun Skema Database dan Server Action/API-nya terlebih dahulu, sebelum mendesain UI-nya.
- **Clean Code:** Tulis komentar singkat pada fungsi yang kompleks. Hapus kode lama/boilerplate yang tidak terpakai.