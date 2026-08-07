from django.contrib import admin
from .models import students

# Register your models here.

# admin.site.register(students)
@admin.register(students)
class stuentsadmin(admin.ModelAdmin) :
               list_display=('name','age','email')
               search_fields=('name','age')
               list_filter=('age','email')
