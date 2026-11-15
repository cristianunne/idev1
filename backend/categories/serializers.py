from rest_framework import serializers

from .models import Category

class CategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = Category
        fields = [
            "id",
            "name",
            "alias",
            "description",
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