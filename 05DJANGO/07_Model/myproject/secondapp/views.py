from django.shortcuts import render
from django.http import HttpResponse

# Create your views here.

def home(request):
    return HttpResponse("Hello, welcome to my second Django app!")

def about(request):
    return HttpResponse("This is the about page of my second Django app.")

def contact(request):
    return HttpResponse("This is the contact page of my second Django app.")