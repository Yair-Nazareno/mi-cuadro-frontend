// ¿Qué datos necesita el login?
export interface LoginCredentials {
    email:    string
    password: string
}

// ¿Qué datos necesita el registro?
export interface RegisterCredentials {
    name:                  string
    email:                 string
    password:              string
    password_confirmation: string
    phone?:                string   // ? significa opcional
    role?:                 'admin' | 'participante'
    //                      ↑
    //              solo puede ser uno de estos dos valores
    //              si pones otro TypeScript da error
}

// ¿Cómo es un usuario?
export interface User {
    id:         number
    name:       string
    email:      string
    phone:      string | null   // puede ser string o null
    role:       'super_admin' | 'admin' | 'participante'
    created_at: string
    updated_at: string
}

// ¿Qué devuelve Laravel al hacer login?
export interface AuthResponse {
    message: string
    user:    User
    token:   string
}

// ¿Qué devuelve nuestro store al hacer login?
export interface LoginResult {
    success: boolean
    message?: string   // opcional, solo si hay error
}