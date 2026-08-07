# from django.shortcuts import get_object_or_404, render, redirect
# from .models import student,User
# from django.http import HttpResponse,HttpResponseRedirect 
# from django.urls import reverse

# # Create your views here.
# def home(request) :
#       return render(request,'menu.html')


# def EmployeeList(request) :
#       s=student.objects.all()
#       return render(request,'EmployeeList.html',{'students': s})

# def saveEmployeeForm(request) :
#       return render(request,'saveEmployee.html')    


# def saveEmployee(request) :
#       name=request.POST['ename']
#       age=request.POST['eage']
#       email=request.POST['eemail']
#       student(name=name,age=age,email=email).save()
#       # url='http://127.0.0.1:8000/form/EmployeeList/'
#       url=reverse('employeeList')
#       return HttpResponseRedirect(url)

# def updateEmployeeform(request) :
#       id=request.GET.get('id')
#       s=student.objects.filter(id=id).values()
#       return render(request,'updateEmployeeform.html',{'student': s[0]})

# def updateEmployee(request) :
#       id=request.POST['eid']
#       name=request.POST['ename']
#       age=request.POST['eage']
#       email=request.POST['eemail']
#       student(id=id,name=name,age=age,email=email).save()
#       # url='http://127.0.0.1:8000/form/EmployeeList/'
#       url=reverse('employeeList')
#       return HttpResponseRedirect(url)


# def deleteEmployee(request):
#     id = request.GET.get('id')
#     emp = get_object_or_404(student, id=id)
#     emp.delete()
# #   return redirect('/form/EmployeeList/')
#     url=reverse('employeeList')
#     return HttpResponseRedirect(url)
      

# def signin(request):
#     if request.GET.get('error') == '1':
#         return render(request, 'signin_form.html', {
#             'errmsg': "username and password invalid"
#         })
#     return render(request, "signin_form.html")


# def signup(request):
#     return render(request, 'signup_form.html')


# def loginvalidate(request):
#     if request.method == 'POST':
#         username = request.POST['username']
#         password = request.POST['password']

#         try:
#             user = User.objects.get(username=username)

#             if user.password == password:
#                 return redirect(reverse('home'))
#             else:
#                 return redirect(f"{reverse('signin')}?error=1")

#         except User.DoesNotExist:
#             return redirect(f"{reverse('signin')}?error=1")


# def signupvalidate(request):
#     if request.method == 'POST':
#         username = request.POST['username']
#         password = request.POST['password']
#         confirm_password = request.POST['confirm_password']

#         if password == confirm_password:
#             try:
#                 User.objects.get(username=username)
#                 # user already exists
#                 return HttpResponse("User already exists")

#             except User.DoesNotExist:
#                 user = User(username=username, password=password)
#                 user.save()
#                 return redirect(reverse('signin'))

#         else:
#             return HttpResponse("Password is incorrect")




from django.shortcuts import get_object_or_404, render, redirect
from .models import student, User
from django.http import HttpResponse
from django.urls import reverse


# Home
def home(request):
    return render(request, 'menu.html')


# List
def EmployeeList(request):
    s = student.objects.all()
    return render(request, 'EmployeeList.html', {'students': s})


# Show Form
def saveEmployeeForm(request):
    return render(request, 'saveEmployee.html')


# Save Employee
def saveEmployee(request):
    if request.method == 'POST':
        name = request.POST.get('ename')
        age = request.POST.get('eage')
        email = request.POST.get('eemail')

        student.objects.create(name=name, age=age, email=email)

        return redirect(reverse('employeeList'))

    return redirect(reverse('employeeList'))


# Show Update Form
def updateEmployeeform(request):
    id = request.GET.get('id')
    emp = get_object_or_404(student, id=id)

    return render(request, 'updateEmployeeform.html', {'student': emp})


# Update Employee
def updateEmployee(request):
    if request.method == 'POST':
        id = request.POST.get('eid')
        emp = get_object_or_404(student, id=id)

        emp.name = request.POST.get('ename')
        emp.age = request.POST.get('eage')
        emp.email = request.POST.get('eemail')
        emp.save()

        return redirect(reverse('employeeList'))

    return redirect(reverse('employeeList'))


# Delete
def deleteEmployee(request):
    id = request.GET.get('id')
    emp = get_object_or_404(student, id=id)
    emp.delete()

    return redirect(reverse('employeeList'))


# Signin Page
def signin(request):
    if request.GET.get('error') == '1':
        return render(request, 'signin_form.html', {
            'errmsg': "Username or password is invalid"
        })
    return render(request, "signin_form.html")


# Signup Page
def signup(request):
    return render(request, 'signup_form.html')


# Login Validate
def loginvalidate(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')

        try:
            user = User.objects.get(name=username)

            if user.password == password:
                return redirect(reverse('home'))
            else:
                return redirect(f"{reverse('signin')}?error=1")

        except User.DoesNotExist:
            return redirect(f"{reverse('signin')}?error=1")

# Signup Validate
# def signupvalidate(request):
#     if request.method == 'POST':
#         username = request.POST.get('username')
#         password = request.POST.get('password')
#         confirm_password = request.POST.get('confirm_password')

#         if password != confirm_password:
#             return HttpResponse("Passwords do not match")

#         if User.objects.filter(name=username).exists():
#             return HttpResponse("User already exists")

#         User.objects.create(username=username, password=password)

#         return redirect(reverse('signin'))

#     return redirect(reverse('signin'))

def signupvalidate(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')
        confirm_password = request.POST.get('confirm_password')

        if password != confirm_password:
            return HttpResponse("Passwords do not match")

        if User.objects.filter(name=username).exists():
            return HttpResponse("User already exists")

        User.objects.create(name=username, password=password)

        return redirect(reverse('signin'))

    return redirect(reverse('signin'))