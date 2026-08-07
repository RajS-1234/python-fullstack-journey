from django.shortcuts import render
from .forms import Student

# Create your views here.


def student_form(request) :
      form=Student()
      return render(request,'student_form.html',{'form' : form})
