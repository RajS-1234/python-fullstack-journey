from rest_framework import viewsets
from rest_framework.authentication import (
    BaseAuthentication,
    BasicAuthentication,
    SessionAuthentication,
    TokenAuthentication
)

from rest_framework.permissions import (
    IsAuthenticated,
    IsAdminUser,
    AllowAny,
    IsAuthenticatedOrReadOnly,
    DjangoModelPermissions,
    DjangoModelPermissionsOrAnonReadOnly,
    DjangoObjectPermissions,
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
    # User must send a valid username and password in every api access
    # authentication_classes = [BasicAuthentication]
   
    # User must be logged in using Django Session Authentication.
    # authentication_classes = [SessionAuthentication]

    # User must send a valid authentication token in the
    # Authorization header to access this API.
    authentication_classes = [TokenAuthentication]



    # ---------------- Permissions ----------------

    # 1. Only authenticated (logged-in) users can access all API methods.
    permission_classes = [IsAuthenticated]

    # 2. Only Admin users (is_staff=True) can access the API.
    # permission_classes = [IsAdminUser]

    # 3. Anyone can access the API (No login required).
    # permission_classes = [AllowAny]

    # 4. Everyone can read (GET, HEAD, OPTIONS),
    #    but login is required for POST, PUT, PATCH, DELETE.
    # permission_classes = [IsAuthenticatedOrReadOnly]

    # 5. Uses Django model permissions.
    #    User must be authenticated and have model permissions.
    #
    #    Required permissions:
    #    GET    -> view_student
    #    POST   -> add_student
    #    PUT    -> change_student
    #    PATCH  -> change_student
    #    DELETE -> delete_student
    #
    # permission_classes = [DjangoModelPermissions]

    # 6. Anonymous users can only READ data.
    #    Authenticated users must have the required Django model permissions.
    #
    #    Anonymous:
    #       GET, HEAD, OPTIONS ✔
    #
    #    Authenticated:
    #       GET    -> view_student
    #       POST   -> add_student
    #       PUT    -> change_student
    #       PATCH  -> change_student
    #       DELETE -> delete_student
    #
    # permission_classes = [DjangoModelPermissionsOrAnonReadOnly]
