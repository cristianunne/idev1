import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import type { User } from '../domain/models/User';
import { AuthRepository } from "../infraestructure/auth/authRepository";
import { LoginUseCase } from "../application/auth/loginUseCase";
import { RestoreSessionUseCase } from "../application/auth/restoreSessionUseCase";


const authRepo = new AuthRepository();
const loginUseCase = new LoginUseCase(authRepo);
const restoreSessionUseCase = new RestoreSessionUseCase(authRepo);

//defino la interfaz de estado inicial

interface AuthState {
    user: User | null,
    loading: boolean,
    error: string | null,
    accessToken: string | null,
    isAuthenticated: boolean,
    authChecked: boolean
}

const storedUser = localStorage.getItem("user");


const initialState : AuthState = {
    user: storedUser ? JSON.parse(storedUser) : null,
    loading: false,
    error: null,
    accessToken: null,
    isAuthenticated: false,
    authChecked: false
}


//realizo un asyncTunk
export const login = createAsyncThunk(
        'auth/login', //nombre de la accion
        async({email, password } : {email: string,  password: string}, thunkAPI) => {

            try{
                //ejecuto el login usando el logincaseuse
                const response  = await loginUseCase.execute(email, password);
                
                return response;

            } catch (err: any){
                return thunkAPI.rejectWithValue(err.message);
            }

        }
)

//creo el metodo para restaurar la session
export const restoreSession = createAsyncThunk(
    'auth/restore',
    async(_, thunkAPI) => {

        try{

            const response = await restoreSessionUseCase.execute();
            return response;

        } catch (err: any){
            return thunkAPI.rejectWithValue('SESSION_EXPIRED');
        }
    }


)


const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout(state) {
            state.user = null;
        },
        loginSave(state, action) {
            state.accessToken = action.payload;
            
        },
    },
    extraReducers: (builder) => {

        builder
            .addCase(login.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.loading = false;
                state.accessToken = action.payload.token.accessToken;
                state.user = action.payload.user.user;
                state.isAuthenticated = true;
                state.authChecked = true;
            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
                state.isAuthenticated = false;
                state.authChecked = true;
            })

            .addCase(restoreSession.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(restoreSession.fulfilled, (state, action) => {
                state.accessToken = action.payload.token.accessToken;
                state.user = action.payload.user.user;
                state.isAuthenticated = true;
                state.authChecked = true;
            })
             .addCase(restoreSession.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
                state.isAuthenticated = false;
                state.authChecked = true;
            })

    }

});

export const { logout, loginSave } = authSlice.actions;
export default authSlice.reducer;