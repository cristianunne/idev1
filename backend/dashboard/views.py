from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework import permissions


class DashboardView(APIView):
    permissions_classes = (permissions.IsAuthenticated)
    def get(self, request):
        return Response({
            "message": f"Bienvenido {request.user.id}, estás autenticado!"
        })
