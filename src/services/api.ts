/**
 * @file api.ts
 * @description Configura y exporta instancias de Axios para conectarse a las APIs de Laravel y Flask.
 * Utiliza variables de entorno definidas en Vite (`.env`) para definir las URL base.
 */
import axios, { AxiosInstance } from 'axios';

/**
 * Crea una instancia de Axios para interactuar con la API de Laravel.
 * 
 * @constant
 * @type {AxiosInstance}
 * @see {@link https://axios-http.com/docs/instance Axios instances}
 */
const laravelApi = axios.create({
  baseURL: import.meta.env.VITE_LARAVEL_API,
  withCredentials: false,
})


/**
 * Crea una instancia de Axios para interactuar con la API de Flask.
 * 
 * @constant
 * @type {AxiosInstance}
 */
const flaskApi = axios.create({
  baseURL: import.meta.env.VITE_FLASK_API,
  withCredentials: false,
})

// Interceptor de solicitud (request) para ambos
const attachTokenInterceptor = (instance: AxiosInstance) => {
  instance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token')
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
      return config
    },
    (error) => Promise.reject(error)
  )

  instance.interceptors.response.use(
    response => response,
    error => {
      if (error.response?.status === 401 || error.response?.status === 403) {
        // Token expirado o no autorizado
        localStorage.removeItem('token')
        localStorage.removeItem('role')
        window.location.href = '/tellevaamonaco';
      }
      return Promise.reject(error)
    }
  )
}

attachTokenInterceptor(laravelApi);

export { laravelApi, flaskApi }
