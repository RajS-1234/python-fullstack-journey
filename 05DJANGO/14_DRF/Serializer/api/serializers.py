from rest_framework import serializers
from .models import Student

class StudentSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=20)
    age = serializers.IntegerField()
    address = serializers.CharField(max_length=255)

    def create(self, validated_data):
        print(validated_data) # all the data in the form of dictonary
        return Student.objects.create(**validated_data)
    
    
    def update(self, instance, validated_data):

        instance.name = validated_data.get(
            "name",
            instance.name
        )

        instance.age = validated_data.get(
            "age",
            instance.age
        )

        instance.address = validated_data.get(
            "address",
            instance.address
        )

        instance.save()

        return instance


class UserSerializer(serializers.Serializer) :
     name = serializers.CharField(max_length=20)
     email = serializers.EmailField()
     age = serializers.IntegerField()
