from django.db import models


# Create your models here.

class Student(models.Model) :
               username = models.CharField()
               email = models.EmailField()
               age = models.IntegerField()
