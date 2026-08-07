from django.shortcuts import render
from .forms import AllFieldsForm              



def all_forms_fields(request):
    form = AllFieldsForm()
    return render(request, 'all_fields.html', {'form': form})
