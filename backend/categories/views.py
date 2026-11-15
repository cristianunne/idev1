from django.shortcuts import get_object_or_404, render

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework import permissions

from .models import Category
from .serializers import CategorySerializer

class ListCategoryView(APIView):

    permissions_classes = (permissions.IsAuthenticated,)

    def get(self, request, format=None):

        categories = Category.objects.all().order_by("name")

        serializer = CategorySerializer(
            categories,
            many = True
        )

        data = serializer.data

        return Response(data)


class CreateCategoryView(APIView):

    permission_classes = (permissions.IsAuthenticated, )
    
    def post(self, request, format=None):
        serializer = CategorySerializer(
            data = request.data
        )

        if serializer.is_valid():

    
            #almaceno y tmb agrego el uuid del usuario
            serializer.save(
                user_uuid = request.user.id
            )

            return Response(
                serializer.data,
                status=201
            )
        
        return Response(
            serializer.errors,
            status=400
        )


class UpdateCategoryView(APIView):

    permission_classes = (permissions.IsAuthenticated,)
    
    def patch(self, request, id, format=None):
        
        try:
            category = Category.objects.get(id=id)

            serializer = CategorySerializer(
                category,
                data=request.data,
                partial=True
            )

            if serializer.is_valid():
                serializer.save()

                return Response(
                    serializer.data,
                    status=status.HTTP_200_OK
                )

            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST
            )
            

        except Category.DoesNotExist:
            return Response(
                    {"detail": "Category not found."},
                    status=status.HTTP_404_NOT_FOUND )


class DeleteCategoryView(APIView):
    
    permission_classes = (permissions.IsAuthenticated,)

    def delete(self, reques, id, formar=None):

        try:

            category = Category.objects.get(id=id)
            category.delete()

            return Response(
                {"detail": "Category deleted successfully."}, 
                status=status.HTTP_204_NO_CONTENT)
            

        
        except Category.DoesNotExist:
            return Response(
                {"detail": "Category not found."},
                status=status.HTTP_404_NOT_FOUND 
            )