from django.urls import path
from .views import *

urlpatterns = [
    path('home/', home,name='home'),
    path('EmployeeList/', EmployeeList, name='employeeList'),
    path('save-Employee/',saveEmployeeForm, name='saveEmployeeForm'),
    path('save-Employee-form/',saveEmployee, name='saveEmployee'),
    path('updateEmployeeform/',updateEmployeeform, name='updateEmployeeForm'),
    path('deleteEmployee/',deleteEmployee, name='deleteEmployee'),
    path('updateEmployee/',updateEmployee, name='updateEmployee'),
    path('validate-login/',loginvalidate,name='loginvalidate'),
    path('signup/',signup,name='signup'),   
    path('validate-signup/',signupvalidate,name='signupvalidate'),
]
