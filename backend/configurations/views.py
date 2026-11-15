
from django.shortcuts import get_object_or_404, render

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework import permissions

#traigo el modelo y el serializer
from .models import IdeServices
from .serializers import IdeServicesSerializer



# Create your views here.
#creare los enalces para almacenar un service
class ListServicesView(APIView):
    permission_classes = (permissions.IsAuthenticated, )

    #defino un metodo get que me permite traer os datos
    def get(self, request, format=None):
        #ontengo los datos de los servicios registrados
        services = IdeServices.objects.all().order_by("-created_at")

         # Serializo los servicios
        serializer = IdeServicesSerializer(
            services,
            many=True
        )

        data = serializer.data

        return Response(data)

class CreateServicesView(APIView):
    permission_classes = (permissions.IsAuthenticated, )

    def post(self, request):
        
        serilizer = IdeServicesSerializer(
            data = request.data
        )

        
        if serilizer.is_valid():

    
            #almaceno y tmb agrego el uuid del usuario
            serilizer.save(
                user_uuid = request.user.id
            )

            return Response(
                serilizer.data,
                status=201
            )
        
        return Response(
            serilizer.errors,
            status=400
        )





class UpdateServicesView(APIView):
    permission_classes = (permissions.IsAuthenticated, )

    def patch(self, request, id, format=None):
        try:
            #traigo el objeto de la base de datos
            service = IdeServices.objects.get(id=id)
            serializer = IdeServicesSerializer(
                service,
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




        except IdeServices.DoesNotExist:
            return Response(
                    {"detail": "Service not found."},
                    status=status.HTTP_404_NOT_FOUND )


class DeleteServicesView(APIView):
    permission_classes = (permissions.IsAuthenticated, )


    def delete(self, request, id, format=None):

        try:
            service = IdeServices.objects.get(id=id)

            service.delete()

            return Response(
                {"detail": "Service deleted successfully."}, 
                status=status.HTTP_204_NO_CONTENT)



        except IdeServices.DoesNotExist:
            return Response(
                {"detail": "Service not found."},
                status=status.HTTP_404_NOT_FOUND 
            )