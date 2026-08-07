from django.contrib import admin
from .models import Register

# Register your models here.

admin.site.register(Register)

class RegisterAdmin(admin.ModelAdmin):
    list_display = ('username', 'email', 'password')  # Display these fields in the admin list view
