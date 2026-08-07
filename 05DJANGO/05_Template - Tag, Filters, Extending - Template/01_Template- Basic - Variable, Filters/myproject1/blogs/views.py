from urllib import request

from django.shortcuts import render
from datetime import datetime

class student :
      def __init__(self,name,age):
            self.name=name
            self.age=age

def templates_varible_access(request) :
      context={
            'name' :"rajneesh kumar",
            'age' : 22,
            'skill': ["python","javascript","React","django"],
            'user' : student("sonu kumar",22),
            'blogs' : {
                  'tittle' : "Django Template intoduction",
                   'auther' : {
                         'name' : 'sonu kumar manjhi',
                         'age' : 22,
                   },
                  'content' : "<b>this is Bold</b>",
                  'created_at' : datetime(2026,4,5,5,0),
            },
            'empty_value' : None,
            'is_active' : True,
      }
      return render(request,'templates_variable.html',context)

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
                     
