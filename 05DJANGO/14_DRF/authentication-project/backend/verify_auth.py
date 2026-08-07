import os
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'authentication_project.settings')
import django
django.setup()

from django.test import Client

client = Client()
print('GET /csrf/')
response = client.get('/csrf/')
print(response.status_code, response.content.decode())
print('POST /login/')
response = client.post('/login/', {'username': 'john', 'password': 'secret123'}, content_type='application/json')
print(response.status_code, response.content.decode())
print('GET /me/')
response = client.get('/me/')
print(response.status_code, response.content.decode())
