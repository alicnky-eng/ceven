from django.http import JsonResponse
from django.utils.timezone import now


def success_response(data, request_id=None, status=200):
    return JsonResponse(
        {
            'success': True,
            'data': data,
            'meta': {
                'timestamp': now().isoformat(),
                'request_id': request_id,
            },
        },
        status=status,
    )


def error_response(code, message, details=None, request_id=None, status=400):
    return JsonResponse(
        {
            'success': False,
            'error': {
                'code': code,
                'message': message,
                'details': details or [],
            },
            'meta': {
                'timestamp': now().isoformat(),
                'request_id': request_id,
            },
        },
        status=status,
    )
