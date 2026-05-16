/* ============================================================================
   TO-DO LIST APP - MAIN JAVASCRIPT FILE
   ============================================================================ */

/* ============================================================================
   GLOBAL STATE & VARIABLES
   ============================================================================ */

// Data yang menyimpan semua tugas
let tasks = [];

// ID untuk tugas baru (increment otomatis)
let taskId = 0;

// Tugas yang sedang di-edit
let editingTaskId = null;

// Filter aktif saat ini
let activeFilter = 'all';

// Kategori filter yang aktif
let activeCategory = 'all';

// Sort option yang aktif
let activeSortOption = 'date';

// Dark mode state
let isDarkMode = localStorage.getItem('darkMode') === 'true';

/* ============================================================================
   INITIALIZATION - JALANKAN SAAT HALAMAN DIMUAT
   ============================================================================ */

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

// Fungsi untuk menginisialisasi aplikasi
function initializeApp() {
    // 1. Load data dari localStorage
    loadTasksFromLocalStorage();

    // 2. Setup dark mode
    setupDarkMode();

    // 3. Setup event listeners
    setupEventListeners();

    // 4. Render tugas awal
    renderTasks();

    // 5. Update statistik
    updateStatistics();

    console.log('✓ Aplikasi To-Do List berhasil dimuat');
}

/* ============================================================================
   LOCAL STORAGE MANAGEMENT
   ============================================================================ */

/**
 * Simpan tugas ke localStorage
 */
function saveTasksToLocalStorage() {
    // localStorage hanya menyimpan string, jadi kita perlu mengkonversi ke JSON
    localStorage.setItem('tasks', JSON.stringify(tasks));
    localStorage.setItem('taskId', taskId.toString());
    console.log('💾 Data tugas tersimpan ke localStorage');
}

/**
 * Load tugas dari localStorage
 */
function loadTasksFromLocalStorage() {
    // Ambil data dari localStorage
    const savedTasks = localStorage.getItem('tasks');
    const savedTaskId = localStorage.getItem('taskId');

    // Jika ada data yang tersimpan, load ke array tasks
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
        taskId = savedTaskId ? parseInt(savedTaskId) : 0;
        console.log(`✓ Dimuat ${tasks.length} tugas dari localStorage`);
    }
}

/* ============================================================================
   DARK MODE MANAGEMENT
   ============================================================================ */

/**
 * Setup dark mode toggle
 */
function setupDarkMode() {
    const themeToggle = document.getElementById('themeToggle');

    // Set initial theme
    if (isDarkMode) {
        document.documentElement.classList.add('dark-mode');
        updateThemeIcon();
    }

    // Event listener untuk tombol toggle
    themeToggle.addEventListener('click', () => {
        isDarkMode = !isDarkMode;
        document.documentElement.classList.toggle('dark-mode');
        localStorage.setItem('darkMode', isDarkMode.toString());
        updateThemeIcon();
        showToast('Theme diubah', 'info');
    });
}

/**
 * Update icon pada tombol dark mode
 */
function updateThemeIcon() {
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.innerHTML = isDarkMode 
        ? '<i class="fas fa-sun"></i>' 
        : '<i class="fas fa-moon"></i>';
}

/* ============================================================================
   EVENT LISTENERS SETUP
   ============================================================================ */

/**
 * Setup semua event listeners aplikasi
 */
function setupEventListeners() {
    // Form untuk tambah tugas
    const taskForm = document.getElementById('taskForm');
    taskForm.addEventListener('submit', handleAddTask);

    // Search input
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', () => {
        renderTasks();
    });

    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class dari semua tombol
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class ke tombol yang diklik
            e.target.closest('.filter-btn').classList.add('active');
            // Set active filter
            activeFilter = e.target.closest('.filter-btn').dataset.filter;
            renderTasks();
        });
    });

    // Sort select
    const sortSelect = document.getElementById('sortSelect');
    sortSelect.addEventListener('change', (e) => {
        activeSortOption = e.target.value;
        renderTasks();
    });

    // Category filter pills
    const categoryPills = document.querySelectorAll('.category-pill');
    categoryPills.forEach(pill => {
        pill.addEventListener('click', (e) => {
            // Remove active class
            categoryPills.forEach(p => p.classList.remove('active'));
            // Add active class
            e.target.closest('.category-pill').classList.add('active');
            // Set active category
            activeCategory = e.target.closest('.category-pill').dataset.category;
            renderTasks();
        });
    });

    // Modal close buttons
    const editModal = document.getElementById('editModal');
    const modalClose = document.getElementById('modalClose');
    const modalCancel = document.getElementById('modalCancel');

    modalClose.addEventListener('click', () => closeModal());
    modalCancel.addEventListener('click', () => closeModal());

    // Close modal saat klik di luar modal
    editModal.addEventListener('click', (e) => {
        if (e.target === editModal) {
            closeModal();
        }
    });

    // Edit form submit
    const editForm = document.getElementById('editForm');
    editForm.addEventListener('submit', handleEditTask);
}

/* ============================================================================
   TASK CRUD OPERATIONS
   ============================================================================ */

/**
 * Tambah tugas baru (Handle form submit)
 */
function handleAddTask(e) {
    e.preventDefault();

    // Ambil nilai dari form
    const taskInput = document.getElementById('taskInput');
    const prioritySelect = document.getElementById('prioritySelect');
    const categorySelect = document.getElementById('categorySelect');
    const deadlineInput = document.getElementById('deadlineInput');
    const taskError = document.getElementById('taskError');

    const taskName = taskInput.value.trim();
    const priority = prioritySelect.value;
    const category = categorySelect.value;
    const deadline = deadlineInput.value;

    // Validasi input
    if (!taskName) {
        taskError.textContent = 'Nama tugas tidak boleh kosong!';
        taskError.classList.add('show');
        return;
    } else {
        taskError.classList.remove('show');
    }

    // Jika panjang tugas lebih dari 100 karakter, tampilkan warning
    if (taskName.length > 100) {
        taskError.textContent = 'Nama tugas terlalu panjang (maksimal 100 karakter)';
        taskError.classList.add('show');
        return;
    } else {
        taskError.classList.remove('show');
    }

    // Buat object tugas baru
    const newTask = {
        id: taskId++,
        name: taskName,
        priority: priority,
        category: category,
        deadline: deadline,
        completed: false,
        createdAt: new Date().toISOString()
    };

    // Tambah ke array tasks
    tasks.unshift(newTask);

    // Simpan ke localStorage
    saveTasksToLocalStorage();

    // Reset form
    taskForm.reset();
    prioritySelect.value = 'medium';

    // Update UI
    renderTasks();
    updateStatistics();

    // Tampilkan notifikasi
    showToast(`Tugas "${taskName}" berhasil ditambahkan`, 'success');

    console.log('✓ Tugas baru ditambahkan:', newTask);
}

/**
 * Hapus tugas berdasarkan ID
 */
function deleteTask(id) {
    // Konfirmasi sebelum hapus
    const task = tasks.find(t => t.id === id);
    const confirmed = confirm(`Yakin ingin menghapus tugas "${task.name}"?`);

    if (!confirmed) return;

    // Filter array untuk menghapus tugas
    tasks = tasks.filter(t => t.id !== id);

    // Simpan ke localStorage
    saveTasksToLocalStorage();

    // Update UI
    renderTasks();
    updateStatistics();

    // Tampilkan notifikasi
    showToast(`Tugas "${task.name}" berhasil dihapus`, 'success');

    console.log('✓ Tugas dihapus:', id);
}

/**
 * Toggle status tugas (complete/incomplete)
 */
function toggleTaskComplete(id) {
    // Cari tugas berdasarkan ID
    const task = tasks.find(t => t.id === id);

    if (task) {
        // Toggle status
        task.completed = !task.completed;

        // Simpan ke localStorage
        saveTasksToLocalStorage();

        // Update UI
        renderTasks();
        updateStatistics();

        // Tampilkan notifikasi
        const status = task.completed ? 'selesai' : 'aktif';
        showToast(`Tugas "${task.name}" ditandai ${status}`, 'info');

        console.log('✓ Status tugas diubah:', id, task.completed);
    }
}

/**
 * Buka modal edit tugas
 */
function openEditModal(id) {
    // Cari tugas berdasarkan ID
    const task = tasks.find(t => t.id === id);

    if (!task) return;

    // Set editing task ID
    editingTaskId = id;

    // Isi form dengan data tugas
    document.getElementById('editTaskInput').value = task.name;
    document.getElementById('editPriority').value = task.priority;
    document.getElementById('editCategory').value = task.category;
    document.getElementById('editDeadline').value = task.deadline;

    // Tampilkan modal
    document.getElementById('editModal').classList.add('show');

    console.log('✓ Modal edit dibuka untuk tugas:', id);
}

/**
 * Tutup modal edit
 */
function closeModal() {
    document.getElementById('editModal').classList.remove('show');
    editingTaskId = null;
}

/**
 * Handle edit task form submit
 */
function handleEditTask(e) {
    e.preventDefault();

    if (!editingTaskId) return;

    // Ambil nilai dari form
    const taskInput = document.getElementById('editTaskInput');
    const priority = document.getElementById('editPriority').value;
    const category = document.getElementById('editCategory').value;
    const deadline = document.getElementById('editDeadline').value;

    const taskName = taskInput.value.trim();

    // Validasi
    if (!taskName) {
        alert('Nama tugas tidak boleh kosong!');
        return;
    }

    // Cari dan update tugas
    const task = tasks.find(t => t.id === editingTaskId);
    if (task) {
        const oldName = task.name;
        task.name = taskName;
        task.priority = priority;
        task.category = category;
        task.deadline = deadline;

        // Simpan ke localStorage
        saveTasksToLocalStorage();

        // Update UI
        renderTasks();
        updateStatistics();

        // Tutup modal
        closeModal();

        // Tampilkan notifikasi
        showToast(`Tugas "${oldName}" berhasil diperbarui`, 'success');

        console.log('✓ Tugas diperbarui:', editingTaskId);
    }
}

/* ============================================================================
   FILTERING, SEARCHING & SORTING
   ============================================================================ */

/**
 * Filter tugas berdasarkan berbagai kriteria
 */
function getFilteredTasks() {
    let filtered = [...tasks];

    // Filter berdasarkan status (all, completed, pending)
    if (activeFilter === 'completed') {
        filtered = filtered.filter(t => t.completed);
    } else if (activeFilter === 'pending') {
        filtered = filtered.filter(t => !t.completed);
    }

    // Filter berdasarkan kategori
    if (activeCategory !== 'all') {
        filtered = filtered.filter(t => t.category === activeCategory);
    }

    // Filter berdasarkan search
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(t => 
            t.name.toLowerCase().includes(searchTerm)
        );
    }

    // Sorting
    if (activeSortOption === 'priority') {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        filtered.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    } else if (activeSortOption === 'name') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else { // date
        filtered.sort((a, b) => {
            // Tugas yang sudah di-complete turun ke bawah
            if (a.completed !== b.completed) {
                return a.completed ? 1 : -1;
            }
            // Sort berdasarkan deadline
            if (a.deadline && b.deadline) {
                return new Date(a.deadline) - new Date(b.deadline);
            }
            return 0;
        });
    }

    return filtered;
}

/* ============================================================================
   RENDERING FUNCTIONS
   ============================================================================ */

/**
 * Render semua tugas ke DOM
 */
function renderTasks() {
    const tasksList = document.getElementById('tasksList');

    // Ambil tugas yang sudah di-filter
    const filteredTasks = getFilteredTasks();

    // Jika tidak ada tugas, tampilkan empty state
    if (filteredTasks.length === 0) {
        tasksList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <p>Tidak ada tugas yang sesuai filter. Mulai dengan menambah tugas baru!</p>
            </div>
        `;
        return;
    }

    // Generate HTML untuk setiap tugas
    const tasksHTML = filteredTasks.map(task => createTaskElement(task)).join('');

    // Masukkan ke DOM
    tasksList.innerHTML = tasksHTML;

    // Setup event listeners untuk tugas yang baru di-render
    setupTaskEventListeners();

    // Setup drag and drop
    setupDragAndDrop();
}

/**
 * Buat HTML element untuk satu tugas
 */
function createTaskElement(task) {
    // Tentukan apakah deadline sudah lewat
    const isOverdue = task.deadline && new Date(task.deadline) < new Date() && !task.completed;
    const deadlineText = formatDeadline(task.deadline);

    // Map kategori ke icon dan warna
    const categoryIcons = {
        work: 'fa-briefcase',
        personal: 'fa-user',
        shopping: 'fa-shopping-bag',
        health: 'fa-heart',
        education: 'fa-graduation-cap',
        other: 'fa-tag'
    };

    const categoryNames = {
        work: 'Pekerjaan',
        personal: 'Personal',
        shopping: 'Belanja',
        health: 'Kesehatan',
        education: 'Pendidikan',
        other: 'Lainnya'
    };

    return `
        <div class="task-item ${task.completed ? 'completed' : ''}" draggable="true" data-task-id="${task.id}">
            <!-- Checkbox -->
            <input 
                type="checkbox" 
                class="task-checkbox" 
                ${task.completed ? 'checked' : ''}
                data-task-id="${task.id}"
            >

            <!-- Task Content -->
            <div class="task-content">
                <div class="task-title">${escapeHtml(task.name)}</div>
                <div class="task-meta">
                    <!-- Priority Badge -->
                    <span class="priority-badge ${task.priority}">
                        <i class="fas fa-flag"></i>
                        ${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                    </span>

                    <!-- Category -->
                    <span class="task-category">
                        <i class="fas ${categoryIcons[task.category] || 'fa-tag'}"></i>
                        ${categoryNames[task.category] || 'Lainnya'}
                    </span>

                    <!-- Deadline -->
                    ${task.deadline ? `
                        <span class="task-deadline ${isOverdue ? 'overdue' : ''}">
                            <i class="fas fa-calendar"></i>
                            ${deadlineText}
                        </span>
                    ` : ''}
                </div>
            </div>

            <!-- Task Actions -->
            <div class="task-actions">
                <button class="task-btn edit" title="Edit tugas" data-task-id="${task.id}">
                    <i class="fas fa-pen"></i>
                </button>
                <button class="task-btn delete" title="Hapus tugas" data-task-id="${task.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `;
}

/**
 * Setup event listeners untuk task elements
 */
function setupTaskEventListeners() {
    // Checkbox listeners
    const checkboxes = document.querySelectorAll('.task-checkbox');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const taskId = parseInt(e.target.dataset.taskId);
            toggleTaskComplete(taskId);
        });
    });

    // Edit button listeners
    const editBtns = document.querySelectorAll('.task-btn.edit');
    editBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const taskId = parseInt(e.currentTarget.dataset.taskId);
            openEditModal(taskId);
        });
    });

    // Delete button listeners
    const deleteBtns = document.querySelectorAll('.task-btn.delete');
    deleteBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const taskId = parseInt(e.currentTarget.dataset.taskId);
            deleteTask(taskId);
        });
    });
}

/* ============================================================================
   DRAG AND DROP FUNCTIONALITY
   ============================================================================ */

/**
 * Setup drag and drop untuk tugas
 */
function setupDragAndDrop() {
    const taskItems = document.querySelectorAll('.task-item');

    taskItems.forEach(item => {
        // Drag start
        item.addEventListener('dragstart', (e) => {
            e.dataTransfer.effectAllowed = 'move';
            e.target.classList.add('dragging');
            e.dataTransfer.setData('text/html', e.target);
        });

        // Drag end
        item.addEventListener('dragend', (e) => {
            e.target.classList.remove('dragging');
            document.querySelectorAll('.task-item').forEach(t => {
                t.classList.remove('drag-over');
            });
        });

        // Drag over
        item.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            if (e.target !== e.currentTarget && e.target.classList.contains('task-item')) {
                e.target.classList.add('drag-over');
            }
        });

        // Drag leave
        item.addEventListener('dragleave', (e) => {
            e.target.classList.remove('drag-over');
        });

        // Drop
        item.addEventListener('drop', (e) => {
            e.preventDefault();
            e.target.classList.remove('drag-over');

            const draggedItem = document.querySelector('.task-item.dragging');
            const container = document.getElementById('tasksList');

            // Reorder tasks dalam UI
            if (draggedItem !== item) {
                container.insertBefore(draggedItem, item);

                // Reorder dalam array tasks
                const draggedTaskId = parseInt(draggedItem.dataset.taskId);
                const draggedTask = tasks.find(t => t.id === draggedTaskId);
                const draggedIndex = tasks.indexOf(draggedTask);

                tasks.splice(draggedIndex, 1);

                const targetTaskId = parseInt(item.dataset.taskId);
                const targetTask = tasks.find(t => t.id === targetTaskId);
                const targetIndex = tasks.indexOf(targetTask);

                tasks.splice(targetIndex, 0, draggedTask);

                // Simpan ke localStorage
                saveTasksToLocalStorage();

                showToast('Urutan tugas diperbarui', 'info');
            }
        });
    });
}

/* ============================================================================
   STATISTICS & PROGRESS
   ============================================================================ */

/**
 * Update statistik tugas
 */
function updateStatistics() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const pendingTasks = totalTasks - completedTasks;

    // Update display
    document.getElementById('totalTasks').textContent = totalTasks;
    document.getElementById('completedTasks').textContent = completedTasks;
    document.getElementById('pendingTasks').textContent = pendingTasks;

    // Update progress percentage
    const progressPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
    document.getElementById('progressPercentage').textContent = progressPercentage + '%';
    document.getElementById('progressFill').style.width = progressPercentage + '%';

    console.log(`📊 Statistik: Total=${totalTasks}, Selesai=${completedTasks}, Tertunda=${pendingTasks}`);
}

/* ============================================================================
   UTILITY FUNCTIONS
   ============================================================================ */

/**
 * Format deadline menjadi string yang readable
 */
function formatDeadline(deadline) {
    if (!deadline) return '';

    const deadlineDate = new Date(deadline);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    deadlineDate.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Jika deadline hari ini
    if (deadlineDate.getTime() === today.getTime()) {
        return 'Hari ini';
    }

    // Jika deadline besok
    if (deadlineDate.getTime() === tomorrow.getTime()) {
        return 'Besok';
    }

    // Jika deadline sudah lewat
    if (deadlineDate < today) {
        const daysAgo = Math.floor((today - deadlineDate) / (1000 * 60 * 60 * 24));
        return `${daysAgo} hari yang lalu`;
    }

    // Format standard: DD/MM/YYYY
    return deadlineDate.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

/**
 * Escape HTML untuk mencegah XSS
 */
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

/**
 * Tampilkan toast notification
 */
function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toastContainer');

    // Tentukan icon berdasarkan type
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };

    // Buat toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="fas ${icons[type] || icons.info}"></i>
        <span>${escapeHtml(message)}</span>
    `;

    // Tambah ke container
    toastContainer.appendChild(toast);

    // Auto remove setelah 3 detik
    setTimeout(() => {
        toast.classList.add('removing');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);

    console.log(`🔔 Toast [${type}]: ${message}`);
}

/* ============================================================================
   END OF SCRIPT
   ============================================================================ */
