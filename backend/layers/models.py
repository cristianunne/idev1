from django.db import models
import uuid

from subcategories.models import SubCategory
from configurations.models import IdeServices

class Layer(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    sub_category = models.ForeignKey(
        SubCategory,
        on_delete=models.SET_NULL,  # Si se borra la subcategoría, el layer NO se borra
        null=True,
        blank=True,
        related_name="layers",
        verbose_name="Subcategoría"
    )
    name = models.CharField(max_length=100, null=False, blank=False, verbose_name="Nombre")
    alias = models.CharField(max_length=30, null=False, blank=False, verbose_name="Alias")
    url = models.CharField(max_length=1000, null=False, blank=False, verbose_name="URL")
    attribution = models.CharField(max_length=1000, null=True, blank=True, verbose_name="Attribution")
    subdomain = models.CharField(max_length=300, null=True, blank=True, verbose_name="Subdomain")
    minzoom = models.IntegerField(null=True, blank=True, verbose_name="Min Zoom")
    maxzoom = models.IntegerField(null=True, blank=True, verbose_name="Max Zoom")
    format = models.CharField(max_length=50, null=True, blank=True, verbose_name="Formato")
    time = models.CharField(max_length=100, null=True, blank=True, verbose_name="Time")
    tilematrixset = models.CharField(max_length=100, null=True, blank=True, verbose_name="Tile Matrix Set")
    opacity = models.DecimalField(max_digits=3, decimal_places=2, null=True, blank=True, verbose_name="Opacidad")
    user_uuid = models.UUIDField(null=False, blank=False, verbose_name="Usuario UUID", help_text="UUID del usuario que creó el layer")
    active = models.BooleanField(default=True, verbose_name="Activo")
    order = models.IntegerField(default=0, verbose_name="Orden")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    ide_services = models.ForeignKey(
        IdeServices,
        on_delete=models.SET_NULL,  # Si se borra la IDEServices, el layer NO se borra
        null=True,
        blank=True,
        related_name="layers",
        verbose_name="Ideservices"
    )

    class Meta:
        verbose_name = "Layer"
        verbose_name_plural = "Layers"
        ordering = ['order', 'name']

    def __str__(self):
        return self.name