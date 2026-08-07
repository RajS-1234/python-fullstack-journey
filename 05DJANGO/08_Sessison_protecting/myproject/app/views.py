from django.shortcuts import render
from django.http import HttpResponse
from .models import student,User

# Create your views here.

# def home(request) :
#         return render(request,'EmployeeList.html') 


# Home
def home(request):
    return render(request, 'menu.html')


# # List
# def EmployeeList(request):
#     s = student.objects.all()
#     return render(request, 'EmployeeList.html', {'students': s})


# # Show Form
# def saveEmployeeForm(request):
#     return render(request, 'saveEmployeeForm.html')


# Save Employee
# def saveEmployee(request):
#     if request.method == 'POST':
#         name = request.POST.get('ename')
#         age = request.POST.get('eage')
#         email = request.POST.get('eemail')

#         student.objects.create(name=name, age=age, email=email)

#         return redirect(reverse('employeeList'))

#     return redirect(reverse('employeeList'))


# Show Update Form
# def updateEmployeeform(request):
#     id = request.GET.get('id')
#     emp = get_object_or_404(student, id=id)

#     return render(request, 'updateEmployeeform.html', {'student': emp})


# Update Employee
# def updateEmployee(request):
#     if request.method == 'POST':
#         id = request.POST.get('eid')
#         emp = get_object_or_404(student, id=id)

#         emp.name = request.POST.get('ename')
#         emp.age = request.POST.get('eage')
#         emp.email = request.POST.get('eemail')
#         emp.save()

#         return redirect(reverse('employeeList'))

#     return redirect(reverse('employeeList'))


# # Delete
# def deleteEmployee(request):
#     id = request.GET.get('id')
#     emp = get_object_or_404(student, id=id)
#     emp.delete()

#     return redirect(reverse('employeeList'))

     
