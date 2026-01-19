from django.db import models
import uuid

from categories.models import Category

class SubCategory(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name="subcategories", verbose_name="Categoría")
    name = models.CharField(max_length=100, null=False, blank=False, verbose_name="Nombre")
    alias = models.CharField(max_length=30, null=False, blank=False, verbose_name="Alias", help_text="Nombre corto para mostrar en el front")
    description = models.TextField(null=True, blank=True, verbose_name="Descripción")
    active = models.BooleanField(default=True, verbose_name="Activo")
    order = models.IntegerField(default=0, verbose_name="Orden")

    user_uuid = models.UUIDField(null=True, blank=True, verbose_name="Usuario UUID", help_text="UUID del usuario que creó la subcategoría")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Subcategoría"
        verbose_name_plural = "Subcategorías"
        ordering = ['order', 'name']

    def __str__(self):
        return f"{self.category.name} → {self.name}"

