# Aplikasi Catatan Pribadi

Aplikasi web untuk mengelola catatan pribadi yang dibuat menggunakan React.

## Fitur

### Kriteria Utama
✅ **Menampilkan Daftar Catatan** - Aplikasi menampilkan daftar catatan dengan data awal yang disediakan
✅ **Menambahkan Catatan** - Pengguna dapat menambahkan catatan baru melalui form input
✅ **Menghapus Catatan** - Pengguna dapat menghapus catatan yang tidak diperlukan

### Kriteria Opsional
✅ **Pencarian Catatan** - Fitur pencarian untuk menemukan catatan berdasarkan judul
✅ **Limit Karakter Judul** - Maksimal 50 karakter untuk judul catatan dengan indikator sisa karakter
✅ **Arsip Catatan** - Pengguna dapat mengarsipkan dan memindahkan catatan dari arsip

## Struktur Komponen

```
NotesApp (Class Component - Root)
├── NotesHeader
│   └── SearchBar (Class Component - Controlled)
└── NotesBody
    ├── NoteInput (Class Component - Controlled)
    └── NotesList (x2: Aktif & Arsip)
        └── NoteItem
            ├── NoteItemContent
            └── NoteItemAction
                ├── DeleteButton
                └── ArchiveButton
```

## Cara Menjalankan

1. Install dependencies:
```bash
npm install
```

2. Jalankan aplikasi:
```bash
npm start
```

3. Buka browser di `http://localhost:3000`

## Teknologi yang Digunakan

- React 18.2.0
- React DOM 18.2.0
- React Scripts 5.0.1

## Implementasi Teknis

- **State Management**: Menggunakan state di class component untuk mengelola data
- **Controlled Components**: Form input dan search bar menggunakan controlled components
- **Array Map**: Rendering daftar catatan menggunakan method map
- **Conditional Rendering**: Menampilkan pesan "Tidak ada catatan" saat data kosong
- **Unique ID**: Menggunakan timestamp (`+new Date()`) untuk ID unik setiap catatan
- **Props Drilling**: Passing data dan event handler melalui props
- **Functional Components**: Komponen UI murni menggunakan functional components
- **Class Components**: Hanya untuk komponen yang memerlukan state (NotesApp, SearchBar, NoteInput)

## Struktur Data Catatan

```javascript
{
  id: number,
  title: string,
  body: string,
  archived: boolean,
  createdAt: string (ISO 8601)
}
```

## Fitur Lengkap

1. **Pencarian Real-time** - Filter catatan saat mengetik
2. **Limit Karakter Judul** - Maksimal 50 karakter dengan counter
3. **Arsip Catatan** - Pemisahan catatan aktif dan arsip
4. **Responsive Design** - Tampilan optimal di berbagai ukuran layar
5. **Date Formatting** - Tanggal dalam format Indonesia
6. **Empty State** - Pesan informatif saat tidak ada catatan
7. **Hover Effects** - Interaksi visual yang smooth
8. **Form Validation** - Validasi input sebelum submit

## Best Practices

- Komponen dipecah sesuai tanggung jawabnya (Single Responsibility Principle)
- Konsistensi penamaan dan penulisan kode
- Hanya menggunakan class component saat diperlukan (state management)
- Menggunakan functional component untuk UI presentational
- Proper event handling dengan binding di constructor
- Clean and readable code structure
