from django.urls import path
from . import views           

urlpatterns = [
    path('StudentList/', views.StudentList, name='student_list'),
    path('SaveStudent_form/',views.StudentForm,name='StudentForm'),
    path('saveStudent/', views.save_student, name='save_student'),
    path('UpdateStudent_form/<int:id>/', views.UpdateStudent_Form, name='UpdateStudent_Form'),
    path('UpdateStudent/', views.UpdateStudent, name='UpdateStudent'),
    path('DeleteStudent/<int:id>/', views.DeleteStudent, name='DeleteStudent'),


    path('Login_Form/',views.LoginForm,name='Login_Form'),
    path('Login/',views.Login,name='Login'),    
    path('SignupForm/',views.SignupForm,name='SignupForm'),
    path('Signup/',views.Signup,name='Signup'),

]