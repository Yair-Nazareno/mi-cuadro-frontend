import axios , {type AxiosInstance} from 'axios';
import type {LoginCredentials, RegisterCredentials, AuthResponse } from '@/types/auth';


// tipo para la instancia de axios
const api: AxiosInstance = axios.create({
    baseURL: 'http://127.0.0.1:8000/api',
    headers: {
        'Content-Type': 'application/json',
        'Accept':        'application/json',
    }
});

api.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token')
            window.location.href = '/login'
        }
        return Promise.reject(error)
    }
)

export const apiAuth = {

    login(credentials: LoginCredentials){

        return api.post<AuthResponse>('/auth/login', credentials)
    },

    register (data: RegisterCredentials) {
        
        return api.post<AuthResponse>('/auth/register', data)
   },

    logout () {
        return api.post<AuthResponse>('/auth/logout')

    },

    me () {
        return api.get<AuthResponse>('/auth/me')
    }
}