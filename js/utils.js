// utils.js
// Funções auxiliares reutilizáveis

export function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

export function showToast(message, type = 'success', duration = 2000) {
    const existingToast = document.getElementById('dynamic-toast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.id = 'dynamic-toast';
    toast.className = `toast-notification ${type === 'error' ? 'toast-error' : ''}`;
    const icon = type === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle';
    toast.innerHTML = `<i class="fas ${icon}"></i><span>${escapeHtml(message)}</span>`;

    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

export async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        showToast('Comando copiado com sucesso!', 'success');
        return true;
    } catch (err) {
        console.error('Erro ao copiar:', err);
        showToast('Erro ao copiar comando', 'error');
        return false;
    }
}

export function debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

export function generateUniqueId(prefix = 'id') {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function filterCommands(commands, searchTerm, category) {
    return commands.filter(cmd => {
        const matchesCategory = category === "all" || cmd.category === category;
        const matchesSearch = searchTerm === "" ||
            cmd.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            cmd.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
            cmd.cmd.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (cmd.tags && cmd.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())));
        return matchesCategory && matchesSearch;
    });
}

export function getCategoryIcon(category) {
    const icons = {
        "Git": "fa-code-branch",
        "Docker": "fa-docker",
        "Kubernetes": "fa-cubes",
        "NPM": "fa-npm",
        "Database": "fa-database",
        "Linux": "fa-linux",
        "CI/CD": "fa-sync-alt",
        "Performance": "fa-chart-line",
        "Architecture": "fa-project-diagram",
        "Security": "fa-shield-alt"
    };
    return icons[category] || "fa-terminal";
}

export function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Erro ao salvar:', error);
        return false;
    }
}

export function getFromLocalStorage(key, defaultValue = null) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    } catch (error) {
        console.error('Erro ao recuperar:', error);
        return defaultValue;
    }
}