from django.shortcuts import get_object_or_404, render

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework import permissions

from .models import SubCategory
from .serializers import SubcategorySerializer


class ListSubcategoryView(APIView):
    
    permissions_classes = (permissions.IsAuthenticated,)

    def get(self, request, format=None):
        
        subcategories = SubCategory.objects.all().order_by("name")


        serializer = SubcategorySerializer(
            subcategories,
            many = True
        )

        data = serializer.data

        return Response(data)




class CreateSubcategoryView(APIView):

    permissions_classes = (permissions.IsAuthenticated,)

    def post(self, request, formar=None):

        serializer = SubcategorySerializer(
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



class UpdateSubcategoryView(APIView):

    permissions_classes = (permissions.IsAuthenticated,)

    def patch(self, request, id, format=None):
        
        try:
            subcategory = SubCategory.objects.get(id=id)

            serializer = SubcategorySerializer(
                subcategory,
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

        except SubCategory.DoesNotExist:
            return Response(
                    {"detail": "SubCategory not found."},
                    status=status.HTTP_404_NOT_FOUND )




class DeleteSubctegoryView(APIView):

    permissions_classes = (permissions.IsAuthenticated,)

    def delete(self, reques, id, formar=None):

        try:

            subcategory = SubCategory.objects.get(id=id)
            subcategory.delete()

            return Response(
                {"detail": "SubCategory deleted successfully."}, 
                status=status.HTTP_204_NO_CONTENT)
            

        except SubCategory.DoesNotExist:
            return Response(
                {"detail": "SubCategory not found."},
                status=status.HTTP_404_NOT_FOUND 
            )