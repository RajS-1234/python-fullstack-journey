from django.urls import path,include
from .views import StudentViewSet,StudentModelViewSet
from rest_framework.routers import DefaultRouter



router = DefaultRouter()
# router.register("students", StudentViewSet, basename="student")
router.register("students", StudentModelViewSet, basename="student")

urlpatterns = [

    # GET (List) and POST (Create)
    # path(
    #     "students/",
    #     StudentViewSet.as_view({
    #         "get": "list",
    #         "post": "create",
    #     }),
    #     name="student-list",
    # ),

    # # GET (Retrieve), PUT (Update), PATCH (Partial Update), DELETE (Destroy)
    # path(
    #     "students/<int:pk>/",
    #     StudentViewSet.as_view({
    #         "get": "retrieve",
    #         "put": "update",
    #         "patch": "partial_update",
    #         "delete": "destroy",
    #     }),
    #     name="student-detail",
    # ),

    path("", include(router.urls)),
]


