# from django.urls import path
# from .views import *

# urlpatterns = [
#     path('seri/<int:id>/', serialization),
#     path('de-seri/',post),
#     # path('Prop/',serializer_properties),

#     # path('students/<int:id>/',student_view),
#     # path('students/',student_view),
#     # path('students/',StudentAPIView.as_views()),
#     # path('students/<int:id>/',StudentAPIView.as_views()),
# ]



from django.urls import path
from .views import serialization, post, StudentAPIView


urlpatterns = [
    path('seri/<int:id>/', serialization),
    path('de-seri/', post),

    path('students/', StudentAPIView.as_view()),
    path('students/<int:id>/', StudentAPIView.as_view()),
]