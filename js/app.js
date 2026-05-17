// app.js
import { commands, categories } from './commands.js';
import {
    escapeHtml,
    showToast,
    copyToClipboard,
    debounce,
    filterCommands as filterCommandsUtil,
    getCategoryIcon,
    generateUniqueId,
    saveToLocalStorage,
    getFromLocalStorage
} from './utils.js';

let currentCategory = "all";
let searchTerm = "";

let commandsContainer;
let searchInput;
let statsContainer;
let filterButtonsContainer;

document.addEventListener('DOMContentLoaded', () => {
    commandsContainer = document.getElementById('commandsContainer');
    searchInput = document.getElementById('searchInput');
    statsContainer = document.getElementById('statsContainer');
    filterButtonsContainer = document.getElementById('filterButtons');

    if (!commandsContainer) {
        console.error('Elemento commandsContainer não encontrado');
        return;
    }

    const savedSearch = getFromLocalStorage('devSearch', '');
    if (savedSearch && searchInput) {
        searchInput.value = savedSearch;
        searchTerm = savedSearch;
    }

    const savedCategory = getFromLocalStorage('devCategory', 'all');
    currentCategory = savedCategory;

    renderStats();
    renderFilterButtons();
    renderCommands();
    setupEventListeners();
});

function setupEventListeners() {
    if (searchInput) {
        const debouncedSearch = debounce((e) => {
            searchTerm = e.target.value;
            saveToLocalStorage('devSearch', searchTerm);
            renderCommands();
        }, 300);
        searchInput.addEventListener('input', debouncedSearch);
    }
}

function renderFilterButtons() {
    if (!filterButtonsContainer) return;

    const buttons = [
        { category: "all", label: "Todos" },
        ...categories.map(cat => ({ category: cat, label: cat }))
    ];

    filterButtonsContainer.innerHTML = buttons.map(btn => `
        <button class="filter-btn ${currentCategory === btn.category ? 'active' : ''}" 
                data-category="${btn.category}">
            ${btn.label}
        </button>
    `).join('');

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            saveToLocalStorage('devCategory', currentCategory);
            renderCommands();
        });
    });
}

function renderStats() {
    if (!statsContainer) return;

    const totalCommands = commands.length;
    const categoriesCount = categories.length;
    const gitCount = commands.filter(c => c.category === "Git").length;
    const dockerCount = commands.filter(c => c.category === "Docker").length;

    statsContainer.innerHTML = `
        <div class="stat-card">
            <div class="stat-number">${totalCommands}</div>
            <div class="stat-label">Ferramentas</div>
        </div>
        <div class="stat-card">
            <div class="stat-number">${categoriesCount}</div>
            <div class="stat-label">Categorias</div>
        </div>
        <div class="stat-card">
            <div class="stat-number">${gitCount}</div>
            <div class="stat-label">Comandos Git</div>
        </div>
        <div class="stat-card">
            <div class="stat-number">${dockerCount}</div>
            <div class="stat-label">Comandos Docker</div>
        </div>
    `;
}

function filterCommands() {
    return filterCommandsUtil(commands, searchTerm, currentCategory);
}

function renderCommands() {
    if (!commandsContainer) return;

    const filteredCommands = filterCommands();

    if (filteredCommands.length === 0) {
        commandsContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <h3>Nenhum comando encontrado</h3>
                <p>Tente buscar por outro termo ou categoria</p>
            </div>
        `;
        return;
    }

    commandsContainer.innerHTML = filteredCommands.map((cmd, index) => {
        const icon = getCategoryIcon(cmd.category);
        const uniqueId = generateUniqueId('cmd');
        const tagsHtml = cmd.tags ? `
            <div class="command-tags">
                ${cmd.tags.map(tag => `<span class="tag">#${escapeHtml(tag)}</span>`).join('')}
            </div>
        ` : '';

        return `
            <div class="command-card" data-category="${cmd.category}">
                <div class="command-header">
                    <div class="command-title">
                        <i class="fab ${icon}"></i>
                        <span>${escapeHtml(cmd.title)}</span>
                    </div>
                    <span class="command-category">
                        <i class="fas fa-tag"></i> ${cmd.category}
                    </span>
                </div>
                <div class="command-desc">
                    ${escapeHtml(cmd.desc)}
                </div>
                <div class="command-code">
                    <pre><code id="${uniqueId}">${escapeHtml(cmd.cmd)}</code></pre>
                    <button class="copy-btn" data-cmd-id="${uniqueId}">
                        <i class="fas fa-copy"></i> Copiar
                    </button>
                </div>
                ${tagsHtml}
            </div>
        `;
    }).join('');

    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const cmdId = btn.dataset.cmdId;
            const codeElement = document.getElementById(cmdId);
            if (codeElement) {
                await copyToClipboard(codeElement.innerText);
            }
        });
    });
}