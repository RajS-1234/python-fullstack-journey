from django.shortcuts import render
from django.http import HttpResponse
from .models import students

# Create your views here.



def read(request) :
     QuerySet=students.objects.all()
     f1=students.objects.filter(age__gt=55)
     student_id=students.objects.get(id=1)

     dict={
          'QuerySet' : QuerySet,
          'filter': f1,
          'id': student_id,
     }
     return render(request,'crud.html',dict)




# def home(request):
#     return HttpResponse("Hello, welcome to my first Django app!")

# def about(request):
#     return HttpResponse("This is the about page of my first Django app.")


# def contact(request):
#     return HttpResponse("This is the contact page of my first Django app.")


# def create(request) :
#      eno=1
#      ename="rajneesh kumar"
#      esalary=35000
#      res=Employee(eno=eno,ename=ename,esalary=esalary)
#      res.save()
#      return HttpResponse("user successfull add into database")

# def read(request) :
#     employee=Employee.objects.all()
#     return render(request,'Employeelist.html',{'Employee' : employee})


# def update(request) :
#     id=6
#     eno=2
#     ename='sumit kumar tiwari'
#     esalary=6000
#     Employee(id=id,eno=eno,ename=ename,esalary=esalary).save()
#     return HttpResponse("user successful update")

# def delete(request) :
#     id=10
#     Emp=Employee.objects.filter(id=id)
#     Emp.delete()
#     return HttpResponse("user data successfull delete from database")
