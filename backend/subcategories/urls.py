from django.urls import path, include

from .views import ListSubcategoryView, CreateSubcategoryView, UpdateSubcategoryView, DeleteSubctegoryView


urlpatterns = [
    path('subcategories/', ListSubcategoryView.as_view(), name="list-subcategories"),
    path('subcategories/add/', CreateSubcategoryView.as_view(), name="add-subcategories"),
    path('subcategories/edit/<uuid:id>/', UpdateSubcategoryView.as_view(), name="edit-subcategories"),
    path('subcategories/delete/<uuid:id>/', DeleteSubctegoryView.as_view(), name="delete-subcategories"),
]