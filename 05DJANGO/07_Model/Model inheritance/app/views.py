from django.shortcuts import render,redirect
from .form import SignUpForm
from django.http import HttpResponseRedirect
# Create your views here.



def signup(request):
    if request.method == "POST":
        form = SignUpForm(request.POST)

        if form.is_valid():
            form.save()
            HttpResponseRedirect("hi")
#             return redirect("login")

    else:
        form = SignUpForm()

    return render(request, "signup.html", {"form": form})