# Romance Engine

**Deklarasi Cinta Sinemematik** — Platform untuk membuat deklarasi cinta interaktif dengan visual 3D, musik, dan tautan digital dalam satu URL.

---

## Tentang

Romance Engine memungkinkan pengguna menyampaikan perasaan dengan cara yang kreatif dan menghormati. Setiap deklarasi menghasilkan tautan unik yang dapat dibagikan, dilengkapi dengan:

- **Visual 3D sinematik** — Efek visual yang menawan
- **Musik latar** — Audio pendukung emosi
- **Foto pribadi** — Personalisasi deklarasi
- **Tanggal spesial** — Pengingat hari berharga

---

## Arsitektur

```
romance-engine/
├── public/           # Frontend statis (HTML, CSS, JS)
│   ├── index.html    # Landing page
│   ├── create.html   # Halaman pembuatan deklarasi
│   └── view.html     # Halaman tampilan deklarasi
├── src/              # Backend Cloudflare Worker
│   └── index.js      # API handler (POST /api/save, GET /api/get/:id)
├── wrangler.jsonc    # Konfigurasi Wrangler
└── LICENSE           # GNU GPLv3
```

---

## Teknologi

| Komponen | Teknologi |
|----------|-----------|
| Frontend | HTML5, CSS3 (Flexbox/Grid), JavaScript ES Modules |
| Backend | Cloudflare Workers (ES Modules) |
| Penyimpanan | Cloudflare KV (`ROMANCE_KV`) |
| Hosting | Cloudflare Pages + Workers |

---

## API

### POST /api/save

Buat deklarasi baru.

**Request Body:**
```json
{
  "recipientName": "Nama orang yang dituju",
  "message": "Pesan deklarasi (maks 10.000 karakter)",
  "specialDate": "2024-12-25",
  "photoUrl": "https://example.com/photo.jpg",
  "musicUrl": "https://example.com/music.mp3"
}
```

**Response:**
```json
{
  "ok": true,
  "data": {
    "id": "uuid-string",
    "viewUrl": "https://romance-engine.pages.dev/view/uuid-string",
    "payload": { ... }
  }
}
```

### GET /api/get/:id

Ambil deklarasi berdasarkan ID.

**Response:**
```json
{
  "ok": true,
  "data": {
    "payload": {
      "id": "uuid-string",
      "recipientName": "...",
      "message": "...",
      "specialDate": "...",
      "photoUrl": "...",
      "musicUrl": "...",
      "createdAt": "ISO-timestamp",
      "version": 1
    }
  }
}
```

---

## Penggunaan Lokal

### Prasyarat

- [Node.js](https://nodejs.org/) (v18+)
- [Wrangler](https://developers.cloudflare.com/workers/cli-wrangler/)

### Setup

1. **Login ke Cloudflare**
   ```bash
   npx wrangler login
   ```

2. **Buat namespace KV**
   ```bash
   npx wrangler kv namespaces create ROMANCE_KV
   ```

3. **Perbarui `wrangler.jsonc`**
   Tambahkan ID namespace KV yang dihasilkan ke dalam array `kv_namespaces`.

4. **Jalankan development server**
   ```bash
   npx wrangler dev
   ```

5. **Buka di browser**
   ```
   http://localhost:8787
   ```

---

## Deploy

```bash
npx wrangler deploy
```

---

## Lisensi

Project ini menggunakan **GNU General Public License v3.0 (GPLv3)**.

Anda bebas menggunakan, memodifikasi, dan mendistribusikan ulang perangkat lunak ini, asalkan tetap mematuhi syarat GPLv3.

---

## Kontak

- **Repository:** `azrielspace852-wq/romance-engine`
- **Tim:** AXION Neuralis