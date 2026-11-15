from rest_framework import serializers

from .models import IdeServices

class IdeServicesSerializer(serializers.ModelSerializer):

    class Meta:
        model= IdeServices
        fields = [
            "id",
            "name",
            "url",
            "description",
            "user_uuid",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "user_uuid",
            "created_at",
            "updated_at",
        ]