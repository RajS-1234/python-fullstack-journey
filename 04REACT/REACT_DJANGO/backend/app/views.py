from django.shortcuts import render
from django.http import HttpResponse
from rest_framework.decorators import api_view
from rest_framework.response import Response


# Create your views here.
from django.http import JsonResponse


def photo_list(request):
    data = [
        {
            "id": 1,
            "title": "React",
            "image": "https://picsum.photos/200"
        },
        {
            "id": 2,
            "title": "Django",
            "image": "https://picsum.photos/200"
        }
    ]

    return JsonResponse(data, safe=False)