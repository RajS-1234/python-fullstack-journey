from django.urls import path
from .views import *


urlpatterns = [
    path('about/', about, name='about'),
    path('contact/',contact, name='contact'),
    path("signup/",signup, name="signup"),
    path('signin',signin,name='signin'),
    path("logout/",logout_user, name="logout"),
     path("password-reset/",password_reset,name="password_reset",),
]