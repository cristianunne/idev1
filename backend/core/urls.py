

from django.contrib import admin
from django.urls import path, include



urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('dashboard.urls')),
    path('', include('configurations.urls')),
    path('', include('categories.urls')),
    path('', include('subcategories.urls')),
    path('', include('layers.urls')),
]
