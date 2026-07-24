# Product Requirements Document (PRD)
# The Little Prince Coffee — Company Profile & Reservation App

## 0. Document Control

| Field | Detail |
|---|---|
| Nama Produk | The Little Prince Coffee — Company Profile & Reservation App |
| Versi Dokumen | 1.0 (Draft) |
| Tanggal | 24 Juli 2026 |
| Disusun oleh | Product Team |
| Status | Draft — menunggu validasi stakeholder/pemilik bisnis |
| Platform | Web (responsive) + Mobile App (iOS & Android) |

---

## 1. Ringkasan Eksekutif

The Little Prince Coffee adalah coffee shop asal Surabaya dengan konsep *"coffee laboratory"* yang instagramable, memiliki beberapa cabang di Surabaya dan sedang berekspansi ke Jakarta (Kemang). Saat ini kehadiran digitalnya tersebar di Google Maps, Instagram, Facebook, dan GoFood — tanpa satu kanal resmi yang menyatukan informasi brand dan memungkinkan pelanggan reservasi meja secara mandiri.

Produk ini adalah **aplikasi web + mobile** yang berfungsi sebagai *company profile* resmi (brand story, menu, galeri, daftar cabang) sekaligus **sistem reservasi meja end-to-end**, dilengkapi dashboard admin untuk staf/pemilik mengelola konten dan reservasi lintas cabang.

---

## 2. Latar Belakang & Problem Statement

- Informasi cabang (alamat, jam buka, kontak) tersebar di berbagai platform (Google Maps, Instagram, Facebook) dan berpotensi tidak konsisten.
- Belum ada kanal reservasi meja resmi — pelanggan biasanya DM Instagram/WhatsApp secara manual, tidak efisien untuk staf dan rawan miskomunikasi.
- Dengan makin banyak cabang (Surabaya multi-lokasi) dan ekspansi ke Jakarta, dibutuhkan platform terpusat yang bisa scale tanpa membangun ulang sistem tiap buka cabang baru.
- Brand sudah punya daya tarik kuat (rating Google 4.8, konsep interior yang Instagenic) namun belum dimanfaatkan maksimal lewat kanal digital milik sendiri (owned channel), bukan sekadar bergantung pada platform pihak ketiga.

---

## 3. Tujuan Produk

### 3.1 Business Goals
- Menyatukan identitas brand & informasi cabang dalam satu kanal resmi.
- Mengurangi beban operasional staf dalam menangani booking manual via DM/telepon.
- Mendukung skalabilitas ekspansi ke kota baru (Jakarta, dst).
- Meningkatkan retensi & repeat visit lewat kanal komunikasi langsung (push notification, WA).

### 3.2 Product Goals
- Company profile web & mobile yang cepat, SEO-friendly, dan mencerminkan brand aesthetic.
- Sistem reservasi meja real-time per cabang, dengan konfirmasi otomatis.
- Dashboard admin yang mudah dipakai staf non-teknis untuk kelola konten & reservasi.

### 3.3 Success Metrics / KPI
| Metrik | Target Awal |
|---|---|
| Reservasi via app per bulan | ≥ 300 (agregat semua cabang) |
| Show-up rate reservasi | ≥ 85% |
| Rating App Store/Play Store | ≥ 4.5 |
| Waktu load halaman web | < 3 detik (koneksi 4G) |
| Pengurangan booking manual via DM | ≥ 50% dalam 3 bulan pasca-launch |

---

## 4. Target Pengguna & Persona

| Persona | Deskripsi | Kebutuhan Utama |
|---|---|---|
| Mahasiswa/Coffee Enthusiast | Sekitar kampus Ubaya, cari tempat nongkrong estetik | Info menu, suasana, cek keramaian sebelum datang |
| Profesional/Keluarga | Butuh tempat meeting/kumpul, tidak mau kehabisan tempat duduk | Reservasi meja pasti, info kapasitas |
| Wisatawan/Pendatang | Menemukan lewat Google Maps/Instagram saat di Surabaya | Info lokasi, jam buka akurat, cara ke sana |
| Event Organizer/Komunitas | Butuh booking grup besar/private event | Reservasi grup, request khusus, kontak langsung |
| Staf Cabang / Branch Manager | Mengelola reservasi harian & konten cabang | Dashboard reservasi, notifikasi booking baru |
| Owner/Marketing Pusat | Mengelola brand & ekspansi multi-cabang | Kontrol konten terpusat, laporan performa |

---

## 5. Ruang Lingkup (Scope)

### In-Scope (Fase 1–2)
- Company profile web & mobile (brand story, menu showcase, galeri, daftar cabang + peta)
- Sistem reservasi meja (booking, konfirmasi, reminder, reschedule, cancel)
- Dashboard admin (kelola konten, kelola reservasi, role-based access per cabang)
- Integrasi WhatsApp untuk konfirmasi/reminder
- Integrasi Google Maps untuk lokasi cabang

### Out-of-Scope (Fase 1, dipertimbangkan Fase 3+)
- Online ordering & pembayaran makanan (tetap diarahkan ke GoFood/GrabFood via link eksternal)
- Program loyalty/poin member
- Fitur komunitas/user-generated content (review, forum)
- Multi-bahasa penuh (EN ditunda ke fase lanjutan)

---

## 6. Asumsi & Batasan

- Data cabang (alamat, jam operasional, kapasitas meja) akan divalidasi & disediakan oleh pihak The Little Prince Coffee sebelum development dimulai.
- Reservasi Fase 1 tidak mewajibkan deposit/DP.
- Kapasitas meja & slot waktu per cabang perlu ditentukan bersama tim operasional (belum ada di data publik).
- Budget, tim development, dan timeline final akan ditentukan bersama stakeholder — roadmap di dokumen ini adalah estimasi awal.
- Tunduk pada kebijakan & biaya penggunaan Google Maps Platform API dan WhatsApp Business API.

---

## 7. Konteks Brand (dari riset publik — perlu divalidasi ulang)

| Aspek | Data |
|---|---|
| Tagline | "Properly Caffeinated" |
| Jam operasional (terbaru, per Instagram) | 07.00–21.00 (Senin–Sabtu), 07.00–18.00 (Minggu) |
| Kontak | +62 877-8877-4623 |
| Rating Google | 4.8 / 5 |
| Kisaran harga | Rp 50.000–75.000 per orang |
| Menu andalan | V60, Americano, Affogato, Mochacino, Cold Drip, Manual Brew; snack dari TOETJOE Bakery |
| Cabang teridentifikasi | Jl. Tenggilis Mejoyo AN-17 (dekat kampus Ubaya), Jl. Musi No. 20, Jl. Raya Gubeng No. 338, Jl. Manyar Kertoarjo 33-A — plus cabang baru Jakarta (Kemang, konsep *hidden coffee shop*) |
| Sosial media | Instagram @thelittleprincecoffee (~4.100 followers), Facebook Page |
| Delivery pihak ketiga | Terdaftar di GoFood |

> Catatan: Data ini adalah hasil riset publik (Google Maps, Instagram, review pihak ketiga) per Juli 2026, **wajib dikonfirmasi ulang** dengan pemilik bisnis sebelum masuk tahap desain/development — terutama jumlah cabang aktif dan jam operasional per lokasi.

---

## 8. Information Architecture / Sitemap

**Web**
```
Home
├─ Tentang Kami / Our Story
├─ Menu (Coffee / Non-Coffee / Manual Brew / Food & Snack)
├─ Cabang (list + peta interaktif + jam & status buka-tutup)
├─ Galeri
├─ Reservasi
├─ Promo / Blog (opsional)
├─ Kontak
└─ (Hidden) Admin Login → Dashboard
```

**Mobile App (bottom navigation)**
```
Home | Menu | Reservasi | Cabang (Peta) | Profil (riwayat reservasi & notifikasi)
```

---

## 9. Functional Requirements

### 9.1 Company Profile
| ID | Requirement |
|---|---|
| FR-1.1 | Home page menampilkan hero banner, tagline, dan CTA utama "Reservasi Sekarang" |
| FR-1.2 | Halaman "Our Story" berisi narasi brand & konsep *coffee laboratory* |
| FR-1.3 | Halaman Menu menampilkan produk per kategori (foto, nama, deskripsi singkat, rentang harga) — bukan e-commerce/checkout |
| FR-1.4 | Galeri foto/video interior & eksterior per cabang |
| FR-1.5 | Embed feed Instagram terbaru |
| FR-1.6 | Halaman Cabang: nama, alamat, jam buka, telepon, link Google Maps, status buka/tutup real-time |
| FR-1.7 | Tombol kontak cepat: WhatsApp, telepon, order via GoFood/GrabFood (link eksternal) |
| FR-1.8 | SEO: meta tag dinamis, schema.org `LocalBusiness` per cabang, sitemap.xml |

### 9.2 Reservasi Meja
| ID | Requirement |
|---|---|
| FR-2.1 | User memilih cabang → tanggal → jam → jumlah tamu → catatan/request khusus |
| FR-2.2 | Sistem menampilkan slot tersedia real-time berdasarkan kapasitas cabang |
| FR-2.3 | Guest checkout (nama, no. HP, email) tanpa wajib akun; opsional login untuk riwayat |
| FR-2.4 | Konfirmasi otomatis via WhatsApp/Email berisi kode reservasi (+ QR code untuk check-in) |
| FR-2.5 | User dapat melihat, reschedule, atau membatalkan reservasi (dengan batas waktu, mis. H-2 jam) |
| FR-2.6 | Reminder otomatis H-1 dan/atau 1 jam sebelum jadwal |
| FR-2.7 | Notifikasi reservasi baru ke staf cabang; opsi auto-confirm atau manual approve |
| FR-2.8 | Status "No-show" otomatis jika melewati grace period tanpa check-in |
| FR-2.9 | *(Fase 3, opsional)* Deposit/DP via payment gateway untuk reservasi grup besar/private event |

### 9.3 Admin Dashboard / CMS
| ID | Requirement |
|---|---|
| FR-3.1 | Manajemen konten (menu, galeri, cabang, jam operasional, promo) dengan role-based access |
| FR-3.2 | Kalender reservasi per cabang (harian/mingguan) dengan drag-drop reschedule |
| FR-3.3 | Pengaturan kapasitas meja & slot waktu per cabang |
| FR-3.4 | Laporan: jumlah reservasi, show-up rate, jam ramai, cabang terpopuler |
| FR-3.5 | Manajemen role admin: Super Admin, Branch Manager, Staff |
| FR-3.6 | Broadcast promo ke pelanggan (push notification / WA blast, dengan consent) |

### 9.4 Akun Pengguna (ringan, opsional)
| ID | Requirement |
|---|---|
| FR-4.1 | Login via OTP nomor HP atau Google/Apple Sign-In |
| FR-4.2 | Riwayat reservasi |
| FR-4.3 | Notifikasi in-app/push |

---

## 10. Non-Functional Requirements

| Kategori | Requirement |
|---|---|
| Performance | Load web < 3 detik (4G); cold-start app < 2 detik |
| Responsiveness | Mobile-first responsive web; app native/hybrid iOS 14+ & Android 8+ |
| Availability | Uptime ≥ 99.5%, khususnya modul reservasi |
| Security | Enkripsi data pelanggan, kepatuhan UU PDP, rate-limiting API, verifikasi OTP |
| Scalability | Arsitektur multi-cabang — penambahan cabang baru tanpa rilis ulang aplikasi |
| Accessibility | Kontras warna memadai, alt-text gambar, navigasi ramah keyboard (target WCAG AA) |
| Localization | Bahasa Indonesia (default); Bahasa Inggris (Fase 3, penting untuk ekspansi & turis) |
| Analytics | Google Analytics/Mixpanel; tracking funnel reservasi end-to-end |

---

## 11. Rekomendasi Arsitektur Teknis

*(Untuk didiskusikan & difinalisasi tim engineering — bukan keputusan final)*

- **Web:** Next.js (React) + Tailwind CSS — SSR untuk kebutuhan SEO
- **Mobile App:** React Native atau Flutter (cross-platform, efisien untuk MVP dua platform sekaligus)
- **Backend:** REST/GraphQL API (Node.js/NestJS atau Laravel), database PostgreSQL
- **Admin Dashboard:** Web app terpisah (React/Next.js) dengan role-based access control
- **Integrasi pihak ketiga:**
  - Google Maps Platform (Places API, Maps Embed)
  - WhatsApp Business API (Twilio/resmi Meta) untuk konfirmasi & reminder
  - Instagram Graph API (embed feed)
  - Firebase Cloud Messaging (push notification)
  - Midtrans/Xendit (payment gateway, untuk Fase 3)
- **Hosting:** Cloud (AWS/GCP) + CDN untuk aset media, object storage (S3) untuk foto/video

---

## 12. User Flow — Reservasi Meja (Detail)

1. User membuka app/web → tap "Reservasi"
2. Pilih cabang (atau sistem menyarankan cabang terdekat via geolocation)
3. Pilih tanggal & jam kunjungan
4. Pilih jumlah tamu
5. Sistem cek ketersediaan slot → tampilkan meja tersedia atau opsi waitlist bila penuh
6. Isi data kontak (otomatis terisi bila sudah login)
7. Review ringkasan reservasi → konfirmasi
8. Sistem generate kode reservasi + kirim konfirmasi via WhatsApp/email
9. H-1: reminder otomatis terkirim
10. Saat tiba, user menunjukkan kode/QR ke staf, atau staf mencari nama di dashboard
11. Staf update status: Confirmed → Seated / No-show / Cancelled

---

## 13. Data Model (Entitas Utama)

| Entitas | Atribut Kunci |
|---|---|
| Branch | id, nama, alamat, koordinat, jam_operasional, telepon, kapasitas_total, status |
| Table/Slot | id, branch_id, kapasitas, jam_tersedia |
| MenuItem | id, nama, kategori, deskripsi, foto, harga_range, ketersediaan_per_cabang |
| Reservation | id, branch_id, customer_id, tanggal, jam, jumlah_tamu, status, kode_reservasi, catatan |
| Customer | id, nama, no_hp, email, riwayat_reservasi |
| Admin/Staff | id, nama, role, branch_id, kredensial |
| Promo/Content | id, tipe, judul, konten, tanggal_tayang |

---

## 14. Notifikasi & Komunikasi

| Channel | Trigger |
|---|---|
| WhatsApp | Konfirmasi booking, reminder H-1, perubahan status reservasi |
| Push Notification (app) | Promo, reminder reservasi |
| Email | Konfirmasi (kanal cadangan) |

---

## 15. Kebutuhan Konten & Aset

- Fotografi profesional tiap cabang (interior/eksterior) & menu
- Copywriting brand story (Bahasa Indonesia, + Inggris untuk fase lanjutan)
- Data lengkap & tervalidasi seluruh cabang (alamat presisi, jam operasional terkini, PIC kontak)
- Logo & brand guideline (palet warna, tipografi) untuk konsistensi UI/UX

---

## 16. Risiko & Mitigasi

| Risiko | Mitigasi |
|---|---|
| Data cabang tidak ter-update (jam buka berubah musiman) | Dashboard self-service update + reminder berkala ke branch manager |
| No-show tinggi tanpa deposit | Reminder ganda (H-1 & H-1 jam), opsi DP untuk grup besar (Fase 3) |
| Ekspansi cabang baru butuh onboarding cepat | Arsitektur multi-cabang dirancang scalable sejak awal |
| Ketergantungan pada WhatsApp Business API pihak ketiga (downtime/biaya) | Fallback channel via SMS/email |

---

## 17. Roadmap / Fase Rilis

**Fase 1 — MVP (estimasi 8–10 minggu)**
- Company profile web (semua cabang, menu, galeri, kontak)
- Reservasi dasar (web), konfirmasi via WhatsApp
- Admin dashboard dasar (kelola reservasi & konten)

**Fase 2 — Mobile & Personalisasi (estimasi 6–8 minggu setelah Fase 1)**
- Mobile app iOS & Android
- Push notification, akun pengguna, riwayat reservasi
- Laporan analitik lanjutan di dashboard

**Fase 3 — Ekspansi Fitur**
- Lokalisasi Bahasa Inggris
- Deposit/payment gateway untuk grup & private event
- Program loyalty/member
- Broadcast promo otomatis

---

## 18. Open Questions untuk Stakeholder

1. Apakah seluruh cabang (Tenggilis, Musi, Gubeng, Manyar, + Jakarta Kemang) masuk sejak Fase 1, atau bertahap?
2. Reservasi memerlukan approval manual staf, atau auto-confirm penuh?
3. Apakah sistem DP/pembayaran dibutuhkan sejak awal, atau bisa menyusul di Fase 3?
4. Siapa yang bertanggung jawab update konten (menu, promo) pasca-launch — tim internal atau vendor?
5. Berapa budget & timeline yang tersedia untuk Fase 1?
6. Apakah dibutuhkan integrasi langsung dengan sistem kasir/POS yang sudah ada (jika ada)?

---

*Dokumen ini adalah draft awal berbasis riset publik dan perlu divalidasi bersama pemilik/tim operasional The Little Prince Coffee sebelum masuk tahap desain UI/UX dan development.*
