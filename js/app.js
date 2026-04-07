const API_URL = 'https://localhost:7027/api/Movies'; // Ajustado según Swagger del usuario
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

let movies = [];

// Elementos del DOM
const moviesGrid = document.getElementById('moviesGrid');
const loadingState = document.getElementById('loadingState');
const searchInput = document.getElementById('searchInput');

/**
 * Obtiene las películas desde la API
 */
async function fetchMovies() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Error al conectar con la API');
        
        movies = await response.json();
        renderMovies(movies);
    } catch (error) {
        console.error('Fetch error:', error);
        moviesGrid.innerHTML = `
            <div class="col-span-full text-center py-20">
                <p class="text-brand-red font-bold text-xl">⚠️ No se pudo conectar con la API</p>
                <p class="text-gray-500 mt-2">Asegúrate de que el proyecto Backend esté corriendo en Visual Studio.</p>
                <button onclick="fetchMovies()" class="mt-4 bg-gray-800 hover:bg-gray-700 px-6 py-2 rounded-full">Reintentar</button>
            </div>
        `;
    } finally {
        loadingState.style.display = 'none';
    }
}

/**
 * Renderiza las tarjetas de películas en el grid
 */
function renderMovies(data) {
    if (data.length === 0) {
        moviesGrid.innerHTML = '<p class="col-span-full text-center py-20 text-gray-500">No se encontraron películas.</p>';
        return;
    }

    moviesGrid.innerHTML = data.map(movie => `
        <div class="bg-gray-900 rounded-lg overflow-hidden shadow-2xl hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(229,9,20,0.2)] transition-all duration-300 cursor-pointer group border border-gray-800 hover:border-gray-700">
            <div class="aspect-[2/3] bg-gray-800 relative">
                <img src="${movie.posterPath || 'https://placehold.co/400x600?text=Sin+Imagen'}" 
                     alt="${movie.titulo}" 
                     class="w-full h-full object-cover"
                     onerror="this.src='https://placehold.co/400x600?text=Sin+Imagen'">
                
                <!-- Overlay en hover -->
                <div class="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm p-4 text-center">
                    <p class="text-xs text-gray-300 line-clamp-6 mb-4">${movie.sinopsis || 'Sin descripción disponible.'}</p>
                </div>
            </div>
            <div class="p-4 bg-gradient-to-t from-gray-900 to-transparent">
                <h3 class="font-bold text-lg line-clamp-1 mb-1 group-hover:text-brand-red transition-colors">${movie.titulo}</h3>
                <div class="flex justify-between items-center text-xs text-gray-400 font-medium">
                    <span class="bg-gray-800 px-2 py-1 rounded">${new Date(movie.releaseDate).getFullYear()}</span>
                    <span class="flex items-center gap-1">
                        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        ${movie.durationMinutes} min
                    </span>
                </div>
            </div>
        </div>
    `).join('');
}

/**
 * Escucha eventos de búsqueda
 */
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = movies.filter(m => 
        m.titulo.toLowerCase().includes(term) || 
        (m.sinopsis && m.sinopsis.toLowerCase().includes(term))
    );
    renderMovies(filtered);
});

// Inicializar
document.addEventListener('DOMContentLoaded', fetchMovies);
