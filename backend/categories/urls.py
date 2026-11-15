from django.urls import path, include

from .views import ListCategoryView, CreateCategoryView, UpdateCategoryView, DeleteCategoryView


urlpatterns = [
    path('categories/', ListCategoryView.as_view(), name="list-categories"),
    path('categories/add/', CreateCategoryView.as_view(), name="add-categories"),
    path('categories/edit/<uuid:id>/', UpdateCategoryView.as_view(), name="edit-categories"),
    path('categories/delete/<uuid:id>/', DeleteCategoryView.as_view(), name="delete-categories"),

]