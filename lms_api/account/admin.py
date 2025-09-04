from django.contrib import admin as admin1

from django_restful_admin import admin
from account.models import User, ProfileDetails, Academy, Host, SubHost, Learner, ProfessionalDetails, UploadData, Contact, Client, LearnerGroup 
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from django.contrib.auth.admin import GroupAdmin
from django.contrib.auth.models import Group
from django.utils.translation import gettext_lazy as _
# Register your models here.


class UserModelAdmin(BaseUserAdmin):
 

    # The fields to be used in displaying the User model.
    # These override the definitions on the base UserModelAdmin
    # that reference specific fields on auth.User.
    list_display = ["id", "email", "name", "phone", "is_admin", "is_learner", "is_host", "is_subhost", "is_client"]
    list_filter = ["id"]
    fieldsets = [
        ("User Credentials", {"fields": ["email", "phone", "password"]}),
        ("Personal info", {"fields": ["name","image"]}),
        ("Verification", {"fields": ["account_activated", "is_active", "tc"]}),
        ("Permissions", {"fields": ["is_admin", "is_learner", "is_host", "is_subhost", "is_client", "academy_manager", "user_permissions"]}), 
        ("Groups", {"fields": ["groups"]}),
        ("Verifications", {"fields": ["phone_verified", "email_verified"]}),
    ]
    # add_fieldsets is not a standard ModelAdmin attribute. UserModelAdmin
    # overrides get_fieldsets to use this attribute when creating a user.
    # basically fields that you'll fill while creating a user object
    add_fieldsets = [
        (
            None,
            {
                "classes": ["wide"],
                "fields": ["email", "name", "phone", "password1", "password2"],
            },
        ),
    ]
    search_fields = ["email"]
    ordering = ["email", 'id']
    filter_horizontal = []


# Now register the new UserModelAdmin...
admin1.site.register(User, UserModelAdmin)
admin.site.register(User)
admin.site.register(ProfileDetails)
admin1.site.register(ProfessionalDetails)
admin1.site.register(UploadData)
admin1.site.register(ProfileDetails)
admin1.site.register(Academy)
admin1.site.register(Host)
admin1.site.register(SubHost)
admin1.site.register(Learner)
admin1.site.register(Contact)
admin1.site.register(Client) 

# admin1.site.register(ProfileDetails)

# @admin.register(Category, Product)  
# class MyCustomApiAdmin(BaseRestFulModelAdmin):  
#     authentication_classes = (CustomTokenAuthentication,)
# 	permission_classes = [IsAuthenticated] 

admin1.site.unregister(Group)

@admin1.register(LearnerGroup)
class LearnerGroupAdmin(GroupAdmin):
    fieldsets = (
        (None, {'fields': ('name', 'permissions')}),
        (_('Description'), {'fields': ('description',)}),
    )