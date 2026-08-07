from django.shortcuts import render
from .form import Login, Student

# Create your views here.

def register(request):
    form = Student()
    form = Student(field_order=['email', 'first_name', 'last_name', 'age', 'city']) # it will change the order of the fields in the form as per the order specified in the field_order list.
    return render(request, 'register.html',{'form' : form})



def login(request):
    # form = Login(auto_id='rajneesh_%s')
    # form = Login(auto_id=True) # auto_id=True will generate id for each field in the form with the name of the field as the id.
    # form= Login(auto_id=False) # auto_id=False will not generate id for each field in the form, and also remove the label tag for each field in the form.
    # form = Login(auto_id='rajneesh') # it treat like auto_id=True but it will generate id for each field in the form with the name of the field as the id and also add the prefix 'rajneesh' to the id of each field in the form.  

    # form = Login(label_suffix=':') # it will add the suffix ':' to the label of each field in the form, it only work if field name is a punctuation mark then it will not add the suffix to the label of that field in the form.                                  
    # form.fields['username'].label = 'User Name' # it will change the label of the field 'username' to 'User Name'.  
    # form = Login(initial={'username' : 'rajneesh', 'password' : 'password123'}) # it will set the initial value of the field 'username' to 'rajneesh'.

    form = Login(auto_id='pooja_%s', label_suffix=':', initial={'username' : 'rajneesh kumar', 'password' : 'password@123'})
                    
    return render(request, 'login.html', {'form' : form})
    
