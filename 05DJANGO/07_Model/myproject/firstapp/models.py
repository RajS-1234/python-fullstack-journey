from django.db import models

# Create your models here.

class Employee(models.Model) :
               eno=models.IntegerField()
               ename=models.CharField(max_length=50)
               esalary=models.FloatField()

               def __str__(self):
                       return str(self.ename)