from django.shortcuts import render,redirect
from django.http import HttpResponse
from django.contrib.auth import login
from django.contrib import messages
from django.contrib.auth.forms import UserCreationForm


# Create your views here.


def home(request) :
    return render(request,'home.html')

def contact(request) :
    return render(request,'contact.html')

def about(request) :
    return render(request,'about.html') 




def signup(request):
    if request.method == "POST":
        # form = SignUpForm(request.POST)
        form = UserCreationForm(request.POST)

        if form.is_valid():
            user=form.save()
            # login(request, user) # login created user
            messages.success(request, 'Your account has been created successfully!',extra_tags='success')
            # return redirect("Login_Form")   # redirect to login page
            return HttpResponse("hii")
        else:
            # validation errors will be shown in template
            return render(
                request,
                "signup.html",
                {"form": form}
            )

    else:
        form = UserCreationForm()
    return render(
        request,
        "signup.html",
        {"form": form}
    )

            
            
