from django import forms
from .models import Register


# class RegisterForm(forms.Form):
#     username = forms.CharField(max_length=100,)
#     email = forms.EmailField()
#     password = forms.CharField(max_length=100, widget=forms.PasswordInput) 


class RegisterForm(forms.ModelForm):
    username = forms.CharField(max_length=100)

    class Meta:
        model = Register
        fields = ['username', 'email', 'password']  
    
    def clean_username(self):
        username = self.cleaned_data.get('username')
        if len(username) < 3:
            raise forms.ValidationError("Username must be at least 3 characters long.")
        return username 
    