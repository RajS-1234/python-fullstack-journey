from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import StudentModelViewSet
from rest_framework.authtoken.views import obtain_auth_token
from .views import CustomAuthToken

router = DefaultRouter()
router.register("students", StudentModelViewSet, basename="student")

urlpatterns = [
    path("", include(router.urls)),
    # path('auth/',include('rest_framework.urls',namespace='rest_framework')),
    # path("api-token-auth/", obtain_auth_token),
    path("api-token-auth/", CustomAuthToken.as_view()),
]


#  http POST http://127.0.0.1:8000/app/api-token-auth/ username=user password=rajneesh123
