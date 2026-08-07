from django.contrib import admin
from .models import Student,User

# Register your models here.



@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ['id', 'name', 'age', 'address']
    search_fields = ['name']
    list_filter = ['age']




@admin.register(User)
class StudentAdmin(admin.ModelAdmin):
    list_display = ['id', 'name', 'age', 'email']
    search_fields = ['name']
    list_filter = ['age']
