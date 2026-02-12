from .api_response import success_response


def healthcheck(_request):
    return success_response({'status': 'ok', 'service': 'ceven-backend', 'version': '0.1.0'})
