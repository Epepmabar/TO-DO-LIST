# 📱 Web Applications Collection

Koleksi dua aplikasi web modern dan responsif yang dibuat dengan teknologi terkini.

## 🚀 Proyek yang Tersedia

### 1. 📝 To-Do List Modern
Aplikasi manajemen tugas dengan fitur lengkap menggunakan **HTML5, CSS3, dan Vanilla JavaScript**.

**Fitur:**
- ✅ CRUD operations (Create, Read, Update, Delete)
- 🔍 Search dan filter by status/category
- 📊 Statistics panel (Total, Completed, Pending)
- 🌓 Dark mode dengan localStorage persistence
- 📱 Responsive design (Mobile, Tablet, Desktop)
- 🎯 Priority levels (Low, Medium, High)
- 📅 Deadline tracking dengan format tanggal
- 🏷️ Kategori tasks (Work, Personal, Shopping, Health, Education, Other)
- 🎨 Smooth animations dan transitions
- 💾 Data persistence dengan localStorage
- 🖱️ Drag & drop untuk reorder tasks
- 📢 Toast notifications

**Tech Stack:**
- HTML5 (Semantic markup)
- CSS3 (Grid, Flexbox, Animations, Variables)
- JavaScript ES6+ (DOM manipulation, localStorage API)
- Font Awesome 6 (Icons)

**Quick Start:**
```bash
# Option 1: Open directly in browser
file:///c:\xampp\htdocs\rpl\todo-list\index.html

# Option 2: Use Python HTTP Server
cd c:\xampp\htdocs\rpl\todo-list
python -m http.server 8000
# Visit: http://localhost:8000
```

---

### 2. 💰 Expense Tracker Modern
Aplikasi tracking pengeluaran dengan React dan Vite, fitur charts, statistik, dan dark mode.

**Fitur:**
- 💵 Income & Expense tracking
- 📊 Dashboard dengan statistik real-time
- 📈 Charts dan visualisasi data (Chart.js)
- 🏷️ Kategori transactions (Food, Transport, Shopping, etc.)
- 🌓 Dark mode dengan context API
- 📱 Responsive design (Mobile, Tablet, Desktop)
- 💾 Data persistence dengan localStorage
- 📅 Date filtering dan sorting
- 📄 Export to PDF & Excel (jsPDF, xlsx)
- 🎯 Category breakdown analytics

**Tech Stack:**
- React 18 (Hooks, Context API)
- Vite 5 (Build tool)
- Tailwind CSS 3 (Utility-first styling)
- Chart.js + react-chartjs-2 (Charts)
- Lucide React (Icons)
- date-fns (Date utilities)
- jsPDF & xlsx (Export)

**Requirements:**
- Node.js 16+ (dengan npm)
- npm packages (auto-install via `npm install`)

**Quick Start:**
```bash
cd c:\xampp\htdocs\rpl\expense-tracker

# Install dependencies
npm install

# Run development server (auto-opens at http://localhost:3000)
npm run dev

# Build for production
npm run build
```

---

## 📂 Project Structure

```
c:\xampp\htdocs\rpl\
├── index.html                    # Landing page dengan project info
├── README.md                     # File ini
├── INSTALLATION_GUIDE.md         # Setup & troubleshooting
├── PROJECTS_OVERVIEW.md          # Quick reference guide
├── SUMMARY.md                    # Project statistics
│
├── todo-list/
│   ├── index.html                # Main HTML
│   ├── css/
│   │   └── style.css             # Complete styling
│   ├── js/
│   │   └── script.js             # All application logic
│   ├── assets/
│   │   └── fonts/                # Custom fonts
│   └── README.md                 # To-Do List documentation
│
└── expense-tracker/
    ├── package.json              # Dependencies
    ├── vite.config.js            # Vite configuration
    ├── tailwind.config.js         # Tailwind customization
    ├── postcss.config.js          # PostCSS config
    ├── index.html                 # HTML entry point
    ├── README.md                  # Expense Tracker documentation
    │
    ├── src/
    │   ├── main.jsx               # React entry point
    │   ├── App.jsx                # Main component
    │   ├── App.css                # App styling
    │   │
    │   ├── styles/
    │   │   └── index.css          # Global styles & theme
    │   │
    │   ├── context/
    │   │   ├── ThemeContext.jsx   # Dark mode context
    │   │   └── TransactionContext.jsx  # Transaction state
    │   │
    │   ├── components/
    │   │   └── Navigation.jsx     # Nav component
    │   │
    │   └── pages/
    │       ├── Dashboard.jsx      # Overview page
    │       ├── Transactions.jsx   # Transaction management
    │       └── Statistics.jsx     # Analytics page
    │
    ├── public/
    │   └── favicon.ico            # Favicon
    │
    └── node_modules/              # Dependencies (created after npm install)
```

---

## 🎯 Features Comparison

| Fitur | To-Do List | Expense Tracker |
|-------|-----------|-----------------|
| **Platform** | Vanilla JS | React |
| **Build Tool** | None | Vite |
| **Styling** | CSS3 Variables | Tailwind CSS |
| **Database** | localStorage | localStorage |
| **UI Components** | Custom | Custom + Lucide |
| **Charts** | None | Chart.js |
| **Dark Mode** | ✅ CSS Variables | ✅ Context API |
| **Responsive** | ✅ Mobile-first | ✅ Mobile-first |
| **Setup Required** | None | Node.js + npm |
| **Learning Focus** | Vanilla JS mastery | React patterns |

---

## 📚 Learning Path

**Beginner → Intermediate:**
1. Mulai dengan **To-Do List** untuk belajar vanilla JavaScript fundamentals
2. Pahami DOM manipulation, event handling, localStorage
3. Praktik CSS modern (Grid, Flexbox, Variables)

**Intermediate → Advanced:**
4. Lanjut ke **Expense Tracker** untuk React
5. Pelajari components, hooks, context API
6. Explore Vite, Tailwind, dan build optimization

---

## 🔧 System Requirements

### To-Do List
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No installation required ✨

### Expense Tracker
- Node.js 16.x atau lebih tinggi
- npm (included with Node.js)
- Modern web browser

---

## 🚀 Quick Start

### Jalankan To-Do List
```bash
# Direct in browser atau gunakan local server
python -m http.server 8000 --directory c:\xampp\htdocs\rpl\todo-list
# Visit: http://localhost:8000
```

### Jalankan Expense Tracker
```bash
cd c:\xampp\htdocs\rpl\expense-tracker
npm install
npm run dev
# Browser auto-opens at: http://localhost:3000
```

---

## 📖 Documentation

- [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md) - Detailed setup instructions
- [PROJECTS_OVERVIEW.md](PROJECTS_OVERVIEW.md) - Quick reference
- [SUMMARY.md](SUMMARY.md) - Project statistics
- [todo-list/README.md](todo-list/README.md) - To-Do List specifics
- [expense-tracker/README.md](expense-tracker/README.md) - Expense Tracker specifics

---

## 🎨 Features Highlight

### To-Do List
- 🖱️ **Drag & Drop** untuk reorder tasks
- 🔍 **Advanced Filtering** (status, category, priority)
- 🔊 **Toast Notifications** untuk feedback
- 📊 **Real-time Statistics** dengan progress bar
- 🎯 **Task Prioritization** (Low, Medium, High)

### Expense Tracker
- 📊 **Visual Charts** untuk spending analysis
- 💼 **Category Breakdown** dengan detailed analytics
- 📈 **Income vs Expense** comparison
- 🏆 **Statistics Dashboard** dengan key metrics
- 📄 **Export Options** (PDF, Excel)

---

## 💡 Tips

- **To-Do List**: Buka `index.html` langsung atau gunakan Python HTTP server
- **Expense Tracker**: Butuh Node.js installed terlebih dahulu
- Kedua app menyimpan data di browser's localStorage (tidak hilang saat refresh)
- Dark mode tersimpan otomatis di setiap preferences

---

## ⚙️ Troubleshooting

**To-Do List tidak load:**
- Pastikan JavaScript enabled di browser
- Check browser console untuk error messages

**Expense Tracker: npm not found:**
- Download Node.js dari https://nodejs.org/
- Restart terminal setelah install

**Data hilang:**
- Check browser's localStorage (DevTools > Application > localStorage)
- Data auto-save setiap kali ada perubahan

Lihat [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md) untuk troubleshooting lengkap.

---

## 📝 License

Bebas untuk digunakan, dimodifikasi, dan didistribusikan.

---

**Happy coding!** 🎉
#   T O - D O - L I S T  
 #   T O - D O - L I S T  
 