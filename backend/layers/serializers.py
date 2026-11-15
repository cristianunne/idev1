from rest_framework import serializers

from .models import Layer

class LayerSerializer(serializers.ModelSerializer):


    class Meta:
        model = Layer
        fields = [
            "id",
            "name",
            "alias",
            "url",
            "attribution",
            "sub_category",
            "subdomain",
            "minzoom",
            "maxzoom",
            "format",
            "time",
            "tilematrixset",
            "opacity",
            "active",
            "order",
            "user_uuid",
            "created_at",
            "updated_at",
            "ide_services",
        ]

        read_only_fields = [
            "id",
            "user_uuid",
            "created_at",
            "updated_at",
        ]