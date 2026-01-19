from django.db import models
import uuid

# Create your models here.


#voy a utilizar una tabla para guardar los servicios
class IdeServices(models.Model):
    
    name = models.CharField("Services name", blank=False, null=False, unique=True, max_length=100)
    url = models.CharField("URL", blank=False, null=False, unique=False)
    description = models.CharField("Description", null=False, max_length=300)
    user_uuid = models.UUIDField(null=False, blank=False, verbose_name="Usuario UUID", help_text="UUID del usuario que creó la categoría")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)



