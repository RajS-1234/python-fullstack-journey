from django.shortcuts import render
from django.http import HttpResponse

# Create your views here.

def landing(request) :
   msg="i am landing page" 
   return HttpResponse(msg)

def greeting(request) :
   msg="i am first view " 
   return HttpResponse(msg)
