from django.urls import path, include

from .views import CreateServicesView, ListServicesView, UpdateServicesView, DeleteServicesView

urlpatterns = [
 
    path('configurations/services/', ListServicesView.as_view(), name="list-services"),
    path('configurations/services/add/', CreateServicesView.as_view(), name="add-services"),
    path('configurations/services/edit/<int:id>/', UpdateServicesView.as_view(), name="edit-services"),
    path('configurations/services/delete/<int:id>/', DeleteServicesView.as_view(), name="delete-services")
]