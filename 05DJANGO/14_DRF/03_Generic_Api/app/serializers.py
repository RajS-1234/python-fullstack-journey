from rest_framework import serializers
from .models import Student


class StudentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Student
        fields = [
            "id",
            "username",
            "email",
            "age",
        ]

    # Field level validation
    def validate_username(self, value):
        if len(value) < 3:
            raise serializers.ValidationError(
                "Username must contain at least 3 characters."
            )

        if not value.isalpha():
            raise serializers.ValidationError(
                "Username should contain only alphabets."
            )

        return value


    def validate_email(self, value):
        if not value.endswith("@gmail.com"):
            raise serializers.ValidationError(
                "Only Gmail addresses are allowed."
            )

        return value


    def validate_age(self, value):
        if value < 18:
            raise serializers.ValidationError(
                "Age must be 18 or above."
            )

        if value > 60:
            raise serializers.ValidationError(
                "Age must be below 60."
            )

        return value