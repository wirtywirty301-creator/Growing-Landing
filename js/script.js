// Лабораторная работа №14. JSON, Storage, таймеры и асинхронность.

// Данные и вывод страницы из лабораторной №10.
const developer = {
    name: "Иван",
    position: "Frontend Developer",
    projectCount: 3,
    monthsLearning: 6,
    isAvailable: true,
    contacts: {
        email: "ivan.student@example.com",
        city: "Бишкек"
    },
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
    services: [
        {
            icon: "◈",
            title: "Современные лендинги",
            description: "Простые одностраничные сайты с понятной структурой."
        },
        {
            icon: "▦",
            title: "Адаптивная вёрстка",
            description: "Страницы для телефона, планшета и компьютера."
        },
        {
            icon: "⌘",
            title: "Интерактивность",
            description: "Кнопки, формы и динамические элементы на JavaScript."
        },
        {
            icon: "⚙",
            title: "Веб-приложения",
            description: "Небольшие интерактивные приложения для браузера."
        }
    ]
};

function createSkillTag(skill) {
    const tag = document.createElement("span");
    tag.classList.add("skill-tag");
    tag.textContent = skill;
    return tag;
}

function renderSkills(skills) {
    const skillsList = document.querySelector("#skills-list");
    skillsList.replaceChildren();

    for (const skill of skills) {
        skillsList.appendChild(createSkillTag(skill));
    }
}

function createServiceCard(service, index) {
    const card = document.createElement("article");
    const icon = document.createElement("span");
    const number = document.createElement("span");
    const title = document.createElement("h3");
    const description = document.createElement("p");
    const arrow = document.createElement("span");

    card.classList.add("service-card");
    icon.classList.add("service-icon");
    number.classList.add("card-number");
    arrow.classList.add("card-arrow");

    icon.textContent = service.icon;
    number.textContent = String(index + 1).padStart(2, "0");
    title.textContent = service.title;
    description.textContent = service.description;
    arrow.textContent = "↗";

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(arrow);

    // ЛР13, задание 14. Значение совпадает с option услуги.
    const orderButton = document.createElement("button");
    orderButton.type = "button";
    orderButton.classList.add("button", "order-button");
    orderButton.textContent = "Заказать";
    orderButton.dataset.service = String(index + 1);
    orderButton.addEventListener("click", () => {
        if (sending) return;
        const serviceSelect = document.querySelector("#contact-service");
        serviceSelect.value = orderButton.dataset.service;
        const message = document.querySelector("#contact-message"); 
        message.value = `Здравствуйте! Хочу заказать услугу «${serviceSelect.selectedOptions[0].textContent}». Подскажите стоимость и сроки выполнения.`;
        message.dispatchEvent(new Event("input", { bubbles: true }));
        document.querySelector("#contact-form").scrollIntoView({ behavior: "smooth" });
        document.querySelector("#contact-name").focus({ preventScroll: true });
    });
    card.appendChild(orderButton);
    return card;
}

function renderServices(services) {
    const servicesList = document.querySelector("#services-list");
    servicesList.replaceChildren();

    for (let index = 0; index < services.length; index++) {
        servicesList.appendChild(createServiceCard(services[index], index));
    }
}

renderSkills(developer.skills);
renderServices(developer.services);

document.querySelector("#skills-count").textContent = developer.skills.length;
document.querySelector("#stat-skills").textContent = developer.skills.length;
document.querySelector("#developer-name").textContent = "Привет! Я " + developer.name + " 👋";
document.querySelector("#developer-position").textContent = developer.position;
document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;
document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent = developer.monthsLearning;
document.querySelector("#developer-availability").textContent = developer.isAvailable
    ? "Открыт к новым проектам"
    : "Сейчас не принимаю проекты";

// Задание 01. Подключение — defer в index.html
// defer — запуск после разбора HTML.

// ЛР14, задание 03. Тема восстанавливается после перезагрузки.
const themeBtn = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");

function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    themeIcon.textContent = dark ? "☀" : "☾";
    themeBtn.setAttribute("aria-pressed", String(dark));
    themeBtn.setAttribute("aria-label", dark ? "Включить светлую тему" : "Включить тёмную тему");
}

applyTheme(localStorage.getItem("theme") === "dark");
themeBtn.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");
    applyTheme(dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
});

// Задание 06. Находим все вопросы
// querySelectorAll — NodeList; for...of перебирает его элементы.
const questions = document.querySelectorAll(".faq-question");
console.log("Вопросов FAQ:", questions.length);

for (const question of questions) {
    console.log("Вопрос FAQ:", question.textContent.trim());
}

// Задание 07. Разметка FAQ — кнопки и id в index.html
// aria-controls совпадает с id ответа; aria-expanded — открыт ли ответ.

// Задание 08. Открытие и закрытие
for (const button of questions) {
    button.addEventListener("click", () => {
        const currentItem = button.closest(".faq-item");
        // closest — ближайший родитель; wasActive — был ли ответ открыт.
        const wasActive = currentItem.classList.contains("active");

        closeAllQuestions();

        if (!wasActive) {
            // ! — «не»: открываем, если раньше был закрыт.
            currentItem.classList.add("active");
            setQuestionState(button, true);
        }
    });
}

// Задание 09. Закрываем остальные ответы
function closeAllQuestions() {
    // Убираем active у всех ответов перед открытием выбранного.
    for (const question of questions) {
        const item = question.closest(".faq-item");
        item.classList.remove("active");
        setQuestionState(question, false);
    }
}

// Задание 10. Значки и aria-expanded
function setQuestionState(button, isOpen) {
    // isOpen: true — открыт, false — закрыт.
    button.setAttribute("aria-expanded", String(isOpen));
    button.querySelector(".faq-sign").textContent = isOpen ? "−" : "+";
}

// Задание 11. Данные отзывов
const reviews = [
    {
        text: "Понятная структура страницы и аккуратный адаптивный дизайн.",
        author: "Учебный отзыв — Анна",
        rating: 5
    },
    {
        text: "Удобно, что информация разделена на небольшие блоки.",
        author: "Учебный отзыв — Максим",
        rating: 4
    },
    {
        text: "Интерактивные элементы делают проект интереснее.",
        author: "Учебный отзыв — Елена",
        rating: 5
    }
];

let currentIndex = 0;
// Индексы отзывов: 0, 1, 2.
console.log("Первый учебный отзыв:", reviews[currentIndex]);

// Задание 12. Вывод текущего отзыва
const reviewText = document.querySelector(".review-text");
const reviewAuthor = document.querySelector(".review-author");
const reviewRating = document.querySelector(".review-rating");
const reviewCounter = document.querySelector(".review-counter");
function renderSlide() {
    // textContent — текст; repeat — повтор символа; padStart — ноль перед числом.
    const review = reviews[currentIndex];
    reviewText.textContent = review.text;
    reviewAuthor.textContent = review.author;
    reviewRating.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    reviewCounter.textContent =
        String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
}

// Задание 13. Следующий отзыв
function nextSlide() {
    // % возвращает к началу: 0 → 1 → 2 → 0.
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

// Задание 14. Предыдущий отзыв
function prevSlide() {
    // + reviews.length защищает от отрицательного индекса.
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

// Задание 15. Кнопки и запуск слайдера   
const prevButton = document.querySelector(".slider-prev");
const nextButton = document.querySelector(".slider-next");

prevButton.addEventListener("click", prevSlide);
// Имя без () — вызов при клике; renderSlide() ниже — сразу.
nextButton.addEventListener("click", nextSlide);
renderSlide();

// Лабораторная №12. Задание 01. Массив проектов.
const projects = [
    {
        id: 1,
        title: "Кофейня",
        description: "Лендинг небольшой кофейни.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 5,
        year: 2024,
        image: "images/project-01.svg"
    },

    {
        id: 2,
        title: "Фотограф",
        description: "Портфолио фотографа.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "images/project-02.svg"
    },

    {
        id: 3,
        title: "Курсы",
        description: "Страница учебных курсов.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 3,
        year: 2023,
        image: "images/project-03.svg"
    },

    {
        id: 4,
        title: "Путешествия",
        description: "Лендинг туристического клуба.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/project-04.svg"
    },

    {
        id: 5,
        title: "Книги",
        description: "Учебный каталог книг.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2024,
        image: "images/project-05.svg"
    },

    {
        id: 6,
        title: "Техника",
        description: "Магазин электроники.",
        category: "shop",
        technologies: ["React", "CSS"],
        rating: 5,
        year: 2026,
        image: "images/project-06.svg"
    },

    {
        id: 7,
        title: "Одежда",
        description: "Каталог повседневной одежды.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 3,
        year: 2023,
        image: "images/project-07.svg"
    },

    {
        id: 8,
        title: "Цветы",
        description: "Магазин букетов.",
        category: "shop",
        technologies: ["React", "JavaScript", "CSS"],
        rating: 4,
        year: 2025,
        image: "images/project-08.svg"
    },

    {
        id: 9,
        title: "Задачи",
        description: "Список повседневных дел.",
        category: "app",
        technologies: ["React", "JavaScript", "CSS"],
        rating: 5,
        year: 2026,
        image: "images/project-09.svg"
    },

    {
        id: 10,
        title: "Погода",
        description: "Учебный интерфейс прогноза погоды.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "images/project-10.svg"
    },

    {
        id: 11,
        title: "Расходы",
        description: "Приложение для учёта расходов.",
        category: "app",
        technologies: ["React", "CSS"],
        rating: 3,
        year: 2024,
        image: "images/project-11.svg"
    },

    {
        id: 12,
        title: "Таймер",
        description: "Таймер для учёбы и отдыха.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2023,
        image: "images/project-12.svg"
    }
];

// ЛР14, задание 01. JSON-строка и восстановленный массив.
const jsonProjects = JSON.stringify(projects);
const restored = JSON.parse(jsonProjects);
console.log("JSON:", typeof jsonProjects, "Массив:", typeof restored,
    "Проектов:", projects.length, restored.length);

// Повреждённый JSON не останавливает страницу.
function readJSON(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key) ?? "null") ?? fallback;
    } catch {
        return fallback;
    }
}

// ЛР14, задание 07. Сохраняем только существующие ID.
const savedFavorites = readJSON("favorites", []);
let favorites = Array.isArray(savedFavorites)
    ? [...new Set(savedFavorites.filter(id => projects.some(project => project.id === id)))]
    : [];

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem("favorites", JSON.stringify(favorites));
    updateProjects();
}

// ЛР14, задание 08. Избранное работает вместе с остальными фильтрами.
let onlyFavorites = false;
function filterFavorites(items) {
    return onlyFavorites
        ? items.filter(project => favorites.includes(project.id))
        : items;
}

// Задание 02. Разметка портфолио — index.html, section id="projects".
// Задание 03. Оформление портфолио — css/styles.css, блок «ЛР12, задание 03».

// Задание 04. map создаёт массив названий.
const projectTitles = projects.map(project => project.title);
console.log("Названия проектов:", projectTitles);

// Задание 05. find возвращает объект или undefined.
const foundProject = projects.find(project => project.id === 1);
console.log("Проект по ID 1:", foundProject);
const missingProject = projects.find(project => project.id === 99);
console.log("Проект по ID 99:", missingProject);
if (missingProject) {
    console.log(missingProject.title);
} else {
    console.log("Проект не найден");
}

// Задание 06. some проверяет наличие хотя бы одного совпадения.
console.log("Есть React:", projects.some(project => project.technologies.includes("React")));
console.log("Есть Vue:", projects.some(project => project.technologies.includes("Vue")));

// Задание 07. Одна функция создаёт одну карточку.
function createProjectCard(project) {
    const card = document.createElement("article");
    const image = document.createElement("img");
    const title = document.createElement("h3");
    const description = document.createElement("p");
    const tags = document.createElement("div");
    const rating = document.createElement("p");
    const year = document.createElement("p");

    card.classList.add("project-card");
    tags.classList.add("project-tags");
    image.src = project.image;
    image.alt = "Макет проекта «" + project.title + "»";
    title.textContent = project.title;
    description.textContent = project.description;

    project.technologies.forEach(technology => {
        const tag = document.createElement("span");
        tag.textContent = technology;
        tags.appendChild(tag);
    });

    rating.textContent = "Рейтинг: " + project.rating + " / 5";
    year.textContent = "Год: " + project.year;
    card.appendChild(image);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(tags);
    card.appendChild(rating);
    card.appendChild(year);

    const heart = document.createElement("button");
    heart.type = "button";
    heart.classList.add("favorite-button");
    heart.textContent = favorites.includes(project.id) ? "♥" : "♡";
    heart.setAttribute("aria-pressed", String(favorites.includes(project.id)));
    heart.setAttribute("aria-label", "Избранное: " + project.title);
    heart.addEventListener("click", () => toggleFavorite(project.id));
    card.appendChild(heart);
    return card;
}

// Задание 08. slice выбирает первые limit проектов.
function renderProjects(projects, limit = 4) {
    const list = document.querySelector("#projects-list");
    list.textContent = "";
    projects.slice(0, limit).forEach(project => {
        list.appendChild(createProjectCard(project));
    });
}

// Задание 09. Отбор по категории.
function filterProjects(projects, category = "all") {
    if (category === "all") {
        return projects;
    }
    return projects.filter(project => project.category === category);
}

// Задание 10. Точное совпадение технологии.
function filterByTechnology(projects, technology = "all") {
    if (technology === "all") {
        return projects;
    }
    return projects.filter(project => project.technologies.includes(technology));
}

// Задание 11. Spread копирует массив перед sort.
function sortProjects(projects, sortBy = "default") {
    const sorted = [...projects];
    if (sortBy === "title-asc") {
        sorted.sort((a, b) => a.title.localeCompare(b.title, "ru"));
    } else if (sortBy === "title-desc") {
        sorted.sort((a, b) => b.title.localeCompare(a.title, "ru"));
    } else if (sortBy === "rating") {
        sorted.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "year") {
        sorted.sort((a, b) => b.year - a.year);
    }
    return sorted;
}

// Задание 12. Показываем найденное и отображаемое количество.
function updateCounter(count) {
    document.querySelector("#count").textContent =
        "Найдено: " + count + " из " + projects.length +
        ". Показано: " + Math.min(count, limit);
}

// Задание 13. Увеличиваем лимит на четыре.
let limit = 4;

function showMore() {
    limit += 4;
    updateProjects();
}

// Задание 14. Сообщение при пустом результате и видимость кнопки.
function updateEmptyState(projects) {
    document.querySelector("#empty-state").classList.toggle("hidden", projects.length !== 0);
    document.querySelector("#show-more").classList.toggle("hidden", limit >= projects.length);
}

// Задание 15. Единое состояние и последовательное обновление.
let category = "all";
let technology = "all";
let sortBy = "default";
let query = "";

function updateProjects() {
    // ЛР13, задание 05. Поиск перед фильтрами и сортировкой.
    const searched = searchProjects(projects, query);
    const byCategory = filterProjects(searched, category);
    const byTechnology = filterByTechnology(byCategory, technology);
    const selected = filterFavorites(byTechnology);
    const sorted = sortProjects(selected, sortBy);
    document.querySelector("#favorites-count").textContent = favorites.length;
    renderProjects(sorted, limit);
    updateCounter(sorted.length);
    updateEmptyState(sorted);
}

// ЛР14, задание 04. Допустимые значения берём из кнопок и select.
const savedFilters = readJSON("filters", {});
if (savedFilters && typeof savedFilters === "object") {
    if ([...document.querySelectorAll(".category")].some(button => button.dataset.category === savedFilters.category)) {
        category = savedFilters.category;
    }
    if ([...document.querySelector("#tech").options].some(option => option.value === savedFilters.technology)) {
        technology = savedFilters.technology;
    }
    if ([...document.querySelector("#sort").options].some(option => option.value === savedFilters.sortBy)) {
        sortBy = savedFilters.sortBy;
    }
}
document.querySelectorAll(".category").forEach(button => {
    const active = button.dataset.category === category;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
});
document.querySelector("#tech").value = technology;
document.querySelector("#sort").value = sortBy;

function saveFilters() {
    localStorage.setItem("filters", JSON.stringify({ category, technology, sortBy }));
}

document.querySelector("#only-favorites").addEventListener("click", event => {
    onlyFavorites = !onlyFavorites;
    event.currentTarget.setAttribute("aria-pressed", String(onlyFavorites));
    limit = 4;
    updateProjects();
});

updateProjects();

// ЛР13, задание 02. Ввод и очистка поискового запроса.
// ЛР14, задание 11. Один таймер на всю серию ввода.
function debounce(fn, delay = 300) {
    let timerId;
    const delayed = (...args) => {
        clearTimeout(timerId);
        timerId = setTimeout(() => fn(...args), delay);
    };
    delayed.cancel = () => clearTimeout(timerId);
    return delayed;
}

const delayedUpdate = debounce(updateProjects, 300);
const searchInput = document.querySelector("#project-search");
searchInput.addEventListener("input", () => {
    query = searchInput.value.trim();
    limit = 4;
    delayedUpdate();
});

document.querySelector("#clear-search").addEventListener("click", () => {
    delayedUpdate.cancel();
    searchInput.value = "";
    query = "";
    limit = 4;
    updateProjects();
    searchInput.focus();
});

// ЛР13, задания 03–04. Название, описание или технология.
function searchProjects(projects, query = "") {
    const text = query.trim().toLowerCase();
    return projects.filter(project =>
        project.title.toLowerCase().includes(text) ||
        project.description.toLowerCase().includes(text) ||
        project.technologies.some(tech => tech.toLowerCase().includes(text))
    );
}

// ЛР13, задание 05. Все обработчики обновляют единое состояние.
const categoryButtons = document.querySelectorAll(".category");
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        category = button.dataset.category;
        categoryButtons.forEach(item => {
            const active = item === button;
            item.classList.toggle("active", active);
            item.setAttribute("aria-pressed", String(active));
        });
        limit = 4;
        saveFilters();
        updateProjects();
    });
});

document.querySelector("#tech").addEventListener("change", event => {
    technology = event.target.value;
    limit = 4;
    saveFilters();
    updateProjects();
});

document.querySelector("#sort").addEventListener("change", event => {
    sortBy = event.target.value;
    limit = 4;
    saveFilters();
    updateProjects();
});

document.querySelector("#show-more").addEventListener("click", showMore);

// ЛР13, задание 06. Поля и сообщения формы.
const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const phoneInput = document.querySelector("#contact-phone");
const serviceInput = document.querySelector("#contact-service");
const messageInput = document.querySelector("#contact-message");
const agreementInput = document.querySelector("#contact-agreement");
const messageCount = document.querySelector("#message-count");

function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

// ЛР13, задание 08. Буквы Unicode, пробел и дефис между частями имени.
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
function validateName() {
    const name = nameInput.value.trim();
    const valid = name.length >= 2 && name.length <= 50 && nameRe.test(name);
    return showResult(nameInput, document.querySelector("#name-error"),
        valid ? "" : "Введите имя из 2–50 букв, допустимы пробелы и дефисы");
}

// ЛР13, задание 09. Учебная проверка формата email.
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function validateEmail() {
    const valid = emailRe.test(emailInput.value.trim());
    return showResult(emailInput, document.querySelector("#email-error"),
        valid ? "" : "Введите корректный email");
}

// ЛР13, задание 10. +996 и ровно девять цифр национального номера.
const phoneRe = /^\+996\d{9}$/;
function validatePhone() {
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
    return showResult(phoneInput, document.querySelector("#phone-error"),
        phoneRe.test(phone) ? "" : "Введите номер +996 и девять цифр");
}

// ЛР13, задание 11. Маска не заменяет проверку номера.
let previousPhone = "";
phoneInput.addEventListener("input", event => {
    const value = phoneInput.value;
    const caret = phoneInput.selectionStart;
    let digits = value.replace(/\D/g, "");

    // Другой код страны сохраняем для сообщения об ошибке, не подменяем на +996.
    if (value.startsWith("+") && !value.startsWith("+996")) {
        previousPhone = value;
        return;
    }

    const countryLength = value.startsWith("+996") ? 3 : 0;
    digits = digits.slice(countryLength);
    let beforeCaret = Math.max(0, value.slice(0, caret).replace(/\D/g, "").length - countryLength);

    // Если Backspace удалил разделитель, убираем предыдущую цифру.
    if (event.inputType === "deleteContentBackward" &&
        value.replace(/\D/g, "") === previousPhone.replace(/\D/g, "") && beforeCaret > 0) {
        digits = digits.slice(0, beforeCaret - 1) + digits.slice(beforeCaret);
        beforeCaret--;
    }

    digits = digits.slice(0, 9);
    let result = digits ? `+996 (${digits.slice(0, 3)}` : (countryLength ? "+996" : "");
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    phoneInput.value = result;
    previousPhone = result;

    // Возвращаем курсор к тому же количеству введённых цифр.
    let position = result.length;
    let count = 0;
    for (let i = 6; i < result.length; i++) {
        if (/\d/.test(result[i])) count++;
        if (count === beforeCaret) {
            position = i + 1;
            break;
        }
    }
    phoneInput.setSelectionRange(position, position);
});

// ЛР13, задание 12. Услуга, сообщение, согласие и счётчик.
function validateService() {
    const valid = ["1", "2", "3", "4"].includes(serviceInput.value);
    return showResult(serviceInput, document.querySelector("#service-error"),
        valid ? "" : "Выберите услугу");
}

function validateMessage() {
    const length = messageInput.value.trim().length;
    return showResult(messageInput, document.querySelector("#message-error"),
        length >= 10 && length <= 500 ? "" : "Введите сообщение от 10 до 500 символов");
}

function validateAgreement() {
    return showResult(agreementInput, document.querySelector("#agreement-error"),
        agreementInput.checked ? "" : "Необходимо согласие на обработку данных");
}

// ЛР14, задание 05. Только текст сообщения, без контактных данных.
function updateMessageCounter() {
    messageCount.textContent = messageInput.value.length + " / 500";
}

messageInput.value = (localStorage.getItem("draft") ?? "").slice(0, 500);
updateMessageCounter();
messageInput.addEventListener("input", () => {
    updateMessageCounter();
    localStorage.setItem("draft", messageInput.value);
});

// ЛР14, задание 06. Загрузки в текущей сессии вкладки.
const savedVisits = Number(sessionStorage.getItem("visits") ?? 0);
const visits = (Number.isFinite(savedVisits) && savedVisits >= 0 ? savedVisits : 0) + 1;
sessionStorage.setItem("visits", String(visits));
document.querySelector("#visits-count").textContent = visits;

// ЛР14, задание 12. Локальная имитация, без HTTP-запроса.
function sendForm(success = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (success) resolve("Учебная заявка принята локально!");
            else reject(new Error("Ошибка учебной отправки. Попробуйте ещё раз."));
        }, 2000);
    });
}

// Для проверки в консоли: checkPromise(true) и checkPromise(false).
function checkPromise(success) {
    return sendForm(success)
        .then(result => console.log(result))
        .catch(error => console.log(error.message))
        .finally(() => console.log("Проверка Promise завершена"));
}

// ЛР14, задание 14. Loading, Success и Error.
const formStatus = document.querySelector("#form-status");
const spinner = formStatus.querySelector(".spinner");
const statusText = document.querySelector("#status-text");
const sendBtn = document.querySelector("#send-btn");

function setState(type, message = "") {
    formStatus.classList.remove("loading", "success", "error");
    if (type) formStatus.classList.add(type);
    formStatus.hidden = !type;
    spinner.hidden = type !== "loading";
    statusText.textContent = message;
    sendBtn.disabled = type === "loading";
}

function clearValidation() {
    form.querySelectorAll(".valid, .invalid").forEach(input => {
        input.classList.remove("valid", "invalid");
        input.removeAttribute("aria-invalid");
    });
    form.querySelectorAll(".field-error").forEach(error => {
        error.textContent = "";
    });
}

// ЛР14, задание 13. Единственный submit и защита от повторной отправки.
let sending = false;
form.addEventListener("submit", async event => {
    event.preventDefault();
    if (sending) return;
    setState("");
    const checks = [
        validateName(),
        validateEmail(),
        validatePhone(),
        validateService(),
        validateMessage(),
        validateAgreement()
    ];
    if (!checks.every(Boolean)) return;

    const data = Object.fromEntries(new FormData(form));
    console.log("Учебная заявка:", data);
    sending = true;
    setState("loading", "Отправляем учебную заявку...");
    const fields = form.querySelectorAll("input, select, textarea, button");
    fields.forEach(field => { field.disabled = true; });
    try {
        const result = await sendForm(Math.random() > 0.3);
        form.reset();
        previousPhone = "";
        clearValidation();
        updateMessageCounter();
        localStorage.removeItem("draft");
        setState("success", result);
    } catch (error) {
        setState("error", error.message);
    } finally {
        sending = false;
        fields.forEach(field => { field.disabled = false; });
    }
});

// ЛР14, задания 09–10. Один интервал; пауза при наведении.
const slider = document.querySelector(".review-card");
let intervalId = null;
function startSlider() {
    if (intervalId !== null) return;
    intervalId = setInterval(nextSlide, 5000);
}

function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}

slider.addEventListener("mouseenter", stopSlider);
slider.addEventListener("mouseleave", startSlider);
startSlider();
