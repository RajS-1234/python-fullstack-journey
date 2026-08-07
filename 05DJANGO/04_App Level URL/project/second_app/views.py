from django.shortcuts import render
from django.http import HttpResponse


# Create your views here.


def second_home(request) :
               msg="this is second page of this website and we are learning django frame app level urls"
               return HttpResponse(msg)