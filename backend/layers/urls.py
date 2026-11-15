from django.urls import path, include

from .views import ListLayerView, CreateLayerView, UpdateLayerView, DeleteLayerView


urlpatterns = [
    path('layers/', ListLayerView.as_view(), name="list-layers"),
    path('layers/add/', CreateLayerView.as_view(), name="add-layers"),
    path('layers/edit/<uuid:id>/', UpdateLayerView.as_view(), name="edit-layers"),
    path('layers/delete/<uuid:id>/', DeleteLayerView.as_view(), name="delete-layers"),
    
]
