from django.shortcuts import render
from django.http import HttpResponse   
from  firstapp.models import Employee      

# Create your views here.
def home(request):
    return HttpResponse("Hello, welcome to my first Django app!")

def about(request):
    return HttpResponse("This is the about page of my first Django app.")


def contact(request):
    return HttpResponse("This is the contact page of my first Django app.")


def create(request) :
     eno=1
     ename="rajneesh kumar"
     esalary=35000
     res=Employee(eno=eno,ename=ename,esalary=esalary)
     res.save()
     return HttpResponse("user successfull add into database")

def read(request) :
    employee=Employee.objects.all()
    return render(request,'Employeelist.html',{'Employee' : employee})


def update(request) :
    id=6
    eno=2
    ename='sumit kumar tiwari'
    esalary=6000
    Employee(id=id,eno=eno,ename=ename,esalary=esalary).save()
    return HttpResponse("user successful update")

def delete(request) :
    id=10
    Emp=Employee.objects.filter(id=id)
    Emp.delete()
    return HttpResponse("user data successfull delete from database")
