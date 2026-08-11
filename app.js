let allTwixtors = [];

// Función para cargar los datos desde datos.json
async function loadData() {
    try {
        // Agregamos getTime() para evitar que el celular guarde en caché una versión vieja
        const response = await fetch('datos.json?t=' + new Date().getTime());
        allTwixtors = await response.json();
        renderGrid(allTwixtors);
    } catch (error) {
        document.getElementById('loadingText').innerHTML = "No se pudieron cargar los Twixtors. Puede que aún no haya ninguno subido.";
    }
}

// Función para mostrar las tarjetas
function renderGrid(data) {
    const grid = document.getElementById('twixtorGrid');
    grid.innerHTML = '';
    
    if (data.length === 0) {
        grid.innerHTML = '<div class="col-span-full text-center text-gray-500 py-10">Aún no hay Twixtors subidos. ¡Usa el bot para subir el primero!</div>';
        return;
    }

    data.forEach(item => {
        const card = document.createElement('div');
        card.className = "bg-dark rounded-xl overflow-hidden border border-gray-800 card-hover cursor-pointer fade-in";
        // Al hacer clic, abre la vista individual
        card.onclick = () => openTwixtor(item);
        
        card.innerHTML = `
            <div class="relative h-48">
                <img src="${item.thumbnail}" class="w-full h-full object-cover">
                <div class="absolute top-2 right-2 bg-black/70 px-2 py-1 rounded text-xs text-white">${item.category}</div>
            </div>
            <div class="p-4">
                <h3 class="font-bold text-lg mb-1 truncate">${item.title}</h3>
                <div class="flex justify-between text-gray-400 text-sm mt-3">
                    <span><i class="fa-solid fa-eye"></i> ${item.views}</span>
                    <span><i class="fa-solid fa-download"></i> ${item.downloads}</span>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Abrir Twixtor individual
window.openTwixtor = function(item) {
    document.getElementById('mainView').classList.add('hidden');
    document.getElementById('singleView').classList.remove('hidden');
    
    document.getElementById('singleImg').src = item.thumbnail;
    document.getElementById('singleCat').innerText = item.category;
    document.getElementById('singleTitle').innerText = item.title;
    document.getElementById('singleDesc').innerText = item.description;
    
    // Al no tener servidor, sumamos visualmente las visitas y descargas
    const displayViews = item.views + Math.floor(Math.random() * 3) + 1; 
    document.getElementById('singleViews').innerText = displayViews;
    document.getElementById('singleDownloads').innerText = item.downloads;
    document.getElementById('singleDate').innerText = item.date;
    
    // Botón descargar
    const btn = document.getElementById('downloadBtn');
    btn.onclick = () => {
        document.getElementById('singleDownloads').innerText = item.downloads + 1;
        window.open(item.link, '_blank');
    };
}

// Volver al menú principal
window.goHome = function() {
    document.getElementById('singleView').classList.add('hidden');
    document.getElementById('mainView').classList.remove('hidden');
}

// Filtrar categorías
window.filterCategory = function(cat) {
    // Cambiar color del botón activo
    document.querySelectorAll('.cat-btn').forEach(b => {
        b.classList.remove('bg-primary', 'text-white');
        b.classList.add('bg-gray-800', 'text-gray-300');
    });
    event.target.classList.remove('bg-gray-800', 'text-gray-300');
    event.target.classList.add('bg-primary', 'text-white');

    if(cat === 'Todo') renderGrid(allTwixtors);
    else renderGrid(allTwixtors.filter(t => t.category.toLowerCase() === cat.toLowerCase()));
}

// Buscador
const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    renderGrid(allTwixtors.filter(t => t.title.toLowerCase().includes(term)));
};
document.getElementById('searchInput').addEventListener('input', handleSearch);
document.getElementById('searchInputMobile').addEventListener('input', handleSearch);

// Ejecutar al abrir la página
loadData();
