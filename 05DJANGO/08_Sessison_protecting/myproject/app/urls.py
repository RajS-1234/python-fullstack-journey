from dajngo.urls import path
from .views import *

urlpatterns=[
        path('saveEmployeeForm/',saveEmployeeForm,name="saveEmployeeForm"),
#         path('saveEmployee/',saveEmployee,name="saveEmployee"),       
]