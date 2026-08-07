from django.db import models

# Create your models here.

class student(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    age = models.IntegerField()
    address = models.CharField(max_length=200)


    def __str__(self):
        return self.name
    
class  user(models.Model):
    username = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=15, unique=True)

    def __str__(self):
        return self.username