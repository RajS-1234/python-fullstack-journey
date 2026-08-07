from django.urls import path
from .views import photo_list

urlpatterns = [
    path("photos/", photo_list),
]