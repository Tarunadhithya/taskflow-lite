// ====================================
// TaskFlow Lite - Main Application
// ====================================

// Storage Module - localStorage management
const StorageModule = {
    STORAGE_KEY: 'taskflow_tasks',
    THEME_KEY: 'taskflow_theme',

    // Get all tasks from localStorage
    getTasks() {
        try {
            const tasks = localStorage.getItem(this.STORAGE_KEY);
            return tasks ? JSON.parse(tasks) : [];
        } catch (error) {
            console.error('Error reading tasks:', error);
            return [];
        }
    },

    // Save tasks to localStorage
    saveTasks(tasks) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
            return true;
        } catch (error) {
            console.error('Error saving tasks:', error);
            return false;
        }
    },

    // Get theme preference
    getTheme() {
        return localStorage.getItem(this.THEME_KEY) || 'light';
    },

    // Save theme preference
    saveTheme(theme) {
        localStorage.setItem(this.THEME_KEY, theme);
    }
};

// Validation Module
const ValidationModule = {
    MIN_LENGTH: 1,
    MAX_LENGTH: 200,

    validateTask(taskText) {
        const trimmed = taskText.trim();
        
        if (trimmed.length === 0) {
            return { valid: false, error: 'Task cannot be empty' };
        }
        
        if (trimmed.length > this.MAX_LENGTH) {
            return { valid: false, error: `Task must be ${this.MAX_LENGTH} characters or less` };
        }
        
        return { valid: true, error: null };
    }
};

// UI Rendering Module
const UIModule = {
    elements: {},

    init() {
        // Cache DOM elements
        this.elements = {
            taskForm: document.getElementById('taskForm'),
            taskInput: document.getElementById('taskInput'),
            taskList: document.getElementById('taskList'),
            emptyState: document.getElementById('emptyState'),
            filterButtons: document.querySelectorAll('.filter-btn'),
            taskStats: document.getElementById('taskStats'),
            charCount: document.getElementById('charCount'),
            errorMessage: document.getElementById('errorMessage'),
            themeToggle: document.querySelector('.theme-toggle'),
            toast: document.getElementById('toast')
        };
    },

    renderTasks(tasks, filter = 'all') {
        const filteredTasks = this.filterTasks(tasks, filter);
        
        this.elements.taskList.innerHTML = '';
        
        if (filteredTasks.length === 0) {
            this.elements.emptyState.classList.add('show');
            return;
        }
        
        this.elements.emptyState.classList.remove('show');
        
        filteredTasks.forEach(task => {
            const taskItem = this.createTaskElement(task);
            this.elements.taskList.appendChild(taskItem);
        });
    },

    createTaskElement(task) {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.dataset.id = task.id;
        
        li.innerHTML = `
            <input type="checkbox" 
                   class="task-checkbox" 
                   ${task.completed ? 'checked' : ''}
                   aria-label="Mark task as ${task.completed ? 'incomplete' : 'complete'}">
            <span class="task-text">${this.escapeHtml(task.text)}</span>
            <div class="task-actions">
                <button class="delete-btn" aria-label="Delete task">Delete</button>
            </div>
        `;
        
        return li;
    },

    filterTasks(tasks, filter) {
        switch(filter) {
            case 'active':
                return tasks.filter(task => !task.completed);
            case 'completed':
                return tasks.filter(task => task.completed);
            default:
                return tasks;
        }
    },

    updateStats(tasks) {
        const total = tasks.length;
        const active = tasks.filter(t => !t.completed).length;
        const completed = tasks.filter(t => t.completed).length;
        
        this.elements.taskStats.textContent = 
            `${total} total, ${active} active, ${completed} completed`;
    },

    updateCharCount(count) {
        this.elements.charCount.textContent = count;
        
        if (count > ValidationModule.MAX_LENGTH) {
            this.elements.charCount.style.color = 'var(--danger-color)';
        } else {
            this.elements.charCount.style.color = 'var(--text-tertiary)';
        }
    },

    showError(message) {
        this.elements.errorMessage.textContent = message;
        this.elements.errorMessage.classList.add('show');
        
        setTimeout(() => {
            this.elements.errorMessage.classList.remove('show');
        }, 3000);
    },

    showToast(message) {
        this.elements.toast.textContent = message;
        this.elements.toast.classList.add('show');
        
        setTimeout(() => {
            this.elements.toast.classList.remove('show');
        }, 2000);
    },

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    updateFilterButtons(activeFilter) {
        this.elements.filterButtons.forEach(btn => {
            if (btn.dataset.filter === activeFilter) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }
};

// Theme Module
const ThemeModule = {
    init() {
        const savedTheme = StorageModule.getTheme();
        this.applyTheme(savedTheme);
    },

    toggle() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(newTheme);
        StorageModule.saveTheme(newTheme);
    },

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        const themeIcon = document.querySelector('.theme-icon');
        themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
    }
};

// Main App Controller
class TaskFlowApp {
    constructor() {
        this.tasks = [];
        this.currentFilter = 'all';
    }

    init() {
        // Initialize modules
        UIModule.init();
        ThemeModule.init();
        
        // Load tasks from storage
        this.tasks = StorageModule.getTasks();
        
        // Setup event listeners
        this.setupEventListeners();
        
        // Initial render
        this.render();
    }

    setupEventListeners() {
        // Task form submission
        UIModule.elements.taskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTask();
        });

        // Character counter
        UIModule.elements.taskInput.addEventListener('input', (e) => {
            UIModule.updateCharCount(e.target.value.length);
        });

        // Task list (event delegation)
        UIModule.elements.taskList.addEventListener('click', (e) => {
            const taskItem = e.target.closest('.task-item');
            if (!taskItem) return;

            const taskId = parseInt(taskItem.dataset.id);

            if (e.target.classList.contains('task-checkbox')) {
                this.toggleTask(taskId);
            } else if (e.target.classList.contains('delete-btn')) {
                this.deleteTask(taskId);
            }
        });

        // Filter buttons
        UIModule.elements.filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.currentFilter = btn.dataset.filter;
                UIModule.updateFilterButtons(this.currentFilter);
                this.render();
            });
        });

        // Theme toggle
        UIModule.elements.themeToggle.addEventListener('click', () => {
            ThemeModule.toggle();
        });
    }

    addTask() {
        const taskText = UIModule.elements.taskInput.value;
        
        // Validate
        const validation = ValidationModule.validateTask(taskText);
        if (!validation.valid) {
            UIModule.showError(validation.error);
            return;
        }

        // Create new task
        const newTask = {
            id: Date.now(),
            text: taskText.trim(),
            completed: false,
            createdAt: new Date().toISOString()
        };

        // Add to tasks array
        this.tasks.unshift(newTask);

        // Save and render
        this.saveAndRender();

        // Clear input
        UIModule.elements.taskInput.value = '';
        UIModule.updateCharCount(0);
        
        // Show success message
        UIModule.showToast('Task added successfully!');
    }

    toggleTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = !task.completed;
            this.saveAndRender();
            UIModule.showToast(task.completed ? 'Task completed!' : 'Task marked as active');
        }
    }

    deleteTask(taskId) {
        const taskIndex = this.tasks.findIndex(t => t.id === taskId);
        if (taskIndex !== -1) {
            this.tasks.splice(taskIndex, 1);
            this.saveAndRender();
            UIModule.showToast('Task deleted');
        }
    }

    saveAndRender() {
        StorageModule.saveTasks(this.tasks);
        this.render();
    }

    render() {
        UIModule.renderTasks(this.tasks, this.currentFilter);
        UIModule.updateStats(this.tasks);
    }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        const app = new TaskFlowApp();
        app.init();
    });
} else {
    const app = new TaskFlowApp();
    app.init();
}
