from django.db import models

# Create your models here.
class student(models.Model) :
               name=models.CharField(max_length=30)
               age=models.IntegerField()
               email=models.EmailField()

               def __str__(self):
                       return self.name  

class User(models.Model) :
        name=models.CharField(max_length=20)
        password=models.CharField(max_length=20)

        def __str__(self) :
                return self.name