from django.db import models
import uuid

# Create your models here.

class IdeBaseLayers(models.Model):
    # ---------------------
    # Identificación / metadata
    # ---------------------
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    nombre = models.CharField(max_length=100, null=False, blank=False, verbose_name="Nombre")
    description = models.TextField(null=True, blank=True, verbose_name="Descripción")
    url = models.CharField(max_length=2000, null=False, blank=False, verbose_name="URL")
    attribution = models.CharField(max_length=1000, null=False, blank=False, verbose_name="Attribution")
    subdomain = models.CharField(max_length=300, null=True, blank=True, verbose_name="Subdomain")

    # ---------------------
    # Configuración de Tiles / Zoom
    # ---------------------
    minzoom = models.IntegerField(null=True, blank=True, verbose_name="Min Zoom")
    maxzoom = models.IntegerField(null=True, blank=True, verbose_name="Max Zoom")
    format = models.CharField(max_length=50, null=True, blank=True, verbose_name="Format")
    tilematrixset = models.CharField(max_length=100, null=True, blank=True, verbose_name="Tile Matrix Set")
    time = models.CharField(max_length=100, null=True, blank=True, verbose_name="Time")
    opacity = models.DecimalField(max_digits=4, decimal_places=2, null=True, blank=True, verbose_name="Opacity")

    # ---------------------
    # Estado / Control
    # ---------------------
    active = models.BooleanField(default=True, verbose_name="Activo")
    is_default = models.BooleanField(default=False, verbose_name="Predeterminado", help_text="Si es True, se usa como base layer por defecto")
    order = models.IntegerField(default=0, verbose_name="Orden", help_text="Orden en que se muestra en la interfaz")

    # ---------------------
    # Usuario
    # ---------------------
    user_uuid = models.UUIDField(null=False, blank=True, verbose_name="Usuario UUID")

    # ---------------------
    # Auditoría
    # ---------------------
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    # ---------------------
    # Métodos
    # ---------------------
    def set_as_default(self):
        """
        Marca este BaseLayer como default y pone los demás en False.
        Funciona tanto al crear como al editar.
        """
        IdeBaseLayers.objects.exclude(pk=self.pk).update(is_default=False)
        self.is_default = True
        self.save()

    class Meta:
        verbose_name = "Base Layer"
        verbose_name_plural = "Base Layers"
        ordering = ['order', 'nombre']

    def __str__(self):
        return self.nombre
