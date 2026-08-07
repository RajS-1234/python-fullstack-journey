from rest_framework.decorators import api_view
from django.views.decorators.csrf import csrf_protect
from django.http import JsonResponse
from rest_framework.response import Response


# @api_view(['POST','GET'])
# def req(request):
#         # print(request.POST,"\n\n\n")
#         # print(request.data,"\n\n\n")
#         # print(request.data['name'],"\n\n")
#         # print(request.data.get('home',"this key is not available in this dict"))


#         print(request.query_params,"\n\n\n")
#         print(request.quary_params.get('city'))

#         return JsonResponse({'message': 'Success'})



@api_view(['GET'])
def student(request):

    city = request.query_params.get('city')
    age = request.query_params.get('age')
    page = request.query_params.get('page')

    print(request.query_params)

    print(request.user)
    print(request.auth)
    print(request.method)
    print(request.headers)

#     return Response(request.query_params)

    return Response({
        'city': city,
        'age': age,
        'page': page
    })


@api_view(['POST'])
def headers(request):
    
    print(request.headers,"\n\n\n")
    print(request.headers.get('Content-Type'),"\n\n\n")
    print(request.headers.get('Authorization',"\n\n\n"))
    
    return Response({
        'Content-Type': request.headers.get('Content-Type'),
        'Authorization': request.headers.get('Authorization'),
        'User-Agent': request.headers.get('User-Agent')
    })

