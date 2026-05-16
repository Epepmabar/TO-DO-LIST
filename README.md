# 📝 To-Do List Modern

Aplikasi manajemen tugas yang powerful dan modern dengan fitur lengkap menggunakan **HTML5, CSS3, dan Vanilla JavaScript**. 

![GitHub](https://img.shields.io/badge/GitHub-Epepmabar-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![Status](https://img.shields.io/badge/Status-Active-success)

---

## ✨ Fitur Utama

- ✅ **CRUD Operations** - Create, Read, Update, Delete tasks
- 🔍 **Smart Search** - Cari task secara real-time
- 🎯 **Priority Levels** - Low, Medium, High priority
- 📊 **Statistics Panel** - Total, Completed, Pending tasks
- 📅 **Deadline Tracking** - Set dan track deadline tasks
- 🏷️ **Category Filter** - Work, Personal, Shopping, Health, Education, Other
- 🌓 **Dark Mode** - Toggle dark/light theme dengan localStorage
- 📱 **Responsive Design** - Mobile, Tablet, Desktop compatible
- 🎨 **Smooth Animations** - Transitions dan effects yang halus
- 💾 **Data Persistence** - Auto-save ke localStorage
- 🖱️ **Drag & Drop** - Reorder tasks dengan drag
- 📢 **Toast Notifications** - Success/info/error messages

---

## 🚀 Quick Start

### Option 1: Open Langsung (Recommended untuk testing)
```bash
# Buka file di browser
file:///c:\xampp\htdocs\rpl\todo-list\index.html
```

### Option 2: Menggunakan Python HTTP Server
```bash
cd c:\xampp\htdocs\rpl\todo-list
python -m http.server 8000
# Kunjungi: http://localhost:8000
```

### Option 3: Menggunakan VS Code Live Server
1. Install extension "Live Server"
2. Right-click `index.html`
3. Pilih "Open with Live Server"

---

## 📂 Struktur Project

```
todo-list/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Complete styling (CSS Variables, Flexbox, Grid)
├── js/
│   └── script.js       # Application logic (ES6+)
└── assets/
    └── fonts/          # Custom fonts (optional)
```

---

## 💻 Tech Stack

| Teknologi | Deskripsi |
|-----------|-----------|
| **HTML5** | Semantic markup & accessibility |
| **CSS3** | Variables, Flexbox, Grid, Animations |
| **JavaScript ES6+** | DOM manipulation, localStorage API |
| **Font Awesome 6** | Icons & UI elements |

---

## 📖 Cara Penggunaan

### 1. Tambah Task Baru
- Ketik nama task di input field
- Pilih prioritas (Rendah/Sedang/Tinggi)
- Pilih kategori sesuai kebutuhan
- Opsional: Tentukan deadline
- Klik tombol "Tambah Tugas"

### 2. Manage Tasks
- **✓ Check** - Tandai task sebagai selesai
- **Edit** - Ubah detail task
- **Delete** - Hapus task
- **Drag** - Drag & drop untuk reorder

### 3. Filter & Search
- Gunakan **Search Box** untuk mencari task
- Gunakan **Filter Buttons** (Semua/Selesai/Tertunda)
- Gunakan **Category Pills** untuk filter kategori
- Gunakan **Sort Options** untuk sorting (Tanggal/Prioritas/Nama)

### 4. Dark Mode
- Klik tombol moon icon di header
- Preference auto-save ke localStorage

---

## 🎯 Features Demo

### Statistics Panel
- **Total**: Jumlah semua task
- **Selesai**: Task yang sudah completed
- **Tertunda**: Task yang masih pending
- **Progress Bar**: Visual indicator

### Task Metadata
- Priority badge dengan color-coded (Red=High, Amber=Medium, Green=Low)
- Category icon & name
- Deadline dengan smart formatting (Hari ini, Besok, DD/MM/YYYY, etc.)

### Local Storage
- Data otomatis tersimpan setiap kali ada perubahan
- Data persist setelah browser refresh/close
- Dark mode preference juga tersimpan

---

## 🔧 Development

### File Breakdown

**index.html** (300+ lines)
- Semantic HTML structure
- Sidebar form untuk add task
- Main section untuk task list
- Edit modal
- Toast notification container

**style.css** (800+ lines)
- CSS Variables untuk theming
- Light & Dark mode themes
- Responsive breakpoints
- Smooth transitions & animations
- Mobile-first design

**script.js** (1000+ lines)
- Task management (CRUD)
- Filtering & searching
- Sorting logic
- Dark mode toggle
- Drag & drop functionality
- Statistics calculation
- localStorage management

---

## 📊 Learning Path

Perfect untuk belajar:
- ✅ DOM Manipulation
- ✅ Event Handling
- ✅ Array Methods (map, filter, reduce, sort)
- ✅ localStorage API
- ✅ CSS Variables & Theming
- ✅ Responsive Design
- ✅ Drag & Drop API
- ✅ Component-like Architecture

---

## 🐛 Browser Support

| Browser | Support |
|---------|---------|
| Chrome | ✅ Full |
| Firefox | ✅ Full |
| Safari | ✅ Full |
| Edge | ✅ Full |
| IE 11 | ❌ Not supported |

---

## 📝 Tips & Tricks

1. **Backup Tasks** - Export localStorage data regularly
2. **Keyboard Shortcuts** - Focus pada search box dengan `Ctrl+F`
3. **Deadline Alerts** - Overdue tasks ditampilkan dengan warning
4. **Performance** - App optimal untuk 1000+ tasks
5. **Mobile** - Best experience di screen 375px+

---

## 🎨 Customization

### Change Colors
Edit di `css/style.css`:
```css
:root {
    --primary-color: #0ea5e9;      /* Change theme color */
    --priority-high: #ef4444;      /* Change high priority color */
    --priority-medium: #f59e0b;    /* Change medium priority color */
    --priority-low: #10b981;       /* Change low priority color */
}
```

### Add New Category
1. Edit di `index.html` - tambah option di category select
2. Edit di `script.js` - tambah icon mapping di `categoryIcons`
3. Edit di `style.css` - opsional styling

---

## 📄 License

MIT License - Feel free to use untuk project pribadi atau komersial

---

## 👨‍💻 Author

**Epepmabar**
- GitHub: [@Epepmabar](https://github.com/Epepmabar)
- Repository: [TO-DO-LIST](https://github.com/Epepmabar/TO-DO-LIST)

---

## 🤝 Contributing

Contributions welcome! Feel free untuk:
- Report bugs
- Suggest features
- Submit pull requests

---

## 📞 Support

Punya pertanyaan atau issue? 
- Buka GitHub issue
- Check existing documentation
- Review code comments

---

## 🚀 Roadmap

- [ ] Local notifications untuk deadline
- [ ] Import/Export CSV
- [ ] Recurring tasks
- [ ] Task notes/description
- [ ] Undo/Redo functionality
- [ ] PWA support
- [ ] Multi-user sync (Cloud)

---

**Made with ❤️ by Epepmabar**
