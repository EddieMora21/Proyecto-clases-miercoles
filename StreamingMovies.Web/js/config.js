// ============================================
// CONFIGURACIÓN CENTRALIZADA - UIA Streaming
// ============================================

window.API_CONFIG = {
    BASE_URL: 'http://localhost:5000',
    
    get API_URL() {
        return `${this.BASE_URL}/api/Movies`;
    },
    
    get AUTH_URL() {
        return `${this.BASE_URL}/api/Auth/login`;
    },
    
    IMAGE_BASE_URL: 'https://image.tmdb.org/t/p/w500'
};

// Alias para compatibilidad global (usando var para global scope)
var API_URL = window.API_CONFIG.API_URL;
var AUTH_URL = window.API_CONFIG.AUTH_URL;
var IMAGE_BASE_URL = window.API_CONFIG.IMAGE_BASE_URL;
