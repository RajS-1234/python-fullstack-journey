from rest_framework import viewsets
from rest_framework.authentication import (
    TokenAuthentication
)
from rest_framework.permissions import (
    IsAuthenticated,
)
from .models import Student
from .serializers import StudentSerializer
from rest_framework.authtoken.views import ObtainAuthToken
from rest_framework.authtoken.models import Token
from rest_framework.response import Response

class CustomAuthToken(ObtainAuthToken):
    def post(self, request, *args, **kwargs):
        serializer = self.serializer_class(data=request.data,
                                           context={'request': request})
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        token, created = Token.objects.get_or_create(user=user)
        return Response({
            'token': token.key,
            'user_id': user.pk,
            'email': user.email
        })


class StudentModelViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer

    # ---------------- Authentication ----------------
    
    # User must send a valid authentication token in the
    # Authorization header to access this API.
    authentication_classes = [TokenAuthentication]



    # ---------------- Permissions ----------------

    # 1. Only authenticated (logged-in) users can access all API methods.
    permission_classes = [IsAuthenticated]

