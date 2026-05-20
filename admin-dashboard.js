document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';
    if (!isLoggedIn) {
        window.location.href = 'admin-login.html';
        return;
    }

    // Logout functionality
    const logoutButton = document.getElementById('logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', function() {
            localStorage.removeItem('adminLoggedIn');
            window.location.href = 'admin-login.html';
        });
    }

    // Load existing content
    loadContent();

    // Add event listeners for forms
    setupFormListeners();
});

// Load existing content from localStorage
function loadContent() {
    const concerts = JSON.parse(localStorage.getItem('concerts') || '[]');
    const news = JSON.parse(localStorage.getItem('news') || '[]');
    const gallery = JSON.parse(localStorage.getItem('gallery') || '[]');

    displayContent('concerts-list', concerts);
    displayContent('news-list', news);
    displayContent('gallery-list', gallery);
}

// Display content in the respective lists
function displayContent(listId, items) {
    const list = document.getElementById(listId);
    if (!list) return;

    list.innerHTML = '';
    items.forEach((item, index) => {
        const listItem = document.createElement('div');
        listItem.className = 'admin-list-item';
        
        let title = item.title || item.date;
        let description = item.description || item.content || '';
        
        listItem.innerHTML = `
            <div>
                <strong>${title}</strong>
                ${description ? `<p>${description.substring(0, 50)}...</p>` : ''}
            </div>
            <button onclick="deleteItem('${listId}', ${index})">Verwijderen</button>
        `;
        list.appendChild(listItem);
    });
}

// Delete item from list
function deleteItem(listId, index) {
    const type = listId.split('-')[0];
    const items = JSON.parse(localStorage.getItem(type) || '[]');
    items.splice(index, 1);
    localStorage.setItem(type, JSON.stringify(items));
    displayContent(listId, items);
}

// Setup form listeners
function setupFormListeners() {
    // Concerts form
    const concertsForm = document.getElementById('concert-form');
    if (concertsForm) {
        concertsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const concerts = JSON.parse(localStorage.getItem('concerts') || '[]');
            const fileInput = document.getElementById('concert-image');
            const file = fileInput.files[0];
            
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    concerts.push({
                        title: document.getElementById('concert-title').value,
                        date: document.getElementById('concert-date').value,
                        location: document.getElementById('concert-location').value,
                        description: document.getElementById('concert-description').value,
                        image: e.target.result
                    });
                    localStorage.setItem('concerts', JSON.stringify(concerts));
                    displayContent('concerts-list', concerts);
                    concertsForm.reset();
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // News form
    const newsForm = document.getElementById('news-form');
    if (newsForm) {
        newsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const news = JSON.parse(localStorage.getItem('news') || '[]');
            news.push({
                title: document.getElementById('news-title').value,
                date: document.getElementById('news-date').value,
                content: document.getElementById('news-content').value
            });
            localStorage.setItem('news', JSON.stringify(news));
            displayContent('news-list', news);
            newsForm.reset();
        });
    }

    // Gallery form
    const galleryForm = document.getElementById('gallery-form');
    if (galleryForm) {
        galleryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const gallery = JSON.parse(localStorage.getItem('gallery') || '[]');
            const fileInput = document.getElementById('gallery-image');
            const file = fileInput.files[0];
            
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    gallery.push({
                        title: document.getElementById('gallery-title').value,
                        year: document.getElementById('gallery-year').value,
                        description: document.getElementById('gallery-description').value,
                        image: e.target.result
                    });
                    localStorage.setItem('gallery', JSON.stringify(gallery));
                    displayContent('gallery-list', gallery);
                    galleryForm.reset();
                };
                reader.readAsDataURL(file);
            }
        });
    }
} 