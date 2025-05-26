// Сама коллекция мемов
let memesData = [
    {
        id: 1,
        name: "Окак",
        description: "Новейший мем со смиренным котом в чёрном. Отправляют в качестве сарказма в ответ на шокирующие сообщения",
        category: "modern",
        year: 2025,
        image: "images/okak.jpg",
        source: "Tiktok",
        likes: 142,
        dislikes: 8
    },
    {
        id: 2,
        name: "Просто чилловый парень",
        description: "Описания не будет потому что я просто чиллгай",
        category: "modern",
        year: 2025,
        image: "images/guy.jpg",
        source: "TikTok",
        likes: 98,
        dislikes: 3
    },
    {
        id: 3,
        name: "Очень умный, поправляющий всех кот",
        description: "Эмм вообще-то это дифференциальное уравнение решается так!",
        category: "animals",
        year: 2025,
        image: "images/smart.jpg",
        source: "Tiktok",
        likes: 156,
        dislikes: 12
    },
    {
        id: 4,
        name: "Дедус в шоке",
        description: "Я после первого семестра 1 курса",
        category: "modern",
        year: 2025,
        image: "images/ded.jpg",
        source: "Concert",
        likes: 203,
        dislikes: 5
    },
    {
        id: 5,
        name: "Просящий хомяк",
        description: "Милый хомяк который просит купить ему бейбифокс",
        category: "gaming",
        year: 2020,
        image: "images/homa.jpg",
        source: "Tiktok",
        likes: 89,
        dislikes: 15
    },
    {
        id: 6,
        name: "Женщина кричит на кота",
        description: "Мем с женщиной, указывающей и кричащей на равнодушного белого кота за столом",
        category: "animals",
        year: 2019,
        image: "https://i.imgflip.com/345v97.jpg",
        source: "Реальная жизнь и интернет",
        likes: 176,
        dislikes: 7
    },
    {
        id: 7,
        name: "Миньон",
        description: "Чудеса AI-generated изображений",
        category: "modern",
        year: 2025,
        image: "images/mign.jpg",
        source: "AI",
        likes: 67,
        dislikes: 4
    },
    {
        id: 8,
        name: "Доге",
        description: "Собака породы Сиба-ину с разноцветными надписями wow, such, very, much",
        category: "animals",
        year: 2013,
        image: "images/doge.jpg",
        source: "Reddit",
        likes: 234,
        dislikes: 9
    },
    {
        id: 9,
        name: "Нельзя так просто взять и..",
        description: "Ничем не примечательный сначала кадр из фильма стал мемом",
        category: "classic",
        year: 2011,
        image: "images/nelzya.jpg",
        source: "Фильм",
        likes: 145,
        dislikes: 23
    },
    {
        id: 10,
        name: "Гига чад",
        description: "Гига чад настоящий сигмабой",
        category: "gaming",
        year: 2024,
        image: "images/giga.jpeg",
        source: "TikTok",
        likes: 78,
        dislikes: 31
    },
    {
        id: 11,
        name: "Дружко",
        description: "Вечная классика из 2к17, в своё время говорившая о фиджет-спиннерах и тд.",
        category: "classic",
        year: 2017,
        image: "images/druzhko.jpg",
        source: "Дружко как он сам",
        likes: 192,
        dislikes: 6
    },
    {
        id: 12,
        name: "Странный кот",
        description: "Мем про кота, который невзначай создает эффект зловещей долины",
        category: "modern",
        year: 2025,
        image: "images/cat.jpg",
        source: "TikTok",
        likes: 134,
        dislikes: 18
    }
];

// Состояние приложения
let currentCategory = 'all';
let currentSearchQuery = '';
let currentMemeId = null;

// DOM элементы
const memesGrid = document.getElementById('memesGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const tabButtons = document.querySelectorAll('.tab-btn');
const modal = document.getElementById('memeModal');
const closeModal = document.getElementById('closeModal');
const noResults = document.getElementById('noResults');

// Элементы модального окна
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalYear = document.getElementById('modalYear');
const modalCategory = document.getElementById('modalCategory');
const modalSource = document.getElementById('modalSource');
const likeBtn = document.getElementById('likeBtn');
const dislikeBtn = document.getElementById('dislikeBtn');
const likeCount = document.getElementById('likeCount');
const dislikeCount = document.getElementById('dislikeCount');

// Элементы формы добавления мема
const showAddForm = document.getElementById('showAddForm');
const addMemeForm = document.getElementById('addMemeForm');
const memeForm = document.getElementById('memeForm');
const cancelAdd = document.getElementById('cancelAdd');

// Элементы пасхалки
const easterEgg = document.getElementById('easterEgg');
const easterEggPopup = document.getElementById('easterEggPopup');
const closeEasterEgg = document.getElementById('closeEasterEgg');
const rageBtn = document.getElementById('rageBtn');

// Инициализация приложения
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    renderMemes();
    setupEventListeners();

    // Анимация загрузки
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
}

function setupEventListeners() {
    // Поиск мемов
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    // Очистка поиска при изменении текста
    searchInput.addEventListener('input', function() {
        if (this.value === '') {
            currentSearchQuery = '';
            renderMemes();
        }
    });

    // Навигация по категориям
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            handleCategoryChange(this.dataset.category);

            // Обновление активной вкладки
            tabButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Модальное окно
    closeModal.addEventListener('click', closeModalWindow);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModalWindow();
        }
    });

    // Кнопки лайк/дизлайк
    likeBtn.addEventListener('click', function() {
        handleRating(currentMemeId, 'like');
    });

    dislikeBtn.addEventListener('click', function() {
        handleRating(currentMemeId, 'dislike');
    });

    // Форма добавления мема
    showAddForm.addEventListener('click', function() {
        addMemeForm.style.display = addMemeForm.style.display === 'none' ? 'block' : 'none';
    });

    cancelAdd.addEventListener('click', function() {
        addMemeForm.style.display = 'none';
        memeForm.reset();
    });

    memeForm.addEventListener('submit', handleAddMeme);

    // Пасхалка
    easterEgg.addEventListener('click', showEasterEgg);
    closeEasterEgg.addEventListener('click', hideEasterEgg);
    easterEggPopup.addEventListener('click', function(e) {
        if (e.target === easterEggPopup) {
            hideEasterEgg();
        }
    });

    // Закрытие модального окна по Esc
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (modal.style.display === 'block') {
                closeModalWindow();
            }
            if (easterEggPopup.style.display === 'block') {
                hideEasterEgg();
            }
        }
    });
    rageBtn.addEventListener('click', function() {
        window.open('https://rutube.ru/video/c6cc4d620b1d4338901770a44b3e82f4/', '_blank');
    });
}

function renderMemes() {
    const filteredMemes = getFilteredMemes();

    if (filteredMemes.length === 0) {
        memesGrid.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }

    memesGrid.style.display = 'grid';
    noResults.style.display = 'none';

    memesGrid.innerHTML = filteredMemes.map(meme => `
        <div class="meme-card" data-meme-id="${meme.id}">
            <img class="meme-image" src="${meme.image}" alt="${meme.name}" loading="lazy" 
                 onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjI1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjhmOWZhIi8+CiAgPHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzY2NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk1lbSBub3QgZm91bmQ8L3RleHQ+Cjwvc3ZnPg=='">
            <div class="meme-info">
                <h3 class="meme-title">${meme.name}</h3>
                <p class="meme-description">${truncateText(meme.description, 100)}</p>
                <div class="meme-meta">
                    <span class="meme-year">${meme.year}</span>
                    <span class="meme-category">${getCategoryName(meme.category)}</span>
                </div>
                <div class="meme-rating">
                    <span class="rating-display">👍 ${meme.likes}</span>
                    <span class="rating-display">👎 ${meme.dislikes}</span>
                </div>
            </div>
        </div>
    `).join('');

    // Добавление обработчиков событий для карточек мемов
    document.querySelectorAll('.meme-card').forEach(card => {
        card.addEventListener('click', function() {
            const memeId = parseInt(this.dataset.memeId);
            openMemeModal(memeId);
        });

        // Анимация появления карточек
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';

        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, Math.random() * 300);
    });
}

function getFilteredMemes() {
    let filtered = memesData;

    // Фильтрация по категории
    if (currentCategory !== 'all') {
        filtered = filtered.filter(meme => meme.category === currentCategory);
    }

    // Фильтрация по поисковому запросу
    if (currentSearchQuery) {
        const query = currentSearchQuery.toLowerCase();
        filtered = filtered.filter(meme =>
            meme.name.toLowerCase().includes(query) ||
            meme.description.toLowerCase().includes(query) ||
            getCategoryName(meme.category).toLowerCase().includes(query) ||
            meme.source.toLowerCase().includes(query)
        );
    }
    return filtered;
}

function handleSearch() {
    currentSearchQuery = searchInput.value.trim();
    renderMemes();

    // Анимация кнопки поиска
    searchBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        searchBtn.style.transform = 'scale(1)';
    }, 150);
}

function handleCategoryChange(category) {
    currentCategory = category;
    currentSearchQuery = '';
    searchInput.value = '';
    renderMemes();
}

function openMemeModal(memeId) {
    const meme = memesData.find(m => m.id === memeId);
    if (!meme) return;

    currentMemeId = memeId;

    modalImage.src = meme.image;
    modalImage.alt = meme.name;
    modalTitle.textContent = meme.name;
    modalDescription.textContent = meme.description;
    modalYear.textContent = `Год: ${meme.year}`;
    modalCategory.textContent = `Категория: ${getCategoryName(meme.category)}`;
    modalSource.textContent = `Источник: ${meme.source}`;
    likeCount.textContent = meme.likes;
    dislikeCount.textContent = meme.dislikes;

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModalWindow() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    currentMemeId = null;
}

function handleRating(memeId, type) {
    const meme = memesData.find(m => m.id === memeId);
    if (!meme) return;

    if (type === 'like') {
        meme.likes++;
        likeCount.textContent = meme.likes;

        // Анимация кнопки лайка
        likeBtn.style.transform = 'scale(1.2)';
        likeBtn.style.background = '#00b894';
        likeBtn.style.color = 'white';

        setTimeout(() => {
            likeBtn.style.transform = 'scale(1)';
            likeBtn.style.background = '';
            likeBtn.style.color = '';
        }, 300);

    } else if (type === 'dislike') {
        meme.dislikes++;
        dislikeCount.textContent = meme.dislikes;

        // Анимация кнопки дизлайка
        dislikeBtn.style.transform = 'scale(1.2)';
        dislikeBtn.style.background = '#e17055';
        dislikeBtn.style.color = 'white';

        setTimeout(() => {
            dislikeBtn.style.transform = 'scale(1)';
            dislikeBtn.style.background = '';
            dislikeBtn.style.color = '';
        }, 300);
    }
    // Обновление отображения рейтинга в сетке
    renderMemes();
}

function handleAddMeme(e) {
    e.preventDefault();
    new FormData(e.target);
    const newMeme = {
        id: Date.now(), // Простой способ генерации уникального ID
        name: document.getElementById('memeName').value.trim(),
        description: document.getElementById('memeDescription').value.trim(),
        category: document.getElementById('memeCategory').value,
        year: parseInt(document.getElementById('memeYear').value),
        image: document.getElementById('memeImage').value.trim(),
        source: document.getElementById('memeSource').value.trim() || 'Пользователь',
        likes: 0,
        dislikes: 0
    };

    // Валидация данных
    if (!newMeme.name || !newMeme.description || !newMeme.image) {
        alert('Пожалуйста, заполните все обязательные поля!');
        return;
    }

    // Проверка URL изображения
    if (!isValidUrl(newMeme.image)) {
        alert('Пожалуйста, введите корректный URL изображения!');
        return;
    }

    memesData.push(newMeme);

    // Закрытие формы и очистка
    addMemeForm.style.display = 'none';
    memeForm.reset();

    // Переход к категории добавленного мема
    currentCategory = newMeme.category;
    currentSearchQuery = '';
    searchInput.value = '';

    // Обновление активной вкладки
    tabButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === newMeme.category) {
            btn.classList.add('active');
        }
    });

    renderMemes();

    // Уведомление об успешном добавлении
    showNotification('Мем успешно добавлен! 🎉');
}

function showEasterEgg() {
    easterEggPopup.style.display = 'block';

    // Случайное сообщение для пасхалки
    easterEggPopup.querySelector('p').textContent = [
        '🎉 На вас нападает крокодило-бомбардилло и его приспешники балерина-капучина и тутун-сахур!!! 🎉',
    ];
}

function hideEasterEgg() {
    easterEggPopup.style.display = 'none';
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #00b894;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        font-weight: 600;
        animation: slideInRight 0.3s ease-out;
    `;

    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Вспомогательные функции
function getCategoryName(category) {
    const categories = {
        'classic': 'Классические',
        'gaming': 'Gaming',
        'animals': 'Животные',
        'modern': 'Современные'
    };
    return categories[category] || category;
}

function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...';
}

function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

// Добавление CSS анимаций для уведомлений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
    
    .meme-card {
        transition: all 0.3s ease;
    }
    
    .meme-card:hover .meme-image {
        overflow: hidden;
    }
`;
document.head.appendChild(style);
