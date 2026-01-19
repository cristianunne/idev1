
import type { User } from '../../domain/models/User'


export interface AuthTokens {

    accessToken: string | null
}

export interface UserResponse {
    user: User,
}

export interface AuthResponse {
    user: UserResponse,
    token: AuthTokens
}

