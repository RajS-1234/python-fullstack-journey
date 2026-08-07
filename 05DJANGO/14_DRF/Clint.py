# import requests


# it is used to read the data from the data base by using serialization process

# response = requests.get(
#     'http://127.0.0.1:8000/api/seri/3/'
# )


# print(response.status_code)
# print(response.json())




# we want to save data into the database by using de-serialization

# url = "http://127.0.0.1:8000/api/de-seri/"

# data = {
#     "name": "Lalti Devi",
#     "age": 28,
#     "address": "abcd"
# }

# response = requests.post(
#     url,
#     json = data
# )

# print(response.status_code)
# print(response.json())






# URL = 'http://127.0.0.1:8000/api/serializer-properties/'

# data = {
#     'name': 'Raj',
#     'age': 22,
#     'address': 'xyz',
# }

# response = requests.post(
#     URL,
#     json=data
# )

# print("Status Code:", response.status_code)
# print("Response:", response.json())













# url = f"http://127.0.0.1:8000/api/students/{student_id}/"
# calling function

# def get_student(student_id=None):

#     url = f"http://127.0.0.1:8000/api/students/{student_id}/"

#     try:
#         response = requests.get(url)

#         response.raise_for_status()

#         return response.json()

#     except requests.exceptions.HTTPError:
#         return {
#             "error": "Student not found"
#         }

#     except requests.exceptions.ConnectionError:
#         return {
#             "error": "Server is not running"
#         }


# student = get_student(3)

# print(student)


# def create_student():

#     url = "http://127.0.0.1:8000/api/students/"

#     data = {
#         "name": 10,
#         "age": "22",
#         "address": 10
#     }

#     response = requests.post(
#         url,
#         json=data
#     )
#     print(response)

#     return response.json()


# result = create_student()

# print(result)




import requests

# response = requests.post(
#     "http://127.0.0.1:8000/api/token/",
#     json={
#         "username": "admin",
#         "password": "admin123"
#     }
# )

# print(response.json())



url = "http://127.0.0.1:8000/api/token/refresh/"

data = {
    "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc4NDgyMTE5MCwiaWF0IjoxNzg0NzM0NzkwLCJqdGkiOiIxZDllYzZjNWZlMTY0Nzg3OGI3MzAwM2FmMWFjY2I4NiIsInVzZXJfaWQiOiIxIn0.28iTpytWuDoE3PJ32CRTxUd-AcwXi2SqTmKimMm3Ftg"
}

response = requests.post(url, json=data)

print(response.status_code)
print(response.json())
