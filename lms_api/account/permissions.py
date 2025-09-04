from rest_framework.permissions import BasePermission

class IsAdmin(BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_admin)

class IsLearner(BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_learner)

class IsHost(BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_host)

class IsClient(BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_client)

class IsAdminOrHost(BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_adminorhost)

class IsAdminOrClient(BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_adminorclient)
