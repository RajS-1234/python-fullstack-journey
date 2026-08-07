from django import template
import datetime

register = template.Library()

@register.simple_tag(name='today_date')
def today_date():
       time=datetime.datetime.now()
       return time.strftime('%d-%m-%Y')    

@register.filter(name='add_str')             
def add_str(value, arg):
    return str(value) + str(arg)  