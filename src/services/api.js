import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1',
});

api.interceptors.request.use((config) => {
    const sesion = JSON.parse(localStorage.getItem('gv_sesion') || 'null');
    if (sesion?.token) {
        config.headers.Authorization = `Bearer ${sesion.token}`;
    }
    return config;
});

api.interceptors.response.use(
    (res) => res,
    (error) => {
        const enLogin = error.config?.url?.includes('/auth/');
        const hayToken = Boolean(localStorage.getItem('gv_sesion'));
        // Solo se cierra la sesión si había token (vencido o inválido); así no se recarga en bucle.
        if (error.response?.status === 401 && !enLogin && hayToken) {
            localStorage.removeItem('gv_sesion');
            if (window.location.pathname !== '/login') window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export function mensajeError(error) {
    const data = error.response?.data;
    if (!error.response) return 'No se pudo conectar con el servidor. ¿Está encendido el backend?';
    if (data?.error) return data.error;
    if (data?.message) return data.message;
    if (data && typeof data === 'object') return Object.values(data).join(' · ');
    return 'Ocurrió un error inesperado.';
}

export default api;