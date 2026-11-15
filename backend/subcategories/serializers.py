from rest_framework import serializers

from .models import SubCategory

class SubcategorySerializer(serializers.ModelSerializer):


    class Meta:
        model = SubCategory
        fields = [
            "id",
            "name",
            "alias",
            "description",
            "category",
            "active",
            "order",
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