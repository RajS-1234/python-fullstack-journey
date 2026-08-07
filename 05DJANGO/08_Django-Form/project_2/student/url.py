from django.urls import path
from .views import all_forms_fields          

urlpatterns = [
    path('all-fields/', all_forms_fields, name='all_forms_fields')
]