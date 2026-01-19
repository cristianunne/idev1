import jwt
from django.conf import settings
from rest_framework import authentication, exceptions
import requests


class JWTFromAuthServiceAuthentication(authentication.BaseAuthentication):
    """
    Autenticación JWT centralizada para todas las apps del stack.
    Valida tokens emitidos por el AuthService.
    """

    def authenticate(self, request):
        auth_header = authentication.get_authorization_header(request).decode('utf-8')

        if not auth_header or not auth_header.startswith('JWT '):
            return None
        

        token = auth_header.split(' ')[1]

      

        try:
            payload = jwt.decode(token, settings.AUTH_SERVICE_SECRET_KEY, algorithms=["HS256"])
        except jwt.ExpiredSignatureError:
            raise exceptions.AuthenticationFailed('El token ha expirado.')
        except jwt.InvalidTokenError:
            raise exceptions.AuthenticationFailed('Token inválido.')

        # Opcional: validar token con el AuthService (para ver si fue revocado)
        try:
            response = requests.post(
                f"http://localhost:8000/auth/jwt/verify/",
                json={"token": token},  # <-- aquí va en el body
                headers={"Content-Type": "application/json"},
                timeout=3
            )

            if response.status_code != 200:
                raise exceptions.AuthenticationFailed('Token no válido según AuthService.')
        except requests.exceptions.RequestException:
            raise exceptions.AuthenticationFailed('Error al contactar AuthService.')

        # Usuario temporal (puede ampliarse con una clase UserProxy)
        user = type('TempUser', (), {})()
        user.id = payload.get("user_id")
        user.email = payload.get("email")
        user.is_authenticated = True


        return (user, None)
