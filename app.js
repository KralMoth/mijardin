const STORAGE_KEY = 'brota-garden-plants-v1';
const DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000;
const today = dateToISO(new Date());
const plantEmojis = {
    'Planta de follaje': '🪴',
    Suculenta: '🌵',
    Cactus: '🌵',
    Orquídea: '🌸',
    'Planta ornamental': '🌿',
    Otra: '🌱',
};
const kindClasses = {
    'Planta de follaje': 'is-foliage',
    Suculenta: 'is-succulent',
    Cactus: 'is-cactus',
    Orquídea: 'is-orchid',
    'Planta ornamental': 'is-ornamental',
    Otra: 'is-foliage',
};
const tipCategories = [
    { id: 'general', label: 'Generales' },
    { id: 'cactus', label: 'Cactus' },
    { id: 'suculenta', label: 'Suculentas' },
    { id: 'follaje', label: 'Plantas de follaje' },
    { id: 'orquidea', label: 'Orquídeas' },
    { id: 'ornamental', label: 'Ornamentales' },
    { id: 'otra', label: 'Otras plantas' },
];
const careTips = [
    {
        category: 'general',
        icon: '☀️',
        tag: 'LUZ',
        title: 'Encuentra su rincón ideal',
        body: 'La luz indirecta cerca de una ventana es un buen punto de partida para muchas plantas de interior. Si aparecen manchas pálidas, prueba alejarla del sol directo.',
    },
    {
        category: 'general',
        icon: '💧',
        tag: 'RIEGO',
        title: 'La tierra también te da pistas',
        body: 'Antes de regar, toca la tierra. Si la capa superior sigue húmeda, espera un poco; el calendario es un recordatorio, no una orden.',
    },
    {
        category: 'cactus',
        icon: '🌵',
        tag: 'CACTUS · RIEGO',
        title: 'Deja secar el sustrato entre riegos',
        body: 'Comprueba que la tierra esté seca antes de volver a regar. La frecuencia depende de la maceta, el clima y la temporada.',
    },
    {
        category: 'cactus',
        icon: '🪴',
        tag: 'CACTUS · MACETA',
        title: 'El drenaje importa mucho',
        body: 'Elige una maceta con orificios y evita que quede agua acumulada en el plato. El sustrato debe permitir que el exceso de agua salga.',
    },
    {
        category: 'cactus',
        icon: '🌤️',
        tag: 'CACTUS · LUZ',
        title: 'Acostúmbralo a más sol poco a poco',
        body: 'Muchos cactus agradecen un lugar luminoso. Si lo cambias a un sitio con más sol, hazlo gradualmente y observa cómo responde.',
    },
    {
        category: 'suculenta',
        icon: '💧',
        tag: 'SUCULENTAS · RIEGO',
        title: 'Riega la tierra, no las hojas',
        body: 'Cuando el sustrato esté seco, riega la tierra y deja escurrir el exceso. Evita que el agua se quede entre las hojas.',
    },
    {
        category: 'suculenta',
        icon: '☀️',
        tag: 'SUCULENTAS · LUZ',
        title: 'Busca un espacio luminoso',
        body: 'Una ventana clara suele funcionar bien. Si las hojas pierden color o se estiran, revisa si necesita más luz y muévela gradualmente.',
    },
    {
        category: 'follaje',
        icon: '🌿',
        tag: 'FOLLAJE · HOJAS',
        title: 'Gira la maceta de vez en cuando',
        body: 'Girar la planta un poco cada semana ayuda a que distintas partes reciban luz. Aprovecha para retirar el polvo de las hojas con suavidad.',
    },
    {
        category: 'follaje',
        icon: '💧',
        tag: 'FOLLAJE · RIEGO',
        title: 'Observa hojas y sustrato',
        body: 'Las hojas caídas pueden tener distintas causas. Revisa primero la humedad de la tierra y el drenaje antes de aumentar el riego.',
    },
    {
        category: 'orquidea',
        icon: '🌸',
        tag: 'ORQUÍDEAS · RIEGO',
        title: 'Deja que el agua drene bien',
        body: 'Si tienes una orquídea tropical común, evita dejar agua estancada en la maceta o en el centro de la planta. Ajusta el riego a su sustrato y ambiente.',
    },
    {
        category: 'orquidea',
        icon: '🌤️',
        tag: 'ORQUÍDEAS · LUZ',
        title: 'Luz clara, sin sol fuerte del mediodía',
        body: 'Un sitio luminoso con luz filtrada suele ser una opción segura para muchas orquídeas de interior. Revisa cómo responde antes de cambiarla de lugar.',
    },
    {
        category: 'ornamental',
        icon: '🌼',
        tag: 'ORNAMENTALES',
        title: 'Retira flores que ya terminaron',
        body: 'Quitar con cuidado las flores marchitas ayuda a mantener la planta ordenada. Usa herramientas limpias y observa si la especie requiere una poda especial.',
    },
    {
        category: 'otra',
        icon: '🔎',
        tag: 'OBSERVACIÓN',
        title: 'Conócela antes de cambiar sus cuidados',
        body: 'Anota dónde está y cómo responde al riego durante unas semanas. Si puedes, confirma su especie con una etiqueta o una fuente de confianza.',
    },
];
const monthFormatter = new Intl.DateTimeFormat('es-MX', { month: 'long', year: 'numeric' });
const longDateFormatter = new Intl.DateTimeFormat('es-MX', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
});
const shortDateFormatter = new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'short',
});

const elements = {
    allPlantGrid: document.querySelector('#all-plant-grid'),
    analyzePhoto: document.querySelector('#analyze-photo'),
    applySuggestions: document.querySelector('#apply-suggestions'),
    breadcrumb: document.querySelector('#breadcrumb-current'),
    calendarDays: document.querySelector('#calendar-days'),
    calendarMonth: document.querySelector('#calendar-month-label'),
    closeModal: document.querySelector('#close-modal'),
    dayTaskList: document.querySelector('#day-task-list'),
    deletePlant: document.querySelector('#delete-plant'),
    detailFrequency: document.querySelector('#detail-frequency'),
    detailLastWatered: document.querySelector('#detail-last-watered'),
    detailLight: document.querySelector('#detail-light'),
    detailModal: document.querySelector('#plant-detail-modal'),
    detailName: document.querySelector('#detail-name'),
    detailNextWatered: document.querySelector('#detail-next-watered'),
    detailPhoto: document.querySelector('#detail-photo'),
    detailProfileName: document.querySelector('#detail-profile-name'),
    detailStatus: document.querySelector('#detail-status'),
    detailSubtitle: document.querySelector('#detail-subtitle'),
    detailType: document.querySelector('#detail-type'),
    closeDetailModal: document.querySelector('#close-detail-modal'),
    editFromDetails: document.querySelector('#edit-from-details'),
    waterFromDetails: document.querySelector('#water-from-details'),
    form: document.querySelector('#plant-form'),
    formDescription: document.querySelector('#form-description'),
    formError: document.querySelector('#form-error'),
    formTitle: document.querySelector('#form-title'),
    homeCareDescription: document.querySelector('#home-care-description'),
    homeCareTitle: document.querySelector('#home-care-title'),
    homePlantGrid: document.querySelector('#home-plant-grid'),
    lastWatered: document.querySelector('#plant-last-watered'),
    modal: document.querySelector('#plant-modal'),
    mobileMenu: document.querySelector('#mobile-menu-button'),
    mobileScrim: document.querySelector('#mobile-scrim'),
    name: document.querySelector('#plant-name'),
    photo: document.querySelector('#plant-photo'),
    photoChangeLabel: document.querySelector('#photo-change-label'),
    photoPreview: document.querySelector('#photo-preview'),
    photoSuggestions: document.querySelector('#photo-suggestions'),
    plantCountNav: document.querySelector('#plant-count-nav'),
    plantId: document.querySelector('#plant-id'),
    plantLight: document.querySelector('#plant-light'),
    plantSearch: document.querySelector('#plant-search'),
    plantType: document.querySelector('#plant-type'),
    previousMonth: document.querySelector('#previous-month'),
    saveButton: document.querySelector('#save-plant-button'),
    selectedDayLabel: document.querySelector('#selected-day-label'),
    sidebar: document.querySelector('#sidebar'),
    statsGrid: document.querySelector('#stats-grid'),
    suggestionChips: document.querySelector('#suggestion-chips'),
    suggestionObservation: document.querySelector('#suggestion-observation'),
    tipCategories: document.querySelector('#tip-categories'),
    tipsGrid: document.querySelector('#tips-grid'),
    todayLabel: document.querySelector('#today-label'),
    toastRegion: document.querySelector('#toast-region'),
    uploadPlaceholder: document.querySelector('#upload-placeholder'),
    viewLinks: document.querySelectorAll('[data-view-link]'),
    views: document.querySelectorAll('.view'),
    frequency: document.querySelector('#plant-frequency'),
};

let plants = loadPlants();
let activeView = 'inicio';
let activeFilter = 'todas';
let activeTipCategory = 'todos';
let calendarDate = new Date();
let selectedCalendarDay = today;
let pendingPhoto = null;
let pendingSuggestions = null;
let activeDetailPlantId = null;
let toastTimer;

function dateToISO(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function parseISODate(value) {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day);
}

function addDays(dateString, days) {
    const result = parseISODate(dateString);
    result.setDate(result.getDate() + days);
    return dateToISO(result);
}

function daysBetween(firstDate, secondDate) {
    const first = parseISODate(firstDate);
    const second = parseISODate(secondDate);
    const firstUTC = Date.UTC(first.getFullYear(), first.getMonth(), first.getDate());
    const secondUTC = Date.UTC(second.getFullYear(), second.getMonth(), second.getDate());
    return Math.round((secondUTC - firstUTC) / DAY_IN_MILLISECONDS);
}

function createId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function seedPlants() {
    return [
        {
            id: 'seed-monstera',
            name: 'Monstera',
            type: 'Planta de follaje',
            light: 'Luz indirecta',
            frequency: 7,
            lastWatered: addDays(today, -7),
            photo: '',
        },
        {
            id: 'seed-suculenta',
            name: 'Sol',
            type: 'Suculenta',
            light: 'Luz brillante',
            frequency: 10,
            lastWatered: addDays(today, -3),
            photo: '',
        },
        {
            id: 'seed-pilea',
            name: 'Pilea',
            type: 'Planta de follaje',
            light: 'Luz indirecta',
            frequency: 5,
            lastWatered: addDays(today, -5),
            photo: '',
        },
    ];
}

function isValidPlant(plant) {
    return (
        plant !== null &&
        typeof plant === 'object' &&
        typeof plant.id === 'string' &&
        typeof plant.name === 'string' &&
        typeof plant.type === 'string' &&
        typeof plant.light === 'string' &&
        Number.isFinite(Number(plant.frequency)) &&
        Number(plant.frequency) > 0 &&
        typeof plant.lastWatered === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(plant.lastWatered) &&
        (typeof plant.photo === 'string' || plant.photo === undefined)
    );
}

function loadPlants() {
    try {
        const storedPlants = localStorage.getItem(STORAGE_KEY);

        if (storedPlants === null) {
            const initialPlants = seedPlants();
            localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPlants));
            return initialPlants;
        }

        const parsedPlants = JSON.parse(storedPlants);

        if (!Array.isArray(parsedPlants) || !parsedPlants.every(isValidPlant)) {
            throw new Error('Los datos guardados no tienen el formato esperado.');
        }

        return parsedPlants.map((plant) => ({ ...plant, photo: plant.photo || '' }));
    } catch (error) {
        console.error('No se pudieron cargar las plantas guardadas.', error);
        window.setTimeout(() => {
            showToast('No se pudieron leer los datos guardados. Se mostrarán ejemplos; revisa el almacenamiento del navegador.', true);
        }, 0);
        return seedPlants();
    }
}

function savePlants() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(plants));
        return true;
    } catch (error) {
        console.error('No se pudieron guardar las plantas.', error);
        showToast('No se pudieron guardar los cambios en este navegador. Libera espacio e inténtalo de nuevo.', true);
        return false;
    }
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
        const entities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;',
        };
        return entities[character];
    });
}

function showToast(message, isError = false) {
    const toast = document.createElement('div');
    toast.className = `toast${isError ? ' is-error' : ''}`;
    toast.textContent = message;
    elements.toastRegion.replaceChildren(toast);
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.remove(), 3500);
}

function getDueDate(plant) {
    return addDays(plant.lastWatered, Number(plant.frequency));
}

function getNextScheduledDate(plant) {
    let scheduledDate = getDueDate(plant);

    while (scheduledDate < today) {
        scheduledDate = addDays(scheduledDate, Number(plant.frequency));
    }

    return scheduledDate;
}

function isPlantDue(plant) {
    return getDueDate(plant) <= today;
}

function formatRelativeDue(plant) {
    const daysUntil = daysBetween(today, getDueDate(plant));

    if (daysUntil < 0) {
        return `Pendiente hace ${Math.abs(daysUntil)} ${Math.abs(daysUntil) === 1 ? 'día' : 'días'}`;
    }
    if (daysUntil === 0) {
        return 'Toca regar hoy';
    }
    if (daysUntil === 1) {
        return 'Toca regar mañana';
    }
    return `En ${daysUntil} días`;
}

function renderPlantCard(plant) {
    const due = isPlantDue(plant);
    const type = escapeHTML(plant.type);
    const name = escapeHTML(plant.name);
    const light = escapeHTML(plant.light);
    const imageMarkup = plant.photo
        ? `<img src="${escapeHTML(plant.photo)}" alt="Foto de ${name}" loading="lazy">`
        : `<span class="plant-emoji" aria-hidden="true">${plantEmojis[plant.type] || '🌱'}</span>`;
    const visualClass = plant.photo ? 'has-photo' : (kindClasses[plant.type] || 'is-foliage');
    const buttonLabel = due ? 'Regar ahora' : 'Regar';

    return `
        <article class="plant-card" data-card-plant="${escapeHTML(plant.id)}">
            <button class="plant-visual plant-open-button ${visualClass}" type="button" data-view-plant="${escapeHTML(plant.id)}" aria-label="Ver información de ${name}">
                ${imageMarkup}
                <span class="plant-kind">${type}</span>
            </button>
            <div class="plant-card-content">
                <div class="plant-card-heading">
                    <h3 title="${name}"><button class="plant-name-button" type="button" data-view-plant="${escapeHTML(plant.id)}" aria-label="Ver información de ${name}">${name}</button></h3>
                    <button class="plant-edit-button" type="button" data-edit-plant="${escapeHTML(plant.id)}" aria-label="Editar ${name}">⋯</button>
                </div>
                <p class="plant-subtitle">${light}</p>
                <div class="plant-card-footer">
                    <span class="water-status${due ? ' is-due' : ''}">
                        <span aria-hidden="true">${due ? '◉' : '◷'}</span> ${formatRelativeDue(plant)}
                    </span>
                    <button class="water-button" type="button" data-water-plant="${escapeHTML(plant.id)}">${buttonLabel}</button>
                </div>
            </div>
        </article>
    `;
}

function renderEmptyState(title, message, buttonLabel, buttonView = null) {
    const button = buttonLabel
        ? `<button class="button button-primary" ${buttonView ? `data-view-link="${buttonView}"` : 'data-open-form'}>${buttonLabel}</button>`
        : '';
    return `
        <div class="empty-state">
            <span class="empty-state-icon" aria-hidden="true">🌱</span>
            <h3>${title}</h3>
            <p>${message}</p>
            ${button}
        </div>
    `;
}

function renderStats() {
    const dueCount = plants.filter(isPlantDue).length;
    const healthyCount = plants.length - dueCount;
    const stats = [
        { icon: '♧', label: 'Plantas en tu jardín', value: plants.length },
        { icon: '◉', label: 'Necesitan un poco de agua', value: dueCount },
        { icon: '✳', label: 'Van muy bien', value: healthyCount },
    ];

    elements.statsGrid.innerHTML = stats.map((stat) => `
        <article class="stat-card">
            <span class="stat-icon" aria-hidden="true">${stat.icon}</span>
            <div class="stat-copy">
                <span>${stat.label}</span>
                <strong>${stat.value}</strong>
            </div>
        </article>
    `).join('');
}

function renderHome() {
    renderStats();
    elements.plantCountNav.textContent = String(plants.length);
    const homePlants = plants.slice(0, 3);

    elements.homePlantGrid.innerHTML = homePlants.length
        ? homePlants.map(renderPlantCard).join('')
        : renderEmptyState('Tu jardín empieza aquí', 'Añade una planta para crear tu primer rincón verde.', 'Añadir mi primera planta');

    const nextPlant = plants
        .slice()
        .sort((first, second) => getNextScheduledDate(first).localeCompare(getNextScheduledDate(second)))[0];

    if (!nextPlant) {
        elements.homeCareTitle.textContent = 'Tu próximo cuidado';
        elements.homeCareDescription.textContent = 'Cuando añadas una planta, te ayudaremos a recordar sus cuidados.';
        return;
    }

    elements.homeCareTitle.textContent = isPlantDue(nextPlant)
        ? `Hoy puedes regar a ${nextPlant.name}`
        : `Lo siguiente: ${nextPlant.name}`;
    elements.homeCareDescription.textContent = `${formatRelativeDue(nextPlant)} · ${nextPlant.frequency} días entre riegos`;
}

function renderAllPlants() {
    const search = elements.plantSearch.value.trim().toLocaleLowerCase('es-MX');
    const visiblePlants = plants.filter((plant) => {
        const matchesSearch = `${plant.name} ${plant.type} ${plant.light}`.toLocaleLowerCase('es-MX').includes(search);
        const matchesFilter = activeFilter === 'todas' || isPlantDue(plant);
        return matchesSearch && matchesFilter;
    });

    if (visiblePlants.length) {
        elements.allPlantGrid.innerHTML = visiblePlants.map(renderPlantCard).join('');
    } else if (plants.length === 0) {
        elements.allPlantGrid.innerHTML = renderEmptyState('Tu jardín está esperando', 'Añade tu primera planta y guarda sus cuidados en un solo lugar.', 'Añadir mi primera planta');
    } else {
        elements.allPlantGrid.innerHTML = renderEmptyState('No encontramos coincidencias', 'Prueba con otro nombre o cambia el filtro.', '');
    }
}

function getAdviceCategoryForPlant(type) {
    const categoriesByType = {
        Cactus: 'cactus',
        Suculenta: 'suculenta',
        'Planta de follaje': 'follaje',
        Orquídea: 'orquidea',
        'Planta ornamental': 'ornamental',
        Otra: 'otra',
    };

    return categoriesByType[type] || 'otra';
}

function buildPersonalizedTips() {
    const plantsByCategory = new Map();

    plants.forEach((plant) => {
        const category = getAdviceCategoryForPlant(plant.type);
        const categoryPlants = plantsByCategory.get(category) || [];
        categoryPlants.push(plant.name);
        plantsByCategory.set(category, categoryPlants);
    });

    const personalizedTips = [];

    plantsByCategory.forEach((plantNames, category) => {
        const displayNames = plantNames.length > 2
            ? `${plantNames.slice(0, 2).join(', ')} y ${plantNames.length - 2} más`
            : plantNames.join(' y ');
        const categoryLabel = tipCategories.find((item) => item.id === category)?.label || 'Tus plantas';

        careTips
            .filter((tip) => tip.category === category)
            .slice(0, 2)
            .forEach((tip) => {
                personalizedTips.push({
                    ...tip,
                    tag: `${categoryLabel.toLocaleUpperCase('es-MX')} · ${displayNames}`,
                    plantNames: displayNames,
                });
            });
    });

    plants.filter(isPlantDue).slice(0, 4).forEach((plant) => {
        personalizedTips.unshift({
            category: 'personalizado',
            icon: '💧',
            tag: 'RECORDATORIO · HOY',
            title: `Revisa la tierra de ${plant.name}`,
            body: `Su ficha marca un riego pendiente. Comprueba que el sustrato lo necesite antes de regar.`,
        });
    });

    return personalizedTips;
}

function renderTipCategories() {
    const categories = [
        { id: 'todos', label: 'Todos' },
        { id: 'mis-plantas', label: 'Para mis plantas', count: plants.length },
        ...tipCategories,
    ];

    elements.tipCategories.innerHTML = categories.map((category) => `
        <button
            class="tip-category-button${activeTipCategory === category.id ? ' is-selected' : ''}"
            type="button"
            data-tip-category="${category.id}"
            aria-pressed="${activeTipCategory === category.id}"
        >
            ${category.label}
            ${category.count ? `<span class="tip-category-count">${category.count}</span>` : ''}
        </button>
    `).join('');
}

function renderTipCard(tip, index) {
    const featuredClass = index === 0 ? ' tip-card-featured' : '';
    const personalizedIntroduction = tip.plantNames
        ? `Para ${escapeHTML(tip.plantNames)}: `
        : '';

    return `
        <article class="tip-card${featuredClass}">
            <div class="tip-illustration" aria-hidden="true">${tip.icon}</div>
            <div class="tip-content">
                <span class="tip-tag">${escapeHTML(tip.tag)}</span>
                <h2>${escapeHTML(tip.title)}</h2>
                <p>${personalizedIntroduction}${escapeHTML(tip.body)}</p>
            </div>
        </article>
    `;
}

function renderTips() {
    renderTipCategories();

    const visibleTips = activeTipCategory === 'todos'
        ? careTips
        : activeTipCategory === 'mis-plantas'
            ? buildPersonalizedTips()
            : careTips.filter((tip) => tip.category === activeTipCategory);

    if (visibleTips.length) {
        elements.tipsGrid.innerHTML = visibleTips.map(renderTipCard).join('');
        return;
    }

    if (activeTipCategory === 'mis-plantas') {
        elements.tipsGrid.innerHTML = renderEmptyState(
            'Todavía no hay plantas en tu jardín',
            'Añade una para recibir consejos relacionados con sus cuidados.',
            'Añadir mi primera planta',
        );
        return;
    }

    elements.tipsGrid.innerHTML = renderEmptyState(
        'Pronto habrá más consejos',
        'Prueba otra categoría para ver más ideas de cuidado.',
        '',
    );
}

function renderCalendar() {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();
    const monthStart = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const leadingDays = (monthStart.getDay() + 6) % 7;
    const startDate = new Date(year, month, 1 - leadingDays);
    const daysToRender = Math.ceil((leadingDays + daysInMonth) / 7) * 7;

    elements.calendarMonth.textContent = monthFormatter.format(calendarDate);
    const calendarCells = [];

    for (let index = 0; index < daysToRender; index += 1) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + index);
        const dateString = dateToISO(date);
        const isCurrentMonth = date.getMonth() === month;
        const duePlants = plantsScheduledOn(dateString);
        const classes = [
            'calendar-day',
            isCurrentMonth ? '' : 'is-outside',
            dateString === today ? 'is-today' : '',
            dateString === selectedCalendarDay ? 'is-selected' : '',
        ].filter(Boolean).join(' ');
        const dots = duePlants.slice(0, 3).map(() => '<span class="day-dot"></span>').join('');

        calendarCells.push(`
            <button class="${classes}" type="button" data-calendar-day="${dateString}" aria-label="${escapeHTML(longDateFormatter.format(date))}${duePlants.length ? `, ${duePlants.length} ${duePlants.length === 1 ? 'riego' : 'riegos'}` : ''}">
                <span class="day-number">${date.getDate()}</span>
                <span class="day-dots">${dots}</span>
            </button>
        `);
    }

    elements.calendarDays.innerHTML = calendarCells.join('');
    renderDayTasks();
}

function plantsDueOn(dateString) {
    return plantsScheduledOn(dateString);
}

function plantsScheduledOn(dateString) {
    return plants.filter((plant) => {
        const firstDueDate = getDueDate(plant);

        if (firstDueDate <= today) {
            return dateString === today;
        }

        const daysAfterFirstDue = daysBetween(firstDueDate, dateString);
        return daysAfterFirstDue >= 0 && daysAfterFirstDue % Number(plant.frequency) === 0;
    });
}

function renderDayTasks() {
    const selectedDate = parseISODate(selectedCalendarDay);
    elements.selectedDayLabel.textContent = longDateFormatter.format(selectedDate);
    const duePlants = plantsDueOn(selectedCalendarDay);

    if (duePlants.length === 0) {
        elements.dayTaskList.innerHTML = `
            <div class="day-empty">
                ${selectedCalendarDay === today
                    ? 'Por hoy, todo tranquilo. Disfruta un ratito de tu jardín. 🌿'
                    : 'No hay riegos anotados para este día. ¡Tu jardín puede descansar!'}
            </div>
        `;
        return;
    }

    elements.dayTaskList.innerHTML = duePlants.map((plant) => `
        <div class="day-task">
            <span class="day-task-emoji" aria-hidden="true">${plantEmojis[plant.type] || '🌱'}</span>
            <div class="day-task-copy">
                <strong>${escapeHTML(plant.name)}</strong>
                <span>Un poco de agua · ${escapeHTML(plant.type)}</span>
            </div>
            <button class="water-button" type="button" data-water-plant="${escapeHTML(plant.id)}">Regar</button>
        </div>
    `).join('');
}

function renderApp() {
    renderHome();
    renderAllPlants();
    renderTips();
    renderCalendar();
}

function navigateTo(viewName) {
    if (!['inicio', 'plantas', 'calendario', 'consejos'].includes(viewName)) {
        return;
    }

    activeView = viewName;
    const names = {
        inicio: 'Inicio',
        plantas: 'Mis plantas',
        calendario: 'Calendario',
        consejos: 'Guía de cuidados',
    };

    elements.breadcrumb.textContent = names[viewName];
    elements.views.forEach((view) => {
        const isActive = view.id === `view-${viewName}`;
        view.hidden = !isActive;
        view.classList.toggle('is-visible', isActive);
    });
    document.querySelectorAll('.nav-link').forEach((link) => {
        link.classList.toggle('is-active', link.dataset.viewLink === viewName);
    });
    closeMobileNavigation();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function clearPhotoAndSuggestions() {
    pendingPhoto = null;
    pendingSuggestions = null;
    elements.photo.value = '';
    elements.analyzePhoto.disabled = true;
    elements.analyzePhoto.textContent = 'Sugerir tipo y cuidados';
    elements.photoPreview.removeAttribute('src');
    elements.photoPreview.hidden = true;
    elements.uploadPlaceholder.hidden = false;
    elements.photoChangeLabel.hidden = true;
    elements.photoSuggestions.hidden = true;
}

function openForm(plant = null) {
    elements.form.reset();
    elements.formError.hidden = true;
    elements.formError.textContent = '';
    clearPhotoAndSuggestions();
    elements.plantId.value = plant ? plant.id : '';
    elements.name.value = plant ? plant.name : '';
    elements.plantType.value = plant ? plant.type : 'Planta de follaje';
    elements.plantLight.value = plant ? plant.light : 'Luz indirecta';
    elements.frequency.value = String(plant ? plant.frequency : 7);
    elements.lastWatered.value = plant ? plant.lastWatered : today;
    elements.formTitle.textContent = plant ? 'Editar planta' : 'Añadir una planta';
    elements.formDescription.textContent = plant ? 'Actualiza los detalles de sus cuidados.' : 'Cuéntanos un poquito sobre ella.';
    elements.saveButton.textContent = plant ? 'Guardar cambios' : 'Guardar planta';
    elements.deletePlant.hidden = !plant;

    if (plant && plant.photo) {
        pendingPhoto = plant.photo;
        elements.photoPreview.src = plant.photo;
        elements.photoPreview.hidden = false;
        elements.uploadPlaceholder.hidden = true;
        elements.photoChangeLabel.hidden = false;
        elements.analyzePhoto.disabled = false;
    }

    elements.modal.hidden = false;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => elements.name.focus(), 30);
}

function closeForm() {
    elements.modal.hidden = true;
    document.body.style.overflow = '';
    clearPhotoAndSuggestions();
}

function openPlantDetails(plant) {
    const due = isPlantDue(plant);
    const nextWaterDate = getNextScheduledDate(plant);
    const dateToDisplay = (date) => longDateFormatter.format(parseISODate(date));

    activeDetailPlantId = plant.id;
    elements.detailName.textContent = plant.name;
    elements.detailSubtitle.textContent = plant.type;
    elements.detailProfileName.textContent = plant.name;
    elements.detailType.textContent = plant.type;
    elements.detailLight.textContent = plant.light;
    elements.detailFrequency.textContent = `Cada ${plant.frequency} días`;
    elements.detailLastWatered.textContent = dateToDisplay(plant.lastWatered);
    elements.detailNextWatered.textContent = due
        ? `Pendiente · ${formatRelativeDue(plant)}`
        : dateToDisplay(nextWaterDate);
    elements.detailStatus.classList.toggle('is-due', due);
    elements.detailStatus.textContent = due
        ? `${formatRelativeDue(plant)}. Puedes anotar el riego cuando lo hagas.`
        : `Su próximo recordatorio está para el ${dateToDisplay(nextWaterDate)}.`;
    elements.waterFromDetails.textContent = due ? 'Marcar riego de hoy' : 'Regar hoy';
    elements.detailPhoto.innerHTML = plant.photo
        ? `<img src="${escapeHTML(plant.photo)}" alt="">`
        : `<span>${plantEmojis[plant.type] || '🌱'}</span>`;
    elements.detailModal.hidden = false;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => elements.closeDetailModal.focus(), 30);
}

function closePlantDetails() {
    elements.detailModal.hidden = true;
    activeDetailPlantId = null;
    document.body.style.overflow = '';
}

function resetSuggestions() {
    pendingSuggestions = null;
    elements.photoSuggestions.hidden = true;
    elements.analyzePhoto.textContent = 'Sugerir tipo y cuidados';
    elements.analyzePhoto.disabled = !pendingPhoto;
}

function findImageSuggestion(pixels) {
    const { greenRatio, broadGreenCoverage, cactusLike, hasGreenBackground } = pixels;

    if (cactusLike) {
        return {
            type: 'Cactus',
            light: 'Luz brillante',
            frequency: 14,
            observation: 'La imagen muestra una forma verde vertical compatible con un cactus. Es una sugerencia visual, no una identificación de especie; confirma el tipo y revisa que el sustrato esté seco antes de regar.',
        };
    }

    if (greenRatio > 0.3 && broadGreenCoverage > 0.4 && !hasGreenBackground) {
        return {
            type: 'Planta de follaje',
            light: 'Luz indirecta',
            frequency: 7,
            observation: 'Se aprecia una superficie amplia de follaje verde. La forma y el color no permiten identificar la especie; ajusta el tipo si no coincide.',
        };
    }

    if (greenRatio > 0.12) {
        return {
            type: 'Otra',
            light: 'Luz indirecta',
            frequency: 7,
            observation: 'La foto muestra tonos verdes, pero no rasgos claros para distinguir cactus, suculenta o follaje. Elige el tipo manualmente si lo reconoces.',
        };
    }

    return {
        type: 'Otra',
        light: 'Luz indirecta',
        frequency: 7,
        observation: 'No se distinguen suficientes rasgos para sugerir el tipo. Puedes elegirlo manualmente y usar el resto como recordatorio general.',
    };
}

function analyzePhotoColors(photoData) {
    return new Promise((resolve, reject) => {
        const image = new Image();

        image.onload = () => {
            try {
                resolve(sampleImageColors(image));
            } catch (error) {
                reject(error);
            }
        };

        image.onerror = () => reject(new Error('No pudimos leer la foto seleccionada.'));
        image.src = photoData;
    });
}

function sampleImageColors(image) {
    const canvas = document.createElement('canvas');
    const sampleSize = 48;
    canvas.width = sampleSize;
    canvas.height = sampleSize;
    const context = canvas.getContext('2d', { willReadFrequently: true });

    if (!context) {
        throw new Error('Este navegador no permite analizar la imagen seleccionada.');
    }

    context.drawImage(image, 0, 0, sampleSize, sampleSize);
    const { data } = context.getImageData(0, 0, sampleSize, sampleSize);
    const greenMask = new Uint8Array(sampleSize * sampleSize);
    const greenColumns = new Uint8Array(sampleSize);
    let greenPixels = 0;
    let pixelCount = 0;

    for (let pixel = 0; pixel < data.length / 4; pixel += 1) {
        const index = pixel * 4;
        const red = data[index];
        const green = data[index + 1];
        const blue = data[index + 2];

        if (green > red * 1.08 && green > blue * 1.03 && green > 46) {
            greenMask[pixel] = 1;
            greenPixels += 1;
            greenColumns[pixel % sampleSize] = 1;
        }
        pixelCount += 1;
    }

    let longestCentralGreenRun = 0;
    for (let column = Math.floor(sampleSize * 0.2); column < Math.ceil(sampleSize * 0.8); column += 1) {
        let currentRun = 0;

        for (let row = 0; row < sampleSize; row += 1) {
            if (greenMask[row * sampleSize + column]) {
                currentRun += 1;
                longestCentralGreenRun = Math.max(longestCentralGreenRun, currentRun);
            } else {
                currentRun = 0;
            }
        }
    }

    const greenComponents = findGreenComponents(greenMask, sampleSize);
    const cactusLike = longestCentralGreenRun >= 14 && greenComponents.some((component) => (
        component.height >= 16 &&
        component.height / component.width >= 1.15 &&
        component.density >= 0.24 &&
        component.centerX >= sampleSize * 0.2 &&
        component.centerX <= sampleSize * 0.8
    ));
    const hasGreenBackground = greenComponents.some((component) => (
        component.touchesEdge &&
        component.width >= sampleSize * 0.7 &&
        component.height >= sampleSize * 0.5
    ));

    return {
        greenRatio: greenPixels / pixelCount,
        broadGreenCoverage: greenColumns.reduce((total, occupied) => total + occupied, 0) / sampleSize,
        cactusLike,
        hasGreenBackground,
    };
}

function findGreenComponents(greenMask, size) {
    const visited = new Uint8Array(greenMask.length);
    const components = [];

    for (let index = 0; index < greenMask.length; index += 1) {
        if (!greenMask[index] || visited[index]) {
            continue;
        }

        const pending = [index];
        visited[index] = 1;
        let area = 0;
        let minX = size;
        let maxX = -1;
        let minY = size;
        let maxY = -1;

        while (pending.length) {
            const current = pending.pop();
            const x = current % size;
            const y = Math.floor(current / size);

            area += 1;
            minX = Math.min(minX, x);
            maxX = Math.max(maxX, x);
            minY = Math.min(minY, y);
            maxY = Math.max(maxY, y);

            for (let offsetY = -1; offsetY <= 1; offsetY += 1) {
                for (let offsetX = -1; offsetX <= 1; offsetX += 1) {
                    if (offsetX === 0 && offsetY === 0) {
                        continue;
                    }

                    const neighborX = x + offsetX;
                    const neighborY = y + offsetY;
                    if (neighborX < 0 || neighborX >= size || neighborY < 0 || neighborY >= size) {
                        continue;
                    }

                    const neighbor = neighborY * size + neighborX;
                    if (greenMask[neighbor] && !visited[neighbor]) {
                        visited[neighbor] = 1;
                        pending.push(neighbor);
                    }
                }
            }
        }

        const width = maxX - minX + 1;
        const height = maxY - minY + 1;
        if (area >= 12) {
            components.push({
                width,
                height,
                touchesEdge: minX === 0 || maxX === size - 1 || minY === 0 || maxY === size - 1,
                density: area / (width * height),
                centerX: (minX + maxX) / 2,
            });
        }
    }

    return components;
}

function resizeImage(file) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        const objectUrl = URL.createObjectURL(file);

        image.onload = () => {
            URL.revokeObjectURL(objectUrl);
            const maximumDimension = 1000;
            const scale = Math.min(1, maximumDimension / Math.max(image.naturalWidth, image.naturalHeight));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
            canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
            const context = canvas.getContext('2d');

            if (!context) {
                reject(new Error('No se pudo preparar la vista previa de la foto.'));
                return;
            }

            context.drawImage(image, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/jpeg', 0.78));
        };

        image.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            reject(new Error('No pudimos abrir esta imagen. Prueba con un archivo JPG o PNG.'));
        };

        image.src = objectUrl;
    });
}

async function handlePhotoSelection(event) {
    const [file] = event.target.files;

    if (!file) {
        return;
    }

    pendingPhoto = null;
    resetSuggestions();
    elements.photoPreview.removeAttribute('src');
    elements.photoPreview.hidden = true;
    elements.uploadPlaceholder.hidden = false;
    elements.photoChangeLabel.hidden = true;

    if (!file.type.startsWith('image/')) {
        elements.photo.value = '';
        showToast('Selecciona un archivo de imagen válido.', true);
        return;
    }

    if (file.size > 10 * 1024 * 1024) {
        elements.photo.value = '';
        showToast('La foto pesa más de 10 MB. Elige una imagen más pequeña.', true);
        return;
    }

    try {
        const photo = await resizeImage(file);
        if (elements.photo.files[0] !== file) {
            return;
        }

        pendingPhoto = photo;
        elements.photoPreview.src = photo;
        elements.photoPreview.hidden = false;
        elements.uploadPlaceholder.hidden = true;
        elements.photoChangeLabel.hidden = false;
        elements.analyzePhoto.disabled = false;
        elements.analyzePhoto.textContent = 'Sugerir tipo y cuidados';
    } catch (error) {
        console.error('No se pudo procesar la foto seleccionada.', error);
        elements.photo.value = '';
        pendingPhoto = null;
        resetSuggestions();
        showToast(error instanceof Error ? error.message : 'No se pudo procesar la foto.', true);
    }
}

async function handlePhotoAnalysis() {
    if (!pendingPhoto) {
        showToast('Primero elige una foto si quieres recibir sugerencias.', true);
        return;
    }

    const selectedPhoto = pendingPhoto;
    elements.analyzePhoto.disabled = true;
    elements.analyzePhoto.textContent = 'Revisando la foto…';

    try {
        const pixels = await analyzePhotoColors(selectedPhoto);
        if (pendingPhoto !== selectedPhoto) {
            return;
        }

        pendingSuggestions = findImageSuggestion(pixels);
        elements.suggestionObservation.textContent = pendingSuggestions.observation;
        elements.suggestionChips.innerHTML = [
            `Tipo: ${pendingSuggestions.type}`,
            `Luz: ${pendingSuggestions.light}`,
            `Riego: cada ${pendingSuggestions.frequency} días`,
        ].map((suggestion) => `<span class="suggestion-chip">${escapeHTML(suggestion)}</span>`).join('');
        elements.photoSuggestions.hidden = false;
        elements.analyzePhoto.textContent = 'Actualizar sugerencias';
    } catch (error) {
        console.error('No se pudo analizar la foto seleccionada.', error);
        showToast(error instanceof Error ? error.message : 'No se pudo procesar la foto.', true);
    } finally {
        elements.analyzePhoto.disabled = !pendingPhoto;
        if (pendingPhoto && elements.analyzePhoto.textContent === 'Revisando la foto…') {
            elements.analyzePhoto.textContent = 'Sugerir tipo y cuidados';
        }
    }
}

function applyPhotoSuggestions() {
    if (!pendingSuggestions) {
        showToast('Selecciona una foto para recibir sugerencias.', true);
        return;
    }

    elements.plantType.value = pendingSuggestions.type;
    elements.plantLight.value = pendingSuggestions.light;
    elements.frequency.value = String(pendingSuggestions.frequency);

    if (!elements.name.value.trim()) {
        const suggestedName = {
            'Planta de follaje': 'Mi planta de follaje',
            Suculenta: 'Mi suculenta',
            Cactus: 'Mi cactus',
            Orquídea: 'Mi orquídea',
            'Planta ornamental': 'Mi planta ornamental',
            Otra: 'Mi nueva planta',
        };
        elements.name.value = suggestedName[pendingSuggestions.type] || 'Mi nueva planta';
    }

    showToast('Sugerencias agregadas. Revísalas y ajústalas antes de guardar.');
}

function handleSubmit(event) {
    event.preventDefault();
    elements.formError.hidden = true;
    const name = elements.name.value.trim();

    if (!name) {
        elements.formError.textContent = 'Escribe un nombre para tu planta antes de guardarla.';
        elements.formError.hidden = false;
        elements.name.focus();
        return;
    }

    const id = elements.plantId.value || createId();
    const existingPlant = plants.find((plant) => plant.id === id);
    const plant = {
        id,
        name,
        type: elements.plantType.value,
        light: elements.plantLight.value,
        frequency: Number(elements.frequency.value),
        lastWatered: elements.lastWatered.value || today,
        photo: pendingPhoto || '',
    };

    plants = existingPlant
        ? plants.map((currentPlant) => currentPlant.id === id ? plant : currentPlant)
        : [...plants, plant];

    if (!savePlants()) {
        plants = existingPlant
            ? plants.map((currentPlant) => currentPlant.id === id ? existingPlant : currentPlant)
            : plants.filter((currentPlant) => currentPlant.id !== id);
        return;
    }

    renderApp();
    closeForm();
    showToast(existingPlant ? 'Cambios guardados. ¡Tu planta está al día!' : '¡Planta añadida a tu jardín! 🌱');
}

function handleDeletePlant() {
    const plant = plants.find((currentPlant) => currentPlant.id === elements.plantId.value);

    if (!plant) {
        showToast('No encontramos esta planta para eliminarla.', true);
        return;
    }

    if (!window.confirm(`¿Quieres quitar a "${plant.name}" de tu jardín?`)) {
        return;
    }

    plants = plants.filter((currentPlant) => currentPlant.id !== plant.id);

    if (!savePlants()) {
        plants.push(plant);
        return;
    }

    renderApp();
    closeForm();
    showToast('Planta eliminada de tu jardín.');
}

function waterPlant(plantId) {
    const plant = plants.find((currentPlant) => currentPlant.id === plantId);

    if (!plant) {
        showToast('No encontramos esta planta.', true);
        return;
    }

    const previousDate = plant.lastWatered;
    plant.lastWatered = today;

    if (!savePlants()) {
        plant.lastWatered = previousDate;
        return;
    }

    renderApp();
    showToast(`${plant.name} ya tiene su riego anotado. 💧`);
}

function closeMobileNavigation() {
    elements.sidebar.classList.remove('is-open');
    elements.mobileScrim.hidden = true;
    elements.mobileMenu.setAttribute('aria-expanded', 'false');
    elements.mobileMenu.setAttribute('aria-label', 'Abrir navegación');
}

function toggleMobileNavigation() {
    const isOpen = elements.sidebar.classList.toggle('is-open');
    elements.mobileScrim.hidden = !isOpen;
    elements.mobileMenu.setAttribute('aria-expanded', String(isOpen));
    elements.mobileMenu.setAttribute('aria-label', isOpen ? 'Cerrar navegación' : 'Abrir navegación');
}

function handleCalendarNavigation(monthDelta) {
    calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + monthDelta, 1);
    renderCalendar();
}

function initializeApp() {
    elements.todayLabel.textContent = new Intl.DateTimeFormat('es-MX', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
    }).format(new Date());
    renderApp();

    document.addEventListener('click', (event) => {
        const target = event.target;
        if (!(target instanceof Element)) {
            return;
        }

        const viewLink = target.closest('[data-view-link]');
        if (viewLink) {
            navigateTo(viewLink.dataset.viewLink);
            return;
        }

        if (target.closest('[data-open-form]')) {
            openForm();
            return;
        }

        const detailsButton = target.closest('[data-view-plant]');
        if (detailsButton) {
            const plant = plants.find((currentPlant) => currentPlant.id === detailsButton.dataset.viewPlant);
            if (plant) {
                openPlantDetails(plant);
            }
            return;
        }

        const editButton = target.closest('[data-edit-plant]');
        if (editButton) {
            const plant = plants.find((currentPlant) => currentPlant.id === editButton.dataset.editPlant);
            if (plant) {
                openForm(plant);
            }
            return;
        }

        const waterButton = target.closest('[data-water-plant]');
        if (waterButton) {
            waterPlant(waterButton.dataset.waterPlant);
            return;
        }

        const plantCard = target.closest('[data-card-plant]');
        if (plantCard && !target.closest('button, a, input, select')) {
            const plant = plants.find((currentPlant) => currentPlant.id === plantCard.dataset.cardPlant);
            if (plant) {
                openPlantDetails(plant);
            }
            return;
        }

        const tipCategory = target.closest('[data-tip-category]');
        if (tipCategory) {
            activeTipCategory = tipCategory.dataset.tipCategory;
            renderTips();
            return;
        }

        const calendarDay = target.closest('[data-calendar-day]');
        if (calendarDay) {
            selectedCalendarDay = calendarDay.dataset.calendarDay;
            renderCalendar();
        }
    });

    elements.form.addEventListener('submit', handleSubmit);
    elements.photo.addEventListener('change', handlePhotoSelection);
    elements.analyzePhoto.addEventListener('click', handlePhotoAnalysis);
    elements.applySuggestions.addEventListener('click', applyPhotoSuggestions);
    elements.deletePlant.addEventListener('click', handleDeletePlant);
    elements.closeModal.addEventListener('click', closeForm);
    document.querySelector('#cancel-form').addEventListener('click', closeForm);
    elements.closeDetailModal.addEventListener('click', closePlantDetails);
    elements.modal.addEventListener('click', (event) => {
        if (event.target === elements.modal) {
            closeForm();
        }
    });
    elements.detailModal.addEventListener('click', (event) => {
        if (event.target === elements.detailModal) {
            closePlantDetails();
        }
    });
    elements.editFromDetails.addEventListener('click', () => {
        const plant = plants.find((currentPlant) => currentPlant.id === activeDetailPlantId);
        closePlantDetails();
        if (plant) {
            openForm(plant);
        }
    });
    elements.waterFromDetails.addEventListener('click', () => {
        const plantId = activeDetailPlantId;
        closePlantDetails();
        if (plantId) {
            waterPlant(plantId);
        }
    });
    elements.plantSearch.addEventListener('input', renderAllPlants);
    elements.previousMonth.addEventListener('click', () => handleCalendarNavigation(-1));
    document.querySelector('#next-month').addEventListener('click', () => handleCalendarNavigation(1));
    document.querySelectorAll('[data-filter]').forEach((button) => {
        button.addEventListener('click', () => {
            activeFilter = button.dataset.filter;
            document.querySelectorAll('[data-filter]').forEach((filterButton) => {
                filterButton.classList.toggle('is-selected', filterButton === button);
            });
            renderAllPlants();
        });
    });
    elements.mobileMenu.addEventListener('click', toggleMobileNavigation);
    elements.mobileScrim.addEventListener('click', closeMobileNavigation);
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeForm();
            closePlantDetails();
            closeMobileNavigation();
        }
    });
}

initializeApp();
