from django import forms



class Student(forms.Form):
    first_name = forms.CharField()
    last_name = forms.CharField()
    email = forms.EmailField()
    age = forms.IntegerField()
    city = forms.CharField()