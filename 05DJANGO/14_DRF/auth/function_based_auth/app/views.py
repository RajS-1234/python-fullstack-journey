
from rest_framework.decorators import (
    api_view,
    authentication_classes,
    permission_classes,
)
from rest_framework import status
from .serializers import StudentSerializer
from .models import Student
from rest_framework.response import Response
from rest_framework.authentication import (
    BasicAuthentication
)

from rest_framework.permissions import (
    IsAuthenticated,
)




# Create your views here.



@api_view(["GET", "POST", "PUT", "PATCH", "DELETE"])
@authentication_classes([BasicAuthentication])
@permission_classes([IsAuthenticated])
def student_view(request, id=None):

    # ================= GET METHOD =================
    if request.method == "GET":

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
    if request.method == "POST":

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
    if request.method == "PUT":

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
    if request.method == "PATCH":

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
    if request.method == "DELETE":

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
