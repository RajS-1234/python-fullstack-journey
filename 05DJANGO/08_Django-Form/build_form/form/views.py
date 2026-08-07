from django.shortcuts import render, redirect
from django.contrib.auth.forms import UserCreationForm
from django.http import HttpResponse
# from .form import SignUpForm



def register(request):
    if request.method == "POST":
        form = UserCreationForm(request.POST)
        # form = SignUpForm(request.POST)


        if form.is_valid():
            form.save()   # user database में save होगा
            return HttpResponse("save succesfull")
        
    else:
        form = UserCreationForm()  # GET request पर empty form

    return render(
        request,
        "register.html",
        {"form": form}
    )