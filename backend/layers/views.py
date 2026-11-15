from django.shortcuts import get_object_or_404, render

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework import permissions

from .models import Layer
from .serializers import LayerSerializer

# Create your views here.
class ListLayerView(APIView):
    
    permissions_classes = (permissions.IsAuthenticated,)

    def get(self, request, format=None):
        
        layers = Layer.objects.all().order_by("name")


        serializer = LayerSerializer(
            layers,
            many = True
        )

        data = serializer.data

        return Response(data)

class CreateLayerView(APIView):

    permissions_classes = (permissions.IsAuthenticated,)

    def post(self, request, format=None):
        serializer = LayerSerializer(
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


class UpdateLayerView(APIView):
    permissions_classes = (permissions.IsAuthenticated,)

    def patch(self, request, id, format=None):
        
        try:
            layers = Layer.objects.get(id=id)

            serializer = LayerSerializer(
                layers,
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
            

        except Layer.DoesNotExist:
            return Response(
                    {"detail": "Layer not found."},
                    status=status.HTTP_404_NOT_FOUND )
        

class DeleteLayerView(APIView):

    permission_classes = (permissions.IsAuthenticated,)

    def delete(self, reques, id, formar=None):

        try:

            layer = Layer.objects.get(id=id)
            layer.delete()

            return Response(
                {"detail": "Layer deleted successfully."}, 
                status=status.HTTP_204_NO_CONTENT)
            
        
        except Layer.DoesNotExist:
            return Response(
                {"detail": "Layer not found."},
                status=status.HTTP_404_NOT_FOUND 
            )