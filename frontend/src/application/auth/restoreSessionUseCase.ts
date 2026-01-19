import { store } from "../../store";
import { loginSave } from "../../store/authSlice";
import type { AuthService } from "./authService";
import type { AuthResponse } from "./types";

export class RestoreSessionUseCase {

    private authService: AuthService;

    constructor(authService: AuthService) {
        this.authService = authService;
    }


    async execute(): Promise<AuthResponse> {

        //tengo que restaurar el accessToken y el usuario
        // Llamamos al servicio de autenticación
        const token = await this.authService.refreshToken();

        
        store.dispatch(loginSave(token.accessToken));

        const user = await this.authService.getUser();

        //la respuesta la mateo a un user como debe ser


        const response = {
            token,
            user
        }

        return response;

    }


}