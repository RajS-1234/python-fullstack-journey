from django.shortcuts import render
from django.http import HttpResponse

# Create your views here.

def second(request) :
   msg="<h1>i am second app</h1>" 
   return HttpResponse(msg) 

def home(request) :
   msg="<h1>i am home page of second app</h1>" \
        "<p>i am home page of second app</p>"
   return HttpResponse(msg)  
