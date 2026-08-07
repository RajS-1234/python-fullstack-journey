from django.urls import path
from .views import *


urlpatterns=[
    path('student/',student_form,name='student_form'),
]