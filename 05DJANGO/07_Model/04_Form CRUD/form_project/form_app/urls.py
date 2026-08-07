from django.urls import path
from .views import *

urlpatterns = [
    path('home/', home),
    path('EmployeeList/', EmployeeList),
    path('save-Employee/',Employee_form),
    path('save-Employee-form/',saveEmployee),
    path('updateEmployeeform/',updateEmployeeform), 
    path('deleteEmployee/',deleteEmployee),
    path('updateEmployee/',updateEmployee),
]
