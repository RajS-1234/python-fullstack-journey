from django.urls import path
from .views import *

urlpatterns=[
         path('templates-variable/',templates_varible_access),
         path('templates-filters/',templates_filters),      
]