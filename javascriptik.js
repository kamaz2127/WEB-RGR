// Коментар: Логіка динамічної стрічки новин [cite: 322]
const news = [
    "✨ Альбом 'Short n' Sweet' очолив Billboard 200!",
    "👗 Новий образ від Versace для шоу в Нью-Йорку вже на сайті!",
    "🎤 Додано нові дати європейського туру на 2025 рік.",
    "☕ Сингл 'Espresso' отримав платиновий статус."
];

let currentIndex = 0;
const tickerElement = document.getElementById('news-ticker');

function updateNews() {
    // Плавна зміна тексту через прозорість
    tickerElement.style.opacity = 0;
    
    setTimeout(() => {
        tickerElement.innerHTML = news[currentIndex];
        tickerElement.style.opacity = 1;
        currentIndex = (currentIndex + 1) % news.length;
    }, 500);
}

// Оновлювати новини кожні 4 секунди
setInterval(updateNews, 4000);
updateNews(); // Перший запуск


