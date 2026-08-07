from django.shortcuts import render, redirect
from django.http import HttpResponse
from django.urls import reverse
from .models import student, user

# Create your views here.

def home(request):
    return render(request, 'home.html')   

# User Authentication and Authorizaton 

def LoginForm(request) :
    return render(request,'loginform.html')


def Login(request) :
    if request.method == "POST":
        email = request.POST.get('email')
        password = request.POST.get('password')
        user_data = user.objects.get(email=email, password=password)
        try :
                user_data.username
                return redirect(reverse('home'))
        except :                        
            return render(request,'loginform.html',{'error':'Invalid email or password'})   


def SignupForm(request) :
    return render(request,'signupform.html')

def Signup(request) :
    if request.method == "POST":
        username = request.POST.get('username')
        email = request.POST.get('email')
        password1 = request.POST.get('password1')
        password2 = request.POST.get('password2')
        if password1 != password2:
            return render(request,'signupform.html',{'error':'Passwords do not match'}) 
        try :
            user_data = user.objects.get(email=email, password=password1)
            user_data.username
            return render(request,'signupform.html',{'error':'Email already exists'})
        except :
            user.objects.create(
               username=username,
               email=email,
               password=password1
            )
        return redirect(reverse('home'))  






# student detail 

def StudentForm(request) :
    return render(request,'SaveStudent.html')

def StudentList(request):
    students = student.objects.all()
    return render(request, 'StudentList.html', {
        'students': students}) 

def UpdateStudent_Form(request, id) :
    student_data = student.objects.get(id=id)
    return render(request,'UpdateStudent.html',{'student':student_data})    


def save_student(request):
    if request.method == "POST":
        name = request.POST.get('name')
        email = request.POST.get('email')
        age = request.POST.get('age')
        address = request.POST.get('address')

        student.objects.create(
            name=name,
            email=email,
            age=age,
            address=address
        )

        return redirect(reverse('student_list'))


def UpdateStudent(request) :
    if request.method == "POST":
        id = request.POST.get('id')
        name = request.POST.get('name')
        email = request.POST.get('email')
        age = request.POST.get('age')
        address = request.POST.get('address')
        student_data = student.objects.get(id=id)
        student_data.name = name
        student_data.email = email
        student_data.age = age
        student_data.address = address
        student_data.save()
        return redirect(reverse('student_list'))

def DeleteStudent(request, id) :
    student_data = student.objects.get(id=id)
    student_data.delete()
    return redirect(reverse('student_list'))
