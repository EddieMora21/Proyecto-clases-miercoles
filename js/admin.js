const API_URL = 'https://localhost:7027/api/Movies';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const token = localStorage.getItem('uia_token');
const user = localStorage.getItem('uia_user');

// Seguridad: Redirigir si no hay token
if (!token) {
    window.location.href = 'login.html';
}

document.getElementById('userNameDisplay').innerText = user || 'Admin';

const adminMoviesTable = document.getElementById('adminMoviesTable');
const tableLoading = document.getElementById('tableLoading');
const logoutBtn = document.getElementById('logoutBtn');

/**
 * Cerrar Sesión
 */
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('uia_token');
    localStorage.removeItem('uia_user');
    window.location.href = 'index.html';
});

/**
 * Cargar Películas en la Tabla
 */
async function loadAdminMovies() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        renderAdminTable(data);
    } catch (error) {
        console.error('Error loading movies:', error);
    } finally {
        tableLoading.style.display = 'none';
    }
}

function renderAdminTable(data) {
    adminMoviesTable.innerHTML = data.map(movie => `
        <tr class="hover:bg-white/5 transition-colors group">
            <td class="px-6 py-4">
                <img src="${movie.posterPath || 'https://placehold.co/100x150?text=?'}" 
                     class="w-10 h-14 object-cover rounded shadow-lg"
                     onerror="this.src='https://placehold.co/100x150?text=?'">
            </td>
            <td class="px-6 py-4 font-bold text-gray-200">${movie.titulo}</td>
            <td class="px-6 py-4 text-gray-500">${new Date(movie.releaseDate).getFullYear()}</td>
            <td class="px-6 py-4 text-gray-500">${movie.durationMinutes} min</td>
            <td class="px-6 py-4 text-right">
                <button onclick="deleteMovie(${movie.id})" class="text-gray-500 hover:text-brand-red p-2 transition-colors">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
            </td>
        </tr>
    `).join('');
}

/**
 * Eliminar Película (Acción Protegida)
 */
async function deleteMovie(id) {
    if (!confirm('¿Estás seguro de eliminar esta película?')) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.status === 401) {
            alert('Sesión expirada o no autorizada');
            window.location.href = 'login.html';
            return;
        }

        if (response.ok) {
            alert('Película eliminada correctamente');
            loadAdminMovies();
        } else {
            alert('Error al eliminar');
        }
    } catch (error) {
        console.error('Delete error:', error);
    }
}

// Inicializar
document.addEventListener('DOMContentLoaded', loadAdminMovies);
