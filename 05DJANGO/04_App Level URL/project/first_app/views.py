from django.shortcuts import render
from django.http import HttpResponse

# Create your views here.

def first_home(request) :
               msg="i am rajneesh kumar and this is home page of first app"
               return HttpResponse(msg)