from django.contrib import admin
from django.urls import include, path

from .api_response import success_response
from .health import healthcheck


def api_root(_request):
    return success_response(
        {
            'name': 'CEVEN API',
            'version': '0.1.0',
            'endpoints': {
                'health': '/health/',
                'accounts_v1': '/api/v1/accounts/',
            },
        }
    )


urlpatterns = [
    path('', api_root, name='api-root'),
    path('health/', healthcheck, name='healthcheck'),
    path('admin/', admin.site.urls),
    path('api/v1/accounts/', include('apps.accounts.urls')),
]
