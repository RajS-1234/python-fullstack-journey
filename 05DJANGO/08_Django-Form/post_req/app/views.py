from django.shortcuts import render,get_object_or_404,redirect
from .form import RegisterForm
from django.http import HttpResponseRedirect,HttpResponse
from .models import Register    
 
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



def Register(request):
    if request.method == 'POST':
        form = RegisterForm(data=request.POST, instance=object)  # Bind the form to the POST data and the model instance
        if form.is_valid():

            user = form.save()  # Save the form data to the database and return the instance model object
            print(user.username)  # Print the saved instance
            print(form)
            
            return HttpResponseRedirect('/app/success/')  # Redirect to a success page
    else:
        form = RegisterForm()
    return render(request, 'register.html', {'form': form})




# def Register(request):
#     obj = get_object_or_404(Register, id=1)

#     if request.method == "POST":
#         form = RegisterForm(request.POST, instance=obj)

#         if form.is_valid():
#             user = form.save()
#             print(user.username)
#             return redirect("/app/success/")

#     else:
#         form = RegisterForm()

#     return render(request, "register.html", {"form": form})