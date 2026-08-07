from django.shortcuts import render
from .form import RegisterForm
from django.http import HttpResponseRedirect,HttpResponse   

# Create your views here.



def Register(request):

    print(RegisterForm())
    if request.method == 'POST':

        print(request.POST)
        form=RegisterForm(request.POST)
        print(form)
        print(type(form))
        if form.is_valid():
            print("Form Validated")
            print(form.cleaned_data) # it is dict 
            print("Name:",form.cleaned_data['username'])
            print("Email:",form.cleaned_data['email'])
            print("Password:",form.cleaned_data['password'])
            return HttpResponseRedirect('/app/success/')  # Redirect to a success page      
    else:
        form=RegisterForm()
    return render(request,'register.html',{'form' : form})   


def success(request):
    return HttpResponse("Successfully Registered")