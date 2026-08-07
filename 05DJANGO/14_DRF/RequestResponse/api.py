
student = {
    'id': 1,
    'name': 'Rajneesh Kumar',
    'age': 21,
    'gender': 'Male',
    'email': 'rajneesh@example.com',
    'phone': '9876543210',
    'course': 'B.Tech CSE',
    'year': 3,
    'college': 'ABC Engineering College',
    'city': 'Patna',
    'state': 'Bihar',
    'is_active': True
}


# print(student['name'])      # Rajneesh Kumar
# print(student['age'])       # 21
# print(student['course'])    # B.Tech CSE


# # Using .get()

# print(student.get('email'))      # rajneesh@example.com
# print(student.get('address'))    # None
# print(student.get('address', 'Not Available'))  # Not Available



import requests






# URL = 'http://127.0.0.1:8000/app/request/'


# params = {
#     'city': 'Delhi',
#     'age': 20,
#     'page': 1
# }

# response = requests.get(URL,params=params)

# print(response.status_code)
# print(response.json())



URL = 'http://127.0.0.1:8000/api/headers/'

headers = {
    'Authorization': 'Token abc123'
}

student = {
    'name': 'Raj',
    'age': 20
}

response = requests.post(
    URL,
    student,
    headers=headers
)

print(response.json())