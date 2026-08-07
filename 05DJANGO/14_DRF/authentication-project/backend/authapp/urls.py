from django.urls import path

from .views import (
    check_auth_view,
    csrf_view,
    forgot_password_view,
    login_view,
    logout_view,
    me_view,
    register_view,
)

urlpatterns = [
    path('csrf/', csrf_view, name='csrf'),
    path('register/', register_view, name='register'),
    path('login/', login_view, name='login'),
    path('logout/', logout_view, name='logout'),
    path('forgot-password/', forgot_password_view, name='forgot-password'),
    path('me/', me_view, name='me'),
    path('check-auth/', check_auth_view, name='check-auth'),
]
