/**
 * PriorityFlow Pro - Main Application Logic
 * Eisenhower Matrix Task Management System
 */

const app = {
    // State
    tasks: [],
    currentFilter: 'all',
    editingTaskId: null,

    // Initialize application
    init() {
        this.setupEventListeners();
        this.loadTasks();
    },

    // Setup all event listeners
    setupEventListeners() {
        // Range sliders for task input
        document.getElementById('urgency').addEventListener('input', (e) => {
            document.getElementById('urgencyVal').textContent = e.target.value;
        });

        document.getElementById('importance').addEventListener('input', (e) => {
            document.getElementById('importanceVal').textContent = e.target.value;
        });

        // Range sliders for edit modal
        document.getElementById('editUrgency').addEventListener('input', (e) => {
            document.getElementById('editUrgencyVal').textContent = e.target.value;
        });

        document.getElementById('editImportance').addEventListener('input', (e) => {
            document.getElementById('editImportanceVal').textContent = e.target.value;
        });

        // Enter key to add task
        document.getElementById('taskName').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTask();
            }
        });

        // Enter key in edit modal
        document.getElementById('editTaskName').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.saveEdit();
            }
        });

        // Search input
        document.getElementById('searchInput').addEventListener('input', () => {
            this.renderAll();
        });

        // Close modal on backdrop click
        document.getElementById('editModal').addEventListener('click', (e) => {
            if (e.target.id === 'editModal') {
                this.closeModal();
            }
        });

        // Escape key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && document.getElementById('editModal').classList.contains('active')) {
                this.closeModal();
            }
        });
    },

    // Load tasks from storage
    async loadTasks() {
        try {
            const result = await window.storage.get('priorityflow-tasks');
            if (result && result.value) {
                this.tasks = JSON.parse(result.value);
                this.renderAll();
            }
        } catch (e) {
            console.log('No saved tasks found, starting fresh');
        }
    },

    // Save tasks to storage
    async saveTasks() {
        try {
            await window.storage.set('priorityflow-tasks', JSON.stringify(this.tasks));
        } catch (e) {
            console.error('Failed to save tasks:', e);
            this.showNotification('Failed to save tasks', 'error');
        }
    },

    // Add new task
    addTask() {
        const nameInput = document.getElementById('taskName');
        const name = nameInput.value.trim();

        if (!name) {
            nameInput.style.borderColor = 'var(--danger)';
            setTimeout(() => {
                nameInput.style.borderColor = '';
            }, 500);
            return;
        }

        const task = {
            id: Date.now(),
            name: name,
            urgency: parseInt(document.getElementById('urgency').value),
            importance: parseInt(document.getElementById('importance').value),
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.tasks.push(task);
        nameInput.value = '';
        
        // Reset sliders
        document.getElementById('urgency').value = 3;
        document.getElementById('importance').value = 3;
        document.getElementById('urgencyVal').textContent = 3;
        document.getElementById('importanceVal').textContent = 3;

        nameInput.focus();
        
        this.saveTasks();
        this.renderAll();
        this.showNotification('Task added successfully!', 'success');
    },

    // Get quadrant for a task
    getQuadrant(task) {
        const isUrgent = task.urgency >= 3;
        const isImportant = task.importance >= 3;

        if (isUrgent && isImportant) return 'q1';
        if (!isUrgent && isImportant) return 'q2';
        if (isUrgent && !isImportant) return 'q3';
        return 'q4';
    },

    // Render all tasks and stats
    renderAll() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();

        // Clear all quadrant lists
        ['q1', 'q2', 'q3', 'q4'].forEach(q => {
            const list = document.getElementById(`list${q.toUpperCase()}`);
            list.innerHTML = '';
        });

        // Filter tasks by search term
        let filteredTasks = this.tasks.filter(task =>
            task.name.toLowerCase().includes(searchTerm)
        );

        // Filter by selected quadrant
        if (this.currentFilter !== 'all') {
            filteredTasks = filteredTasks.filter(task =>
                this.getQuadrant(task) === this.currentFilter
            );
        }

        // Group tasks by quadrant
        const grouped = { q1: [], q2: [], q3: [], q4: [] };
        filteredTasks.forEach(task => {
            grouped[this.getQuadrant(task)].push(task);
        });

        // Render each quadrant
        Object.keys(grouped).forEach(quadrant => {
            const list = document.getElementById(`list${quadrant.toUpperCase()}`);
            const badge = document.getElementById(`badge${quadrant.toUpperCase()}`);
            const tasks = grouped[quadrant];

            // Update badge count
            badge.textContent = tasks.length;

            // Render tasks or empty state
            if (tasks.length === 0) {
                list.innerHTML = this.getEmptyStateHTML(quadrant);
            } else {
                tasks.forEach(task => {
                    const card = this.createTaskCard(task);
                    list.appendChild(card);
                });
            }
        });

        this.updateStats();
    },

    // Get empty state HTML for quadrant
    getEmptyStateHTML(quadrant) {
        const messages = {
            q1: 'No urgent & important tasks',
            q2: 'No important tasks to schedule',
            q3: 'No tasks to delegate',
            q4: 'No low-priority tasks'
        };
        return `<div class="empty-state">${messages[quadrant]}</div>`;
    },

    // Create task card element
    createTaskCard(task) {
        const card = document.createElement('div');
        card.className = 'task-card';
        card.innerHTML = `
            <div class="task-header">
                <div class="task-name">${this.escapeHtml(task.name)}</div>
                <div class="task-actions">
                    <button 
                        class="task-action-btn" 
                        onclick="app.editTask(${task.id})" 
                        title="Edit task"
                        aria-label="Edit task"
                    >
                        ✏️
                    </button>
                    <button 
                        class="task-action-btn" 
                        onclick="app.toggleComplete(${task.id})" 
                        title="${task.completed ? 'Mark incomplete' : 'Mark complete'}"
                        aria-label="${task.completed ? 'Mark incomplete' : 'Mark complete'}"
                    >
                        ${task.completed ? '✅' : '⭕'}
                    </button>
                    <button 
                        class="task-action-btn" 
                        onclick="app.deleteTask(${task.id})" 
                        title="Delete task"
                        aria-label="Delete task"
                    >
                        🗑️
                    </button>
                </div>
            </div>
            <div class="task-meta">
                <span class="task-tag">U: ${task.urgency}</span>
                <span class="task-tag">I: ${task.importance}</span>
                ${task.completed ? '<span class="task-tag">✅ Done</span>' : ''}
            </div>
        `;
        return card;
    },

    // Edit task
    editTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (!task) return;

        this.editingTaskId = id;
        
        document.getElementById('editTaskName').value = task.name;
        document.getElementById('editUrgency').value = task.urgency;
        document.getElementById('editImportance').value = task.importance;
        document.getElementById('editUrgencyVal').textContent = task.urgency;
        document.getElementById('editImportanceVal').textContent = task.importance;
        
        document.getElementById('editModal').classList.add('active');
        document.getElementById('editTaskName').focus();
    },

    // Save edited task
    saveEdit() {
        const task = this.tasks.find(t => t.id === this.editingTaskId);
        if (!task) return;

        const newName = document.getElementById('editTaskName').value.trim();
        if (!newName) {
            document.getElementById('editTaskName').style.borderColor = 'var(--danger)';
            return;
        }

        task.name = newName;
        task.urgency = parseInt(document.getElementById('editUrgency').value);
        task.importance = parseInt(document.getElementById('editImportance').value);

        this.closeModal();
        this.saveTasks();
        this.renderAll();
        this.showNotification('Task updated successfully!', 'success');
    },

    // Close modal
    closeModal() {
        document.getElementById('editModal').classList.remove('active');
        this.editingTaskId = null;
    },

    // Toggle task completion
    toggleComplete(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.renderAll();
            this.showNotification(
                task.completed ? 'Task completed! 🎉' : 'Task marked incomplete',
                'success'
            );
        }
    },

    // Delete task
    deleteTask(id) {
        if (confirm('Are you sure you want to delete this task?')) {
            this.tasks = this.tasks.filter(t => t.id !== id);
            this.saveTasks();
            this.renderAll();
            this.showNotification('Task deleted', 'success');
        }
    },

    // Filter by quadrant
    filterQuadrant(quadrant) {
        this.currentFilter = quadrant;

        // Update button states
        ['filterAll', 'filterQ1', 'filterQ2', 'filterQ3'].forEach(id => {
            document.getElementById(id).classList.remove('active');
        });

        const btnId = quadrant === 'all' ? 'filterAll' : `filter${quadrant.toUpperCase()}`;
        document.getElementById(btnId).classList.add('active');

        this.renderAll();
    },

    // Update statistics
    updateStats() {
        const total = this.tasks.length;
        const q1Count = this.tasks.filter(t => this.getQuadrant(t) === 'q1').length;
        const q2Count = this.tasks.filter(t => this.getQuadrant(t) === 'q2').length;
        const completed = this.tasks.filter(t => t.completed).length;
        const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

        document.getElementById('statTotal').textContent = total;
        document.getElementById('statQ1').textContent = q1Count;
        document.getElementById('statQ2').textContent = q2Count;
        document.getElementById('statComplete').textContent = completionRate + '%';
    },

    // Export data as JSON
    exportData() {
        if (this.tasks.length === 0) {
            alert('No tasks to export!');
            return;
        }

        const data = JSON.stringify(this.tasks, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `priorityflow-tasks-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        this.showNotification('Tasks exported successfully!', 'success');
    },

    // Import data from JSON file
    importData() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const importedTasks = JSON.parse(event.target.result);
                    
                    if (!Array.isArray(importedTasks)) {
                        throw new Error('Invalid file format');
                    }

                    // Validate task structure
                    const validTasks = importedTasks.filter(task => 
                        task.name && 
                        typeof task.urgency === 'number' && 
                        typeof task.importance === 'number'
                    );

                    if (validTasks.length === 0) {
                        throw new Error('No valid tasks found');
                    }

                    if (confirm(`Import ${validTasks.length} tasks? This will replace your current tasks.`)) {
                        this.tasks = validTasks;
                        this.saveTasks();
                        this.renderAll();
                        this.showNotification(`${validTasks.length} tasks imported successfully!`, 'success');
                    }
                } catch (err) {
                    alert('Error importing file: ' + err.message);
                }
            };
            
            reader.readAsText(file);
        };
        
        input.click();
    },

    // Clear all tasks
    clearAll() {
        if (this.tasks.length === 0) {
            alert('No tasks to clear!');
            return;
        }

        if (confirm('Are you sure you want to delete ALL tasks? This cannot be undone!')) {
            this.tasks = [];
            this.saveTasks();
            this.renderAll();
            this.showNotification('All tasks cleared', 'success');
        }
    },

    // Show notification (simple console log for now)
    showNotification(message, type = 'info') {
        console.log(`[${type.toUpperCase()}] ${message}`);
        // Could be expanded to show toast notifications in the UI
    },

    // Escape HTML to prevent XSS
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => app.init());
} else {
    app.init();
}