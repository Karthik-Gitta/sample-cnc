/**
 * COOKIES AND CREAM (CNC) - CLEAN & ELEGANT MENU CONTROLLER
 * Handles category filtering, instant search, and Veg / Non-Veg toggles.
 */

document.addEventListener('DOMContentLoaded', function () {
    initMenuRenderer();
});

let currentCategory = 'all';
let currentDiet = 'all';
let currentSearchQuery = '';

function createMenuTile(item) {
    const tile = document.createElement('article');
    tile.className = 'menu-item-tile';
    tile.setAttribute('data-id', item.id);
    tile.setAttribute('data-category', item.category);

    const topRow = document.createElement('div');
    topRow.className = 'menu-item-tile-top';

    const leftBox = document.createElement('div');
    leftBox.className = 'menu-item-tile-left';

    const dietBox = document.createElement('span');
    const dietInner = document.createElement('span');
    if (item.isVeg) {
        dietBox.className = 'diet-symbol-box veg';
        dietBox.setAttribute('title', 'Vegetarian');
        dietInner.className = 'diet-symbol-circle';
    } else {
        dietBox.className = 'diet-symbol-box non-veg';
        dietBox.setAttribute('title', 'Non-Vegetarian');
        dietInner.className = 'diet-symbol-triangle';
    }
    dietBox.appendChild(dietInner);

    const infoBox = document.createElement('div');
    infoBox.className = 'menu-item-tile-info';

    const nameEl = document.createElement('h3');
    nameEl.className = 'menu-item-tile-name';
    nameEl.textContent = item.name;

    const categoryEl = document.createElement('span');
    categoryEl.className = 'menu-item-tile-category';
    categoryEl.textContent = item.categoryName;

    infoBox.appendChild(nameEl);
    infoBox.appendChild(categoryEl);

    leftBox.appendChild(dietBox);
    leftBox.appendChild(infoBox);

    const priceEl = document.createElement('div');
    priceEl.className = 'menu-item-tile-price';
    priceEl.textContent = `\u20B9${item.price.toFixed(2)}`;

    topRow.appendChild(leftBox);
    topRow.appendChild(priceEl);
    tile.appendChild(topRow);

    return tile;
}

function initMenuRenderer() {
    const categoryPillsContainer = document.getElementById('categoryPillsContainer');
    const menuGrid = document.getElementById('menuGrid');
    const searchInput = document.getElementById('menuSearchInput');
    const dietFilterBtns = document.querySelectorAll('.diet-filter-btn');
    const itemCountEl = document.getElementById('menuItemCount');

    if (!menuGrid) {
        return;
    }

    if (categoryPillsContainer && typeof MENU_CATEGORIES !== 'undefined') {
        while (categoryPillsContainer.firstChild) {
            categoryPillsContainer.removeChild(categoryPillsContainer.firstChild);
        }

        for (const cat of MENU_CATEGORIES) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = cat.id === currentCategory ? 'category-pill active' : 'category-pill';
            btn.setAttribute('data-category', cat.id);

            const icon = document.createElement('i');
            icon.className = `fa-solid ${cat.icon}`;

            const label = document.createElement('span');
            label.textContent = cat.name;

            btn.appendChild(icon);
            btn.appendChild(label);
            categoryPillsContainer.appendChild(btn);

            btn.addEventListener('click', function () {
                const allPills = categoryPillsContainer.querySelectorAll('.category-pill');
                for (const p of allPills) {
                    p.classList.remove('active');
                }
                btn.classList.add('active');
                currentCategory = btn.getAttribute('data-category');
                renderFilteredItems();
            });
        }
    }

    for (const btn of dietFilterBtns) {
        btn.addEventListener('click', function () {
            for (const b of dietFilterBtns) {
                b.classList.remove('active');
            }
            btn.classList.add('active');
            currentDiet = btn.getAttribute('data-diet');
            renderFilteredItems();
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', function (e) {
            currentSearchQuery = e.target.value.toLowerCase().trim();
            renderFilteredItems();
        });
    }

    function renderFilteredItems() {
        if (typeof MENU_ITEMS === 'undefined') {
            return;
        }

        const filtered = [];
        for (const item of MENU_ITEMS) {
            const matchesCategory = currentCategory === 'all' || item.category === currentCategory;

            let matchesDiet = true;
            if (currentDiet === 'veg') {
                matchesDiet = item.isVeg === true;
            } else if (currentDiet === 'nonveg') {
                matchesDiet = item.isVeg === false;
            }

            let matchesSearch = true;
            if (currentSearchQuery !== '') {
                const nameMatch = item.name.toLowerCase().indexOf(currentSearchQuery) !== -1;
                const catMatch = item.categoryName.toLowerCase().indexOf(currentSearchQuery) !== -1;
                matchesSearch = nameMatch || catMatch;
            }

            if (matchesCategory && matchesDiet && matchesSearch) {
                filtered.push(item);
            }
        }

        if (itemCountEl) {
            itemCountEl.textContent = `Showing ${filtered.length} of ${MENU_ITEMS.length} items`;
        }

        while (menuGrid.firstChild) {
            menuGrid.removeChild(menuGrid.firstChild);
        }

        if (filtered.length === 0) {
            const emptyBox = document.createElement('div');
            emptyBox.className = 'empty-menu-state';

            const iconEl = document.createElement('i');
            iconEl.className = 'fa-solid fa-mug-saucer empty-menu-icon';

            const headingEl = document.createElement('h3');
            headingEl.className = 'empty-menu-title';
            headingEl.textContent = 'No matching items found';

            const descEl = document.createElement('p');
            descEl.className = 'empty-menu-desc';
            descEl.textContent = 'Try adjusting your search terms or dietary filter.';

            const resetBtn = document.createElement('button');
            resetBtn.type = 'button';
            resetBtn.id = 'resetMenuFiltersBtn';
            resetBtn.className = 'btn btn-outline-dark btn-sm';
            resetBtn.textContent = 'Reset All Filters';

            emptyBox.appendChild(iconEl);
            emptyBox.appendChild(headingEl);
            emptyBox.appendChild(descEl);
            emptyBox.appendChild(resetBtn);
            menuGrid.appendChild(emptyBox);

            resetBtn.addEventListener('click', function () {
                currentCategory = 'all';
                currentDiet = 'all';
                currentSearchQuery = '';
                if (searchInput) {
                    searchInput.value = '';
                }
                for (const b of dietFilterBtns) {
                    b.classList.toggle('active', b.getAttribute('data-diet') === 'all');
                }
                if (categoryPillsContainer) {
                    const pills = categoryPillsContainer.querySelectorAll('.category-pill');
                    for (const p of pills) {
                        p.classList.toggle('active', p.getAttribute('data-category') === 'all');
                    }
                }
                renderFilteredItems();
            });
            return;
        }

        for (const item of filtered) {
            menuGrid.appendChild(createMenuTile(item));
        }
    }

    renderFilteredItems();
}
