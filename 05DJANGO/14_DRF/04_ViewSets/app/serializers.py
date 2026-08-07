from rest_framework import serializers
from .models import Student


class StudentSerializer(serializers.ModelSerializer):

    class Meta:
        model = Student
        fields = "__all__"

    # Name Validation
    def validate_name(self, value):
        if len(value.strip()) < 3:
            raise serializers.ValidationError(
                "Name must contain at least 3 characters."
            )
        return value.title()

    # Age Validation
    def validate_age(self, value):
        if value < 18:
            raise serializers.ValidationError(
                "Age must be at least 18."
            )
        if value > 60:
            raise serializers.ValidationError(
                "Age cannot be greater than 60."
            )
        return value

    # Salary Validation
    def validate_salary(self, value):
        if value <= 0:
            raise serializers.ValidationError(
                "Salary must be greater than 0."
            )
        return value
