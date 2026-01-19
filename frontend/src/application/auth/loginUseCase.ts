
import type { AuthService } from "./authService";
import type { AuthResponse } from "./types";
import { store } from "../../store";
import { loginSave } from "../../store/authSlice";
import type { User } from "../../domain/models/User";



export class LoginUseCase {

     private authService: AuthService;

    constructor(authService : AuthService){
        this.authService = authService;
    }

    async execute(email: string, password: string): Promise<AuthResponse>{

        if (!email || !password) {

             throw new Error("Email y contraseña son requeridos");

        }

        // Llamamos al servicio de autenticación
        const token = await this.authService.login(email, password);

        // Guardar en Redux para que el interceptor pueda usarlo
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