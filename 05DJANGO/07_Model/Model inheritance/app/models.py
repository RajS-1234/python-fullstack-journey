from django.db import models
from django.contrib.auth.models  import AbstractBaseUser,AbstractUser

# Create your models here.

# class TimeStampModel(models.Model):
#     created_at = models.DateTimeField(auto_now_add=True)
#     updated_at = models.DateTimeField(auto_now=True)

#     class Meta:
#         abstract = True

# class Student(TimeStampModel):
#     name = models.CharField(max_length=100)
#     email = models.EmailField(unique=True)

#     def __str__(self):
#         return self.name

# class Teacher(TimeStampModel):
#     name = models.CharField(max_length=100)
#     subject = models.CharField(max_length=100)

#     def __str__(self):
#         return self.name





class CustomUser(AbstractUser):
    email = models.EmailField(unique=True)
    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["username"]

    def __str__(self):
        return self.username