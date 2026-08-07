from django.db import models

# Create your models here.

# models.py

class Student(models.Model):
    name = models.CharField(max_length=100)
    age = models.IntegerField()
    address = models.TextField(max_length=50)
    state = models.TextField(max_length=20)


class User(models.Model) :
    name = models.CharField(max_length=20)
    email = models.EmailField()
    age = models.IntegerField()
    address = models.TextField()
    salary = models.FloatField(max_length=10)
