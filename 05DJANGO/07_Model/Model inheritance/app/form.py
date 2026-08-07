from django import forms 
from .models import CustomUser
from django.contrib.auth.forms import UserCreationForm

# class SignUpForm(forms.ModelForm):
#     class Meta:
#         model = CustomUser
#         fields = [
#             "email",
#             "username",
#             "first_name",
#             "last_name",
#             "password" 
#         ]

#         widgets = {
#             "password" : forms.PasswordInput(),
#         }



class SignUpForm(UserCreationForm):
    class Meta:
        model = CustomUser
        fields = [
            "email",
            "username",
            "first_name",
            "last_name",
        ]
