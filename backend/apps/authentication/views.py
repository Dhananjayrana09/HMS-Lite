"""
Authentication views for login, logout, and user management.
"""

from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.throttling import AnonRateThrottle
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from .serializers import (
    CustomTokenObtainPairSerializer,
    LoginSerializer,
    UserSerializer,
    RegisterSerializer,
    ChangePasswordSerializer,
)
from .services import AuthService

User = get_user_model()


class LoginThrottle(AnonRateThrottle):
    """Rate limit login attempts to prevent brute force attacks."""
    rate = '5/min'


class RegisterThrottle(AnonRateThrottle):
    """Rate limit registration to prevent spam."""
    rate = '3/min'


class LoginView(TokenObtainPairView):
    """
    Login endpoint that returns JWT tokens.
    
    POST /api/auth/login/
    Body: {"email": "user@example.com", "password": "secret"}
    Returns: {"access": "...", "refresh": "..."}
    
    Rate limited to 5 requests per minute per IP.
    """
    permission_classes = [AllowAny]
    throttle_classes = [LoginThrottle]
    serializer_class = CustomTokenObtainPairSerializer


class LogoutView(APIView):
    """
    Logout endpoint that blacklists the refresh token.
    
    POST /api/auth/logout/
    Body: {"refresh": "..."}
    """
    permission_classes = [IsAuthenticated]

    def post(self, request):
        refresh_token = request.data.get('refresh')
        if not refresh_token:
            return Response(
                {'error': {'code': 'missing_token', 'message': 'Refresh token is required.'}},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        success = AuthService.blacklist_token(refresh_token)
        if success:
            return Response({'message': 'Successfully logged out.'}, status=status.HTTP_200_OK)
        return Response(
            {'error': {'code': 'invalid_token', 'message': 'Invalid refresh token.'}},
            status=status.HTTP_400_BAD_REQUEST
        )


class CurrentUserView(APIView):
    """
    Get current authenticated user's information.
    
    GET /api/auth/me/
    """
    permission_classes = [IsAuthenticated]

    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response(serializer.data)


class RegisterView(APIView):
    """
    Register a new user account.
    
    POST /api/auth/register/
    Body: {"email": "...", "password": "...", "password_confirm": "...", "first_name": "...", "last_name": "..."}
    
    Rate limited to 3 requests per minute per IP.
    """
    permission_classes = [AllowAny]
    throttle_classes = [RegisterThrottle]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            tokens = AuthService.get_tokens_for_user(user)
            return Response(
                {
                    'user': UserSerializer(user).data,
                    'tokens': tokens
                },
                status=status.HTTP_201_CREATED
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ChangePasswordView(APIView):
    """
    Change current user's password.
    
    POST /api/auth/change-password/
    Body: {"old_password": "...", "new_password": "..."}
    """
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data, context={'request': request})
        if serializer.is_valid():
            request.user.set_password(serializer.validated_data['new_password'])
            request.user.save()
            return Response({'message': 'Password changed successfully.'}, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
