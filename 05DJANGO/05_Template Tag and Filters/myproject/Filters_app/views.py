from django.shortcuts import render
from datetime import datetime

# Create your views here.



def templates_filters(request) :
       data = {
        'name': 'rajneesh kumar',
        'message': 'welcome to django template filters',
        'price': 45000,
        'date': datetime.now(),
        'skills': ['Python', 'Django', 'HTML', 'CSS'],
        'description': 'django is very powerful framework'
       }
       return render(request,'filters.html',data)