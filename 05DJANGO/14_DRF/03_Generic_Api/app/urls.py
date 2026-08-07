from django.urls import path
from .views import StudentListAPI

urlpatterns = [
    path("students/", StudentListAPI.as_view(), name="student-list"),
     path("students/<int:id>", StudentListAPI.as_view(), name="student-list"),
]