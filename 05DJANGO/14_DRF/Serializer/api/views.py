from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .serializers import StudentSerializer,UserSerializer
from rest_framework.renderers import JSONRenderer
from django.http import HttpResponse
from .models import Student,User
from rest_framework.response import Response
from rest_framework.views import APIView



# Create your views here.

@api_view(['GET'])
def serialization(request, id):
#   if request.method == "GET" :

    student = Student.objects.get(id=id)
    print("1. MODEL OBJECT ")
    
    print("Value :", student,"\n")
    print("Type  :", type(student),"\n")

    print("--------------------------------","\n")

    print(StudentSerializer())
    serializer = StudentSerializer(student)
    print("2. SERIALIZER OBJECT","\n")
    print("Value :", serializer,"\n")
    print("Type  :", type(serializer),"\n")


    print("--------------------------------","\n")

    print("3. SERIALIZER.DATA")
    print("Value :", serializer.data,"\n")
    print("Type  :", type(serializer.data))

    json_data = JSONRenderer().render(serializer.data)

    print("\n" + "=" * 50)
    print("4. JSON DATA")
    print("=" * 50)
    print("Value :", json_data)
    print("Type  :", type(json_data))
    print("=" * 50 + "\n")

    return HttpResponse(
        json_data,
        content_type='application/json'
    )



@api_view(['POST'])
def deserialization(request):

    serializer = StudentSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response("data successful save ")
    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )



@api_view(['POST'])
def post(request) :

        serializer = StudentSerializer(data=request.data)
        print(request.data)
        print("\n",serializer)

        if serializer.is_valid():

            student = serializer.save()

            return Response(
                {
                    "message": "Student created successfully",
                    "data": StudentSerializer(student).data
                },
                status=status.HTTP_201_CREATED
            )
        
        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


    
# study

# @api_view(['POST'])
# def serializer_properties(request):

#     serializer = StudentSerializer(data=request.data)


#     print("initial_data:")
#     print(serializer.initial_data)

#     if serializer.is_valid():

#         print("\nvalidated_data:")
#         print(serializer.validated_data)

#         student = Student.objects.create(
#             **serializer.validated_data
#         )

#         serializer = StudentSerializer(student)

#         print("\ninstance:")
#         print(serializer.instance)

#         print("\ndata:")
#         print(serializer.data)

#         return Response(serializer.data)

#     print("\nerrors:")
#     print(serializer.errors)

#     return Response(serializer.error)





# @api_view(["GET", "POST", "PUT", "PATCH", "DELETE"])
# def student_view(request, id=None):

#     # ================= GET METHOD =================
#     if request.method == "GET":

#         # Return single record
#         if id is not None:

#             try:
#                 student = Student.objects.get(id=id)

#                 serializer = StudentSerializer(student)

#                 return Response(
#                     serializer.data,
#                     status=status.HTTP_200_OK
#                 )

#             except Student.DoesNotExist:

#                 return Response(
#                     {"error": "Student not found"},
#                     status=status.HTTP_404_NOT_FOUND
#                 )


#         # Return all records
#         students = Student.objects.all()

#         serializer = StudentSerializer(
#             students,
#             many=True
#         )

#         return Response(
#             serializer.data,
#             status=status.HTTP_200_OK
#         )


#     # ================= POST METHOD =================
#     if request.method == "POST":

#         serializer = StudentSerializer(
#             data=request.data
#         )

#         if serializer.is_valid():

#             serializer.save()

#             return Response(
#                 serializer.data,
#                 status=status.HTTP_201_CREATED
#             )

#         return Response(
#             serializer.errors,
#             status=status.HTTP_400_BAD_REQUEST
#         )


#     # ================= PUT METHOD =================
#     if request.method == "PUT":

#         try:
#             student = Student.objects.get(id=id)

#         except Student.DoesNotExist:

#             return Response(
#                 {"error": "Student not found"},
#                 status=status.HTTP_404_NOT_FOUND
#             )


#         serializer = StudentSerializer(
#             student,
#             data=request.data
#         )


#         if serializer.is_valid():

#             serializer.save()

#             return Response(
#                 serializer.data,
#                 status=status.HTTP_200_OK
#             )


#         return Response(
#             serializer.errors,
#             status=status.HTTP_400_BAD_REQUEST
#         )


#     # ================= PATCH METHOD =================
#     if request.method == "PATCH":

#         try:
#             student = Student.objects.get(id=id)

#         except Student.DoesNotExist:

#             return Response(
#                 {"error": "Student not found"},
#                 status=status.HTTP_404_NOT_FOUND
#             )


#         serializer = StudentSerializer(
#             student,
#             data=request.data,
#             partial=True
#         )


#         if serializer.is_valid():

#             serializer.save()

#             return Response(
#                 serializer.data,
#                 status=status.HTTP_200_OK
#             )


#         return Response(
#             serializer.errors,
#             status=status.HTTP_400_BAD_REQUEST
#         )


#     # ================= DELETE METHOD =================
#     if request.method == "DELETE":

#         try:
#             student = Student.objects.get(id=id)

#         except Student.DoesNotExist:

#             return Response(
#                 {"error": "Student not found"},
#                 status=status.HTTP_404_NOT_FOUND
#             )


#         student.delete()

#         return Response(
#             {"message": "Student deleted successfully"},
#             status=status.HTTP_204_NO_CONTENT
#         )


# django views class
#     subclasss api views drf 


# class based api views 

class StudentAPIView(APIView):
    # ================= GET METHOD =================
    def get(self, request, id=None):

        # Return single record
        if id is not None:

            try:
                student = Student.objects.get(id=id)

                serializer = StudentSerializer(student)

                return Response(
                    serializer.data,
                    status=status.HTTP_200_OK
                )

            except Student.DoesNotExist:

                return Response(
                    {"error": "Student not found"},
                    status=status.HTTP_404_NOT_FOUND
                )

        # Return all records
        students = Student.objects.all()

        serializer = StudentSerializer(
            students,
            many=True
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )


    # ================= POST METHOD =================
    def post(self, request):

        serializer = StudentSerializer(
            data=request.data
        )

        if serializer.is_valid():

            serializer.save()

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )


        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


    # ================= PUT METHOD =================
    def put(self, request, id=None):

        try:
            student = Student.objects.get(id=id)

        except Student.DoesNotExist:

            return Response(
                {"error": "Student not found"},
                status=status.HTTP_404_NOT_FOUND
            )
        
        serializer = StudentSerializer(
            student,
            data=request.data
        )


        if serializer.is_valid():

            serializer.save()

            return Response(
                serializer.data,
                status=status.HTTP_200_OK
            )


        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


    # ================= PATCH METHOD =================
    def patch(self, request, id=None):

        try:
            student = Student.objects.get(id=id)

        except Student.DoesNotExist:

            return Response(
                {"error": "Student not found"},
                status=status.HTTP_404_NOT_FOUND
            )


        serializer = StudentSerializer(
            student,
            data=request.data,
            partial=True
        )


        if serializer.is_valid():

            serializer.save()

            return Response(
                serializer.data,
                status=status.HTTP_200_OK
            )


        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


    # ================= DELETE METHOD =================
    def delete(self, request, id=None):

        try:
            student = Student.objects.get(id=id)

        except Student.DoesNotExist:

            return Response(
                {"error": "Student not found"},
                status=status.HTTP_404_NOT_FOUND
            )


        student.delete()

        return Response(
            {"message": "Student deleted successfully"},
            status=status.HTTP_204_NO_CONTENT
        )