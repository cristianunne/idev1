//only signature method definition
import type { AuthResponse, AuthTokens, UserResponse } from "./types";

export interface AuthService {
    login(email: string, password: string) : Promise<AuthTokens>,
    logout() : Promise<void>,
    getUser() : Promise<UserResponse>

    refreshToken() : Promise<AuthTokens>
}