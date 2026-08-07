from .views import *
from django.urls import path

urlpatterns = [
    path('home/', home),           
    path('about/', about),
    path('contact/', contact),
] 