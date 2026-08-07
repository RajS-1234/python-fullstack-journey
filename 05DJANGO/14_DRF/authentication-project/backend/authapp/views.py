import json
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.middleware.csrf import get_token
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from .serializers import ForgotPasswordSerializer, LoginSerializer, RegisterSerializer


@api_view(['GET'])
@permission_classes([AllowAny])
def csrf_view(request):
    """Force Django to set the csrftoken cookie for the browser."""
    get_token(request)
    return JsonResponse({'message': 'CSRF cookie set'})


@api_view(['POST'])
@permission_classes([AllowAny])
def register_view(request):
    """Create a new user and log them in using Django session auth."""
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()

        # This is the most important part of session authentication.
        # Django creates a session for the authenticated user and stores it in the database.
        login(request, user)

        return JsonResponse({
            'success': True,
            'message': 'Registration Successful',
            'user': {
                'id': user.id,
                'username': user.username,
                'email': user.email,
            },
        }, status=status.HTTP_201_CREATED)

    return JsonResponse({'error': serializer.errors}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    """Authenticate users with Django's built-in auth system and create a session."""
    serializer = LoginSerializer(data=request.data)
    if serializer.is_valid():
        username = serializer.validated_data['username']
        password = serializer.validated_data['password']
        user = authenticate(request, username=username, password=password)

        if user is not None:
            # Django creates the session row in the session table and attaches it to the request.
            login(request, user)
            return JsonResponse({
                'success': True,
                'message': 'Login Successful',
                'user': {
                    'id': user.id,
                    'username': user.username,
                    'email': user.email,
                },
            }, status=status.HTTP_200_OK)

        return JsonResponse({'error': 'Invalid credentials'}, status=status.HTTP_400_BAD_REQUEST)

    return JsonResponse({'error': serializer.errors}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def logout_view(request):
    """End the current session and clear the session data."""
    logout(request)
    return JsonResponse({'success': True, 'message': 'Logout Successful'})


@api_view(['POST'])
@permission_classes([AllowAny])
def forgot_password_view(request):
    """Dummy forgot-password endpoint for teaching purposes."""
    serializer = ForgotPasswordSerializer(data=request.data)
    if serializer.is_valid():
        return JsonResponse({'success': True, 'message': 'Password reset instructions sent to email'})
    return JsonResponse({'error': serializer.errors}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([AllowAny])
def me_view(request):
    """Return the current authenticated user from Django's session-based auth."""
    if request.user.is_authenticated:
        return JsonResponse({
            'user': {
                'id': request.user.id,
                'username': request.user.username,
                'email': request.user.email,
            }
        })

    return JsonResponse({'user': None}, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['GET'])
@permission_classes([AllowAny])
def check_auth_view(request):
    """Return whether the browser has a valid session."""
    return JsonResponse({
        'authenticated': request.user.is_authenticated,
        'user': request.user.username if request.user.is_authenticated else None,
    })
