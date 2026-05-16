# 📋 Installation & Setup Guide

Panduan lengkap untuk setup dan menjalankan kedua aplikasi.

## 🚀 Quick Start

### To-Do List (No Setup Required) ✨
```bash
# Option 1: Direct in browser
file:///c:\xampp\htdocs\rpl\todo-list\index.html

# Option 2: Python HTTP Server
cd c:\xampp\htdocs\rpl\todo-list
python -m http.server 8000

# Option 3: XAMPP (jika running)
http://localhost:80/rpl/todo-list/index.html
```

### Expense Tracker (Butuh Node.js)
```bash
# 1. Install Node.js dari https://nodejs.org/ (LTS)
# 2. Verify installation
node --version
npm --version

# 3. Install dependencies
cd c:\xampp\htdocs\rpl\expense-tracker
npm install

# 4. Run dev server (auto-opens at http://localhost:3000)
npm run dev

# 5. Build untuk production
npm run build

# 6. Preview production build
npm run preview
```

---

## 📦 System Requirements

### To-Do List
✅ **No Installation Required!**
- Web browser modern (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- 5 MB storage in localStorage

### Expense Tracker
- **Windows:** Windows 7 atau lebih tinggi
- **Mac:** macOS 10.9 atau lebih tinggi
- **Linux:** Ubuntu 12.04 atau lebih tinggi
- **Node.js:** v16.0.0 atau lebih tinggi
- **npm:** v7.0.0 atau lebih tinggi (included dengan Node.js)
- **Storage:** 500 MB untuk node_modules + 10 MB untuk data

---

## 🔧 Detailed Setup Instructions

### A. Setup To-Do List

#### Method 1: Direct File Open (Simplest)
1. Navigate ke `c:\xampp\htdocs\rpl\todo-list\index.html`
2. Double-click `index.html`
3. Browser akan membuka aplikasi
4. Siap digunakan! ✅

#### Method 2: Python HTTP Server (Recommended)
1. Open PowerShell/Command Prompt
2. Navigate ke folder:
   ```bash
   cd c:\xampp\htdocs\rpl\todo-list
   ```
3. Jalankan server:
   ```bash
   python -m http.server 8000
   ```
4. Output akan menunjukkan:
   ```
   Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...
   ```
5. Buka browser dan kunjungi:
   ```
   http://localhost:8000
   ```

#### Method 3: XAMPP HTTP Server (Jika XAMPP Running)
1. Pastikan XAMPP sudah dijalankan (Apache running)
2. Buka browser
3. Kunjungi:
   ```
   http://localhost/rpl/todo-list/index.html
   ```

#### Method 4: VS Code Live Server Extension
1. Install "Live Server" extension di VS Code
2. Open `todo-list/index.html`
3. Right-click → "Open with Live Server"
4. Aplikasi akan membuka di browser

---

### B. Setup Expense Tracker

#### Step 1: Download & Install Node.js
1. Visit https://nodejs.org/
2. Download **LTS version** (recommended)
3. Run installer dengan default settings
4. Restart komputer atau terminal

#### Step 2: Verify Installation
Open PowerShell/Command Prompt dan jalankan:
```bash
node --version
# Expected: v18.x.x atau lebih tinggi

npm --version
# Expected: v9.x.x atau lebih tinggi
```

Jika command tidak dikenali:
- Pastikan Node.js sudah installed (lihat Programs & Features)
- Restart terminal setelah install
- Check PATH environment variable

#### Step 3: Install Dependencies
```bash
# Navigate ke project folder
cd c:\xampp\htdocs\rpl\expense-tracker

# Install dependencies (takes 2-3 minutes first time)
npm install
```

Ini akan create folder `node_modules/` dan file `package-lock.json`.

#### Step 4: Run Development Server
```bash
# Start Vite dev server
npm run dev
```

Output akan menunjukkan:
```
VITE v5.x.x ready in xxx ms

➜  Local:   http://localhost:3000/
➜  press h to show help
```

Browser akan auto-open, atau kunjungi `http://localhost:3000/`

#### Step 5: Building for Production
```bash
# Build optimized version
npm run build

# Output akan di folder: dist/
# File siap di-deploy ke server

# Preview production build
npm run preview
# Opens at: http://localhost:4173/
```

---

## 🐛 Troubleshooting

### To-Do List Issues

#### Problem: "file not found" atau blank page
**Solution:**
- Pastikan path ke `index.html` benar
- Check browser console (F12) untuk errors
- Try menggunakan Python HTTP server (Method 2)

#### Problem: Data hilang setelah refresh
**Solution:**
- localStorage mungkin disable
- Check browser settings: Settings → Privacy → Cookies and site data
- Try membuka di incognito mode
- Clear browser cache dan try lagi

#### Problem: Styling tidak jelas atau icons tidak muncul
**Solution:**
- Hard refresh browser: Ctrl+Shift+Delete
- Check if CSS file loaded: F12 → Network tab
- Try different browser
- Check internet connection (untuk Font Awesome CDN)

#### Problem: Drag & drop tidak bekerja
**Solution:**
- Feature hanya support di modern browsers
- Update browser Anda ke versi terbaru
- Try browser berbeda (Chrome, Firefox, Safari)

---

### Expense Tracker Issues

#### Problem 1: "npm is not recognized"
**Cause:** Node.js tidak terinstall
**Solution:**
```bash
# Download dan install dari https://nodejs.org/
# Pilih LTS version
# Restart terminal setelah install
# Verify: npm --version
```

#### Problem 2: "gyp ERR!" atau "npm ERR!" saat install
**Cause:** Dependencies tidak bisa dicompile
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules dan package-lock.json
rmdir /s node_modules
del package-lock.json

# Install ulang
npm install
```

#### Problem 3: "PORT 3000 already in use"
**Cause:** Ada process lain yang menggunakan port 3000
**Solution:**
```bash
# Option A: Kill process
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Option B: Use different port
npm run dev -- --port 3001
```

#### Problem 4: "Cannot find module" atau build errors
**Cause:** Incomplete dependency installation
**Solution:**
```bash
# Clean install
rm -r node_modules package-lock.json
npm install

# If still error, check Node.js version
node --version  # Should be v16+
npm --version   # Should be v7+
```

#### Problem 5: Localhost tidak bisa diakses
**Cause:** Firewall blocking atau port not listening
**Solution:**
```bash
# 1. Check if npm run dev is still running
# 2. Check terminal output untuk error
# 3. Try accessing: http://127.0.0.1:3000/
# 4. Check firewall settings
# 5. Restart terminal dan npm run dev
```

#### Problem 6: Data tidak tersimpan
**Cause:** localStorage disabled atau quota exceeded
**Solution:**
- Check browser console (F12)
- Verify localStorage enabled
- Clear cache: DevTools → Application → Storage → Clear all

---

## 📱 Browser Compatibility

### To-Do List
| Browser | Version | Support |
|---------|---------|---------|
| Chrome | 60+ | ✅ Full |
| Firefox | 55+ | ✅ Full |
| Safari | 11+ | ✅ Full |
| Edge | 79+ | ✅ Full |
| IE 11 | Any | ❌ Not supported |

### Expense Tracker
| Browser | Version | Support |
|---------|---------|---------|
| Chrome | 85+ | ✅ Full |
| Firefox | 78+ | ✅ Full |
| Safari | 14+ | ✅ Full |
| Edge | 85+ | ✅ Full |
| Mobile Chrome | Latest | ✅ Full |
| Mobile Safari | Latest | ✅ Full |

---

## 📚 File Structure Verification

Setelah setup, struktur folder seharusnya:

```
c:\xampp\htdocs\rpl\
├── todo-list/
│   ├── index.html          ✅
│   ├── css/style.css       ✅
│   ├── js/script.js        ✅
│   ├── assets/             ✅
│   └── README.md           ✅
│
├── expense-tracker/
│   ├── src/                ✅
│   ├── public/             ✅
│   ├── package.json        ✅
│   ├── vite.config.js      ✅
│   ├── tailwind.config.js  ✅
│   ├── node_modules/       (after npm install)
│   └── README.md           ✅
│
├── index.html              ✅
├── README.md               ✅
├── INSTALLATION_GUIDE.md   ✅ (This file)
├── PROJECTS_OVERVIEW.md    ✅
└── SUMMARY.md              ✅
```

---

## 🚀 Performance Tips

### To-Do List Optimization
- Tasks list optimal untuk up to 500 tasks
- Untuk > 1000 tasks, refresh page bisa lambat
- Clear completed tasks regularly untuk maintain performance

### Expense Tracker Optimization
- Charts optimal untuk up to 5 years data
- Filter/sort operations instant untuk < 10,000 transactions
- Build production version untuk best performance:
  ```bash
  npm run build
  # Deploy dist/ folder ke server
  ```

---

## 🔐 Security Notes

### Data Privacy
- ✅ Semua data tersimpan locally di browser (tidak naik ke server)
- ✅ Tidak ada data collection atau tracking
- ✅ HTTPS tidak diperlukan untuk local development

### Input Validation
- ✅ To-Do List: Input disanitize untuk prevent XSS
- ✅ Expense Tracker: React auto-escapes dangerous content
- ⚠️ Jangan jalankan di public network tanpa HTTPS

---

## 💾 Data Backup & Migration

### To-Do List
**Export data:**
1. Open DevTools (F12)
2. Go to Console tab
3. Type dan Enter:
   ```javascript
   JSON.stringify(JSON.parse(localStorage.getItem('tasks')))
   ```
4. Copy output dan save ke text file

**Import data:**
1. Open DevTools Console
2. Paste command:
   ```javascript
   localStorage.setItem('tasks', '[...]') // paste exported data
   ```
3. Refresh page

### Expense Tracker
**Export data:**
```javascript
// Di browser console
const transactions = JSON.parse(localStorage.getItem('transactions'));
console.log(JSON.stringify(transactions, null, 2));
```

---

## 📞 Getting Help

Jika mengalami masalah:

1. **Check Documentation**
   - [README.md](README.md) - Overview
   - [PROJECTS_OVERVIEW.md](PROJECTS_OVERVIEW.md) - Quick reference
   - [todo-list/README.md](todo-list/README.md) - To-Do List specific

2. **Check Browser Console**
   - Press F12
   - Go to Console tab
   - Look untuk error messages

3. **Common Fixes**
   - Hard refresh: Ctrl+Shift+Delete (or Cmd+Shift+Delete on Mac)
   - Clear cache dan localStorage
   - Try different browser
   - Restart terminal/PowerShell

---

**Happy coding!** 🎉
