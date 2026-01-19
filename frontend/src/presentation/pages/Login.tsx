import { Box, VStack, Text } from '@chakra-ui/react'
import { Button, Field, Fieldset, Input, Stack } from "@chakra-ui/react"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from '../hooks/hooks.ts';

import { login } from '../../store/authSlice'
import type { RootState, AppDispatch } from '../../store'

import './Login.css'
import { useEffect } from 'react'


const Login = () => {
    interface FormValues {
        email: string
        password: string
    }

    const { register, handleSubmit } = useForm<FormValues>();

    const dispatch = useAppDispatch();
    const { loading, error, user } = useAppSelector((state: RootState) => state.auth);

    const navigate = useNavigate();

    const onSubmit = async (data: FormValues) => {
        console.log(data); // aquí tenés email y password
        const email: string = data.email;
        const password: string = data.password;
        //const password = 'pass123456';

        try {
            const user = await dispatch(login({ email, password }));
            console.log("Login OK, user:", user);

            // Redirigir a la página principal
            navigate("/");
        } catch (error) {
            console.error("Error de login:", error);
            // Mostrar mensaje de error en la UI
        }

        //dispatch(login({ email, password }));

    };






    return (
        <Box id='Login-container'
            width={'100%'}
            height={'100vh'}

            display={'flex'}
            alignItems={'center'}
            justifyContent={'center'}

        >
            <VStack
                id="Login"
                className='Login'
                padding={'10'}


            >
                <Box w="100%"
                    display={'flex'}
                    justifyContent={'center'}
                    alignContent={'center'}
                    alignItems={'center'}
                    marginBottom={'40px'}
                >
                    <Text textStyle="4xl" fontFamily={'ui-monospace'} fontWeight={'bold'}>Inicio de Sesión</Text>


                </Box>
                <Box w="100%" h="250px">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <Stack gap="5" align="stretch">

                            <Fieldset.Root>
                                <Fieldset.Content>
                                    <Field.Root>
                                        <Field.Label>Email:</Field.Label>
                                        <Input
                                            {...register("email", {
                                                required: "El email es obligatorio"
                                            })}
                                            name="email" type="email" className='input-login' />
                                    </Field.Root>

                                    <Field.Root>
                                        <Field.Label>Password:</Field.Label>
                                        <Input
                                            {...register("password")}
                                            name="password" type="password" className='input-login' />
                                    </Field.Root>

                                </Fieldset.Content>
                            </Fieldset.Root>


                            <Button type="submit" colorPalette={'purple'} variant="surface" marginTop={5}>Iniciar Sesion</Button>
                        </Stack>
                    </form>

                </Box>


            </VStack>

        </Box>
    )
}

export default Login