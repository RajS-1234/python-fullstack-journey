from .views import *
from django.urls import path

urlpatterns = [
          path('about/', about),
          path('contact/', contact),
          path('create/',create),
          path('read/',read),
          path('update/',update),
          path('delete/',delete)
]