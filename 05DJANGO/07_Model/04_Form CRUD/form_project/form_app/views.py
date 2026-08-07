from django.shortcuts import get_object_or_404, render, redirect
from .models import student
from django.http import HttpResponse,HttpResponseRedirect 

# Create your views here.

def navbar(request) :
      return render(request,'menu.html')

def home(request) :
      return render(request,'home.html')


def EmployeeList(request) :
      s=student.objects.all()
      return render(request,'EmployeeList.html',{'students': s})


def Employee_form(request) :
      return render(request,'saveEmployee.html')    


def saveEmployee(request) :
      name=request.POST['ename']
      age=request.POST['eage']
      email=request.POST['eemail']
      student(name=name,age=age,email=email).save()
      url='http://127.0.0.1:8000/form/EmployeeList/'
      return HttpResponseRedirect(url)


def updateEmployeeform(request) :
      id=request.GET.get('id')
      s=student.objects.filter(id=id).values()
      return render(request,'updateEmployeeform.html',{'student': s[0]})


def updateEmployee(request) :
      id=request.POST['eid']
      name=request.POST['ename']
      age=request.POST['eage']
      email=request.POST['eemail']
      student(id=id,name=name,age=age,email=email).save()
      url='http://127.0.0.1:8000/form/EmployeeList/'
      return HttpResponseRedirect(url)


def deleteEmployee(request):
    id = request.GET.get('id')
    emp = get_object_or_404(student, id=id)
    emp.delete()
    return redirect('/form/EmployeeList/')