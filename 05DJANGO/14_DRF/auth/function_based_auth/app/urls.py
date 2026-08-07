
from django.urls import path
from .views import student_view

urlpatterns = [
    path('students/<int:id>/',student_view),
    path('students/',student_view),
]


