from django.shortcuts import render, redirect
from django.contrib.auth.forms import UserCreationForm,AuthenticationForm,SetPasswordForm
from django.http import HttpResponse
from .form import SignUpForm
from django.contrib.auth import login,authenticate,logout
from django.contrib.auth.forms import PasswordResetForm


def home(request):
    return render(request, 'home.html')


def about(request):
    return render(request, 'about.html')


def contact(request):
    return render(request, 'contact.html')

def signup(request) :
    if request.method == "POST":
        # form = UserCreationForm(request.POST)
        form = SignUpForm(request.POST)

        if form.is_valid():
            user = form.save()
            return redirect("signin")
    else:
        # form = UserCreationForm()
        form = SignUpForm()
    return render(request, "signup.html", {"form": form})


def signin(request):

    if request.method == "POST":

        form = AuthenticationForm(request, data=request.POST)

        if form.is_valid():

            username = form.cleaned_data['username']
            password = form.cleaned_data['password']
            user = authenticate(request,username=username,password=password)
            if user is not None :
                login(request, user)
                return redirect("home")
    else :
        form = AuthenticationForm()

    return render(request, "signin.html", {"form": form})

 
def logout_user(request):
    logout(request)
    return redirect("home")


# def password_reset(request):
#     if request.method == "POST":
#         form = PasswordResetForm(request.POST)

#         if form.is_valid():
#             form.save(
#                 request=request,
#                 email_template_name="registration/password_reset_email.html",
#                 subject_template_name="registration/password_reset_subject.txt",
#             )
#             return redirect("password_reset_done")

#     else:
#         form = PasswordResetForm()

#     return render(request, "password_reset_form.html", {"form": form})



def password_reset(request):
    if request.method == "POST":
        form = PasswordResetForm(request.POST)

        if form.is_valid():
            form.save(
                request=request,
                use_https=request.is_secure(),
                email_template_name="registration/password_reset_email.html",
                subject_template_name="registration/password_reset_subject.txt",
            )
            return redirect("password_reset_done")

    else:
        form = PasswordResetForm()

    context = {
        "form": form,
    }

    return render(request, "registration/password_reset_form.html", context)