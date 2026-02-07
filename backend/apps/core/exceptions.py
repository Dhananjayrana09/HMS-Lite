"""
Custom exception handling for HRMS Lite.
Provides consistent error response structure across the API.
"""

from rest_framework.views import exception_handler
from rest_framework.exceptions import APIException
from rest_framework import status


class BusinessLogicException(APIException):
    """Base exception for business logic errors."""
    status_code = status.HTTP_400_BAD_REQUEST
    default_detail = 'A business logic error occurred.'
    default_code = 'business_error'


class DuplicateResourceException(BusinessLogicException):
    """Raised when attempting to create a duplicate resource."""
    default_detail = 'A resource with this identifier already exists.'
    default_code = 'duplicate_resource'


class ResourceNotFoundException(APIException):
    """Raised when a requested resource is not found."""
    status_code = status.HTTP_404_NOT_FOUND
    default_detail = 'The requested resource was not found.'
    default_code = 'not_found'


class InvalidOperationException(BusinessLogicException):
    """Raised when an operation is not allowed in the current state."""
    default_detail = 'This operation is not allowed.'
    default_code = 'invalid_operation'


def custom_exception_handler(exc, context):
    """
    Custom exception handler that formats errors consistently.
    
    Response format:
    {
        "error": {
            "code": "error_code",
            "message": "Human readable message",
            "details": {}  # Optional field-level errors
        }
    }
    """
    response = exception_handler(exc, context)

    if response is not None:
        error_code = getattr(exc, 'default_code', 'error')
        if hasattr(exc, 'get_codes'):
            codes = exc.get_codes()
            if isinstance(codes, dict):
                error_code = 'validation_error'
            elif isinstance(codes, list):
                error_code = codes[0] if codes else 'error'
            else:
                error_code = codes
        
        error_response = {
            'error': {
                'code': error_code,
                'message': str(exc.detail) if not isinstance(exc.detail, dict) else 'Validation failed',
            }
        }
        
        # Add field-level errors for validation
        if isinstance(exc.detail, dict):
            error_response['error']['details'] = exc.detail
        elif isinstance(exc.detail, list):
            error_response['error']['details'] = {'non_field_errors': exc.detail}
        
        response.data = error_response

    return response
