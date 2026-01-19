import axios from "axios";
import type { AxiosInstance } from "axios";
import type { AuthService } from "../../application/auth/authService";
import type { AuthTokens, UserResponse } from "../../application/auth/types";

import { store } from "../../store";
import type { User } from "../../domain/models/User";




export class AuthRepository implements AuthService {


    //esto definire como variable de entorno
    private urlAPI = 'http://localhost:8000';

    private api: AxiosInstance;

    constructor() {
        this.api = axios.create({
            baseURL: this.urlAPI, // Cambia por tu backend
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            withCredentials: true
        });

        // INTERCEPTOR: solo agrega Authorization si hay token
        this.api.interceptors.request.use((config) => {
            const token = store.getState().auth.accessToken;
            if (token) {
                config.headers.Authorization = `JWT ${token}`;
            }
            return config;
        });
    }

    async login(email: string, password: string): Promise<AuthTokens> {


        const body = JSON.stringify({
            email,
            password
        });


        //const { data } = await this.api.post("/auth/jwt/create/", { email, password });
        //const res  = await axios.post(`${this.urlAPI}/auth/login/`, body, config)
        const res = await this.api.post('/auth/login/', body)

        //tengo que hacer una llamada a me, la hago aca y veo despue ssi la separo
        /*const config2 = {
            headers: {
                'Authorization' : `JWT ${res.data.access}`,
                'Accept' : 'application/json'
            }
        }

        console.log(res.data);*/


        //const data_user = await axios.get(`${this.urlAPI}/auth/users/me/`, config2)
        //const data_user = await this.getUser();

        //console.log(data_user);


        return {

            accessToken: res.data.access,

        };

    }

    async getUser(): Promise<UserResponse> {
        const res = await this.api.get("/auth/users/me/");

        //tengo que devolver un user responde adecuado
        const user: User = {
            id: res.data.id,
            email: res.data.email,
            first_name: res.data.first_name,
            last_name: res.data.last_name
        }


        return {
            user: user
        }
    }


    async refreshToken(): Promise<AuthTokens> {

        //auth/jwt/refresh/

        const res = await this.api.post(
            "/auth/refresh/",
            {},
            { withCredentials: true }
        )

        return {

            accessToken: res.data.access,

        };


    }


    async logout(): Promise<void> {

        //limpio el local estorage
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
    }

}