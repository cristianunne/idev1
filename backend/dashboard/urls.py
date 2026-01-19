from django.urls import path

from .views import DashboardView

urlpatterns = [
    path('index/dashboard', DashboardView.as_view()),

]