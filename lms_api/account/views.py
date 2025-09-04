from django.http import JsonResponse
from django.contrib.sessions.backends.db import SessionStore
from account.utils import send_otp_to_phone,send_otp_to_email, inform_admin, notify_user , new_contact, inform_imported_user
from rest_framework.response import Response
from rest_framework.parsers import FileUploadParser
from rest_framework import status, generics, mixins
from rest_framework.views import APIView
from courses.models import Project, ProjectAssignment
from account.models import User, LearnerGroup,  ProfileDetails, Host, SubHost,  Academy, ProfessionalDetails, UploadData, Contact, Client, Learner, ImportFile 
from .serializers import (
    UserRegisterationSerializer,
    VerifyOTPSerializer,
    UserLoginSerializer,
    UserProfileSerializer,
    ProfileUpdateSerializer,
    UserChangePasswordSerializer,
    SendPasswordResetEmailSerializer,
    UserPasswordResetSerializer,
    ProfileDetailDataSerializer,
    UserModelSerializer,
    NotifyUserSerializer,
    CreateHostSerializer,
    HostListSerializer,
    GetHostListSerializer,
    CreateSubHostSerializer,
    ProfessionalDetailsDataSerializer,
    UploadDataSerializer,
    ContactSerializer,
    ProfileImageSerializer,
    AcademySerializer,
    AcademyRetrieveSerializer,
    CreateAcademySerializer,
    CreateClientSerializer,
    ClientDataSerializer,
    GetClientListSerializer,
    SubHostListSerializer,
    AddToGroupSerializer,
    GroupSerializer,
    BulkUploadSerializer,
    AssignProjectSerializer,
    AssignHostSerializer,
    AssignClientToLearnerSerializer,
    AssignClientToHostSerializer,
    ListLearnerSerializer,
    AllLearnerSerializer,
    CreateLearnerSerializer,
    LearnerUserSerializer,
    LearnerSerializer,
)
from django.contrib.auth import authenticate
from django.conf import settings
from rest_framework.permissions import IsAuthenticated
from account.renderers import UserRenderer
from datetime import datetime, timedelta
import pyotp  

import pandas as pd
import csv
from django.core.files.base import ContentFile
from django.core.files.storage import FileSystemStorage

# Generate JWT Token manually
from rest_framework_simplejwt.tokens import RefreshToken

fs = FileSystemStorage(location="tmp/")


def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)

    return {
        "refresh": str(refresh),
        "access": str(refresh.access_token),
    }


# Create your views here.
################################
# User Registration APIView
################################

class UserRegistrationView(APIView):
    renderer_classes = [UserRenderer]

    def post(self, request, format=None):
        data = request.data
        if not request.session.exists(request.session.session_key):
            request.session.create() 
        # try:
        request.session["user"] = request.data
        request.session["name"] = request.data["name"]
        request.session["phone"] = request.data["phone"]
        request.session["email"] = request.data["email"]
        request.session["password"] = request.data["password"]
        phone = request.data["phone"]
        print("phone", phone)
        email = request.data["email"]
        serializer = UserRegisterationSerializer(data=data)
        serializer.is_valid(raise_exception=True)
        try:
            phone_otp = send_otp_to_phone(request, phone)
            email_otp = send_otp_to_email(request, email)
        except Exception as e:
            return Response(
                {
                    "errors": {
                        "non_field_errors": ["Some technical Error Occured ...."]
                    }
                },
                status=status.HTTP_400_BAD_REQUEST,
            )
        print(phone_otp)
        print(email_otp)
    
    
        request.session["phone_otp"] = phone_otp
        request.session["email_otp"] = email_otp
        print("session1", request.session.__dict__)
        
        request.session.save()
        
        
    
        session_key = str(request.session.session_key)
        # print("session1key", session_key)
        return JsonResponse(
            # {"token": token, "msg": "Registration Successful"},
            {"session_key": session_key, "msg": "Credentials Taken, verify OTPs for registration"},
            status=status.HTTP_201_CREATED,
        )
        # except Exception as e:
        #     print("Error sending", e)
        # return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
 


################################
# Verify OTPs APIView
################################
class Test(APIView):
    def get(self, request, format=None):
        data = request.session 

        del request.session["otp_secret_key"]

        return Response(data, status=status.HTTP_200_OK)



class VerifyOTPView(APIView):
    renderer_classes = [UserRenderer]
    # permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        data = request.data
        # print("dict", data["sessionKey"])
     
        
        # if not request.session.exists(request.session.session_key):
        session_stored = SessionStore(session_key=data["session_key"])
        print("session2", session_stored.__dict__ ) 
        serializer = VerifyOTPSerializer(data=request.data, context=request.user)
        # serializer = VerifyOTPSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        phone_otp = serializer.data["phone_otp"]
        email_otp = serializer.data["email_otp"]
        print('otps:', phone_otp, email_otp)
        print(request.session.__dict__)
        # phone_otp_secret_key = request.session["phone_otp_secret_key"]
        phone_otp_secret_key = session_stored.get("phone_otp_secret_key")
        email_otp_secret_key = session_stored.get("email_otp_secret_key")
        # email_otp_secret_key = request.session["email_otp_secret_key"]
        
        print("secret key:", phone_otp_secret_key, email_otp_secret_key)
        # valid_time = request.session["valid_time"]
        valid_time = session_stored.get("valid_time")
        print("valid time:", valid_time)
        if valid_time and phone_otp_secret_key and email_otp_secret_key is not None:
            valid_untill = datetime.fromisoformat(valid_time)
            print(valid_untill)
            print(datetime.now())
            if valid_untill > datetime.now():
                phone_totp = pyotp.TOTP(phone_otp_secret_key, interval=900)# Time validity of OTP
                email_totp = pyotp.TOTP(email_otp_secret_key, interval=900)
                if phone_totp.verify(phone_otp) and email_totp.verify(email_otp):
                    print("all ok")
                    name=session_stored.get('name')
                    email=session_stored.get('email')
                    phone=session_stored.get('phone')
                    password=session_stored.get('password')
                    user= User.objects.create(name=name, email=email, phone=phone, tc=True)
                    user.set_password(password)
                    token = get_tokens_for_user(user)
                    print("user", user)
                    user.phone_verified = True
                    user.email_verified = True
                    # user.is_active = False # user will be active only when admin approves 
                    user.save()
                    learner = Learner.objects.create(user=user)
                    inform_admin(request, user)
               
                    # here i'll delete the sessions
                    del session_stored
                    # del request.session['phone_otp_secret_key']
                    # del request.session['email_otp_secret_key']
                    # del request.session['phone_otp']
                    # del request.session['email_otp']
                    # del request.session['name']
                    # del request.session['password']
                    return JsonResponse({"token": token, "msg": "OTP Verified Successfully"}, status=status.HTTP_202_ACCEPTED)
            else:
                return JsonResponse({"msg": "OTP Time Expired"}, status=status.HTTP_408_REQUEST_TIMEOUT)
        else:
            return JsonResponse({"msg": "You've to Enter Both OTPs"}, status=status.HTTP_400_BAD_REQUEST)
        return Response(
                {
                    "errors": {
                        "non_field_errors": ["OTP Not correct, try again...."]
                    }
                },
            status=status.HTTP_406_NOT_ACCEPTABLE)

################################
# User Login APIView
################################

class UserLoginView(APIView):
    renderer_classes = [UserRenderer]

    def post(self, request, format=None):
        serializer = UserLoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.data.get("email")
        password = serializer.data.get("password")
        user = authenticate(email=email, password=password)
        print("user", user) 
        # if user is not None and user.is_learner and user.account_activated:
        if user is None:
            usertype = None 
        elif user.is_learner:
            usertype = "learner" 
        elif user.is_host:
            usertype = "host" 
        elif user.is_subhost:
            usertype = "subhost" 
        elif user.is_client:
            usertype = "client" 
        elif user.is_admin:
            usertype = "admin" 
        elif user.academy_manager:
            usertype = "academy" 
        elif user.is_host:
            usertype = "host" 
        
        if user is not None:
            token = get_tokens_for_user(user)
            return Response(
                {"token": token, "msg": "Login Successful", "user": usertype},
                status=status.HTTP_200_OK,
            )
        else:
            return Response(
                {
                    "errors": {
                        "non_field_errors": ["Email or Password is not Valid ...."]
                    }
                },
                status=status.HTTP_404_NOT_FOUND,
            )
        # return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


################################
# User Profile APIView
################################

class UserProfileView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def get(self, request, format=None):
        serializer = UserProfileSerializer(request.user)
        return Response(serializer.data, status=status.HTTP_200_OK)
    
    def put(self, request, id=None, format=None):
        try:
            if id is not None:
                user = User.objects.get(id=id)
            else:
                user = request.user
            serializer = ProfileUpdateSerializer(user, data=request.data)
            serializer.is_valid(raise_exception=True)
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Exception as e:
            # print("error in profile update", e)
            return Response(
                {
                    "errors": {
                        "non_field_errors": ["Email or Phone is already taken ...."]
                    }
                },
                status=status.HTTP_400_BAD_REQUEST,
            ) 


################################
# User ChangePassword APIView
################################

class UserChangePasswordView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        
        serializer = UserChangePasswordSerializer(data=request.data, context={"user": request.user})
        serializer.is_valid(raise_exception=True)
        return Response({"msg": "Password Changed Successfully"}, status=status.HTTP_200_OK)
        

################################
# Send Password Reset Email APIView
################################

class SendPasswordResetEmailView(APIView):
    renderer_classes = [UserRenderer]
    def post(self, request, format=None):
        serializer = SendPasswordResetEmailSerializer(data=request.data)
        serializer.is_valid(raise_exception=True) 
        return Response({"msg": "Password Reset link send. Please Check your Email"}, status=status.HTTP_200_OK)


################################
# User Password Reset APIView
################################

class UserPasswordResetView(APIView):
    renderer_classes = [UserRenderer]
    def post(self, request, uid, token, format=None):
        serializer = UserPasswordResetSerializer(data=request.data, context={"uid": uid, "token": token})
        serializer.is_valid(raise_exception=True)
        return Response({"msg": "Password Reset Successfully"}, status=status.HTTP_200_OK)
        

 
################################
# Profile Data ApiView
################################

class ProfileData(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]
    # lookup_fields = ['pk']

    def get(self, request, format=None):
        
        try:
            profile = ProfileDetails.objects.get(user=request.user)
            serializer = ProfileDetailDataSerializer(profile)
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Exception as e:
            
            print("Error", e)
            return Response({"error": "Data Not available"}, status=status.HTTP_404_NOT_FOUND)
          
    def post(self, request, format=None):
        try:
            serializer = ProfileDetailDataSerializer(data=request.data, context={"user": request.user})
            serializer.is_valid(raise_exception=True)
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Exception as e:
            
            print("Error", e)
            return Response(serializer.errors, status=status.HTTP_406_NOT_ACCEPTABLE)



################################
# Profile Details Retrieve, Update & delete Generic View
################################

class ProfileDetailsRetrieve(mixins.RetrieveModelMixin, 
                    mixins.UpdateModelMixin,
                    mixins.DestroyModelMixin,
                    generics.GenericAPIView):
    lookup_field = "user"
    queryset = ProfileDetails.objects.all()
    # queryset = ProfileDetails.objects.filter(User.objects.get(lookup_field))
    serializer_class = ProfileDetailDataSerializer

    def get(self, request, *args, **kwargs):
        return self.retrieve(request, *args, **kwargs)

    def put(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)

    def delete(self, request, *args, **kwargs):
        return self.destroy(request, *args, **kwargs)
    
            

################################
# ProfessionalData List, Create APIView
################################

class ProfessionalDataView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]
    # lookup_fields = ['pk']

    def get(self, request, format=None): # used in MyProfile View
        # if pk is not None:
        # print(request.user)
        try:
            profile = ProfessionalDetails.objects.get(user=request.user)
            # print(profile)
            # user = User.objects.get(email=profile)
            # print(user)
            # user = User.objects.get(pk=pk)
            serializer = ProfessionalDetailsDataSerializer(profile)
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Exception as e:
            
            print("Error", e)
            return Response({"error": "Data Not available"}, status=status.HTTP_404_NOT_FOUND)
        # else: 
        #     return Response({"error": "User Not available"}, status=status.HTTP_404_NOT_FOUND)
    
    def post(self, request, format=None): # Used to upload My Personal Data while registering
        try:
            serializer = ProfessionalDetailsDataSerializer(data=request.data, context={"user": request.user})
            serializer.is_valid(raise_exception=True)
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Exception as e:
            print("Error", e)
            return Response(serializer.errors, status=status.HTTP_404_NOT_FOUND)
    

################################
# ProfessionalData Details, Update, Delete APIView
################################
class ProfessionalDetailsRetrive(mixins.RetrieveModelMixin,
                    mixins.UpdateModelMixin,
                    mixins.DestroyModelMixin,
                    generics.GenericAPIView):
    lookup_field = "user"
    # queryset = ProfessionalDetails.objects.filter(User.objects.get(pk=lookup_fields[0]))
    queryset = ProfessionalDetails.objects.all()
    serializer_class = ProfessionalDetailsDataSerializer
    # parser_classes = [FileUploadParser]  

    def get(self, request, *args, **kwargs):
        return self.retrieve(request, *args, **kwargs)

    def put(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)

    def delete(self, request, *args, **kwargs):
        return self.destroy(request, *args, **kwargs)



################################
# UploadedData List, Create APIView
################################

class UploadedDataView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]
    # lookup_fields = ['pk']

    def get(self, request, format=None):
        try:
            profile = UploadData.objects.get(user=request.user)
            # print(profile)
            # user = User.objects.get(email=profile)
            # print(user)
            # user = User.objects.get(pk=pk)
            serializer = UploadDataSerializer(profile)
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Exception as e:
            
            print("Error", e)
            return Response({"error": "Data Not available"}, status=status.HTTP_404_NOT_FOUND)
        # else: 
        #     return Response({"error": "Data Not available"}, status=status.HTTP_404_NOT_FOUND)
    
    def post(self, request, format=None):
        try:
            serializer = UploadDataSerializer(data=request.data, context={"user": request.user})
            serializer.is_valid(raise_exception=True)
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Exception as e:
            print("Error", e)
            return Response(serializer.errors, status=status.HTTP_404_NOT_FOUND)


################################
# UploadedData Details, Update, Delete APIView
################################
class UploadedDataRetrive(mixins.RetrieveModelMixin,
                    mixins.UpdateModelMixin,
                    mixins.DestroyModelMixin,
                    generics.GenericAPIView):
    lookup_field = "user"
    queryset = UploadData.objects.all()
    serializer_class = UploadDataSerializer
    # parser_classes = [FileUploadParser]

    def get(self, request, *args, **kwargs):
        return self.retrieve(request, *args, **kwargs)

    def put(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)

    def delete(self, request, *args, **kwargs):
        return self.destroy(request, *args, **kwargs)



################################
# Notify User ApiView
################################

class NotifyUser(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, *args, **kwargs):
        try:
            serializer = NotifyUserSerializer( data=request.data)
            # print(serializer)
            serializer.is_valid(raise_exception=True)
            user_id = serializer.data.get("to_user")
            # print("user_id", user_id)
        
            to_user = User.objects.get(id=user_id)
            
            application_status = serializer.data.get("application_status")
            if (application_status == 'Approval') : 
                # print("aproved")
                to_user.account_activated = True
                to_user.is_learner = True
                to_user.save()
            message = serializer.data.get("message")
            
            # print(to_user, application_status, message)
            notify_user(request, to_user, application_status, message)
            return Response({"msg": "User Notified Successfully"}, status=status.HTTP_200_OK)
        except Exception as e:
            print("NotifyError:", e)
            return Response("User Could Not be notified", status=status.HTTP_400_BAD_REQUEST)



  
################################
# User List, Create APIView
################################

class UserListView(mixins.ListModelMixin,
                  mixins.CreateModelMixin,
                  generics.GenericAPIView):
    queryset = User.objects.all()
    serializer_class = UserModelSerializer
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        return self.list(request, *args, **kwargs)

    def post(self, request, *args, **kwargs):
        return self.create(request, *args, **kwargs)


################################
# User Details, Update, Delete APIView
################################

class UserDetails(mixins.RetrieveModelMixin,
                    mixins.UpdateModelMixin,
                    mixins.DestroyModelMixin,
                    generics.GenericAPIView):
    lookup_fields = ['pk']
    queryset = User.objects.all()
    serializer_class = UserModelSerializer
    # parser_classes = [FileUploadParser]

    def get(self, request, *args, **kwargs):
        return self.retrieve(request, *args, **kwargs)

    def put(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)

    def delete(self, request, *args, **kwargs):
        return self.destroy(request, *args, **kwargs)
    

################################
# Learners List, Create APIView
################################

class LearnerListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, format=None):
        learners = Learner.objects.all()
        serializer = AllLearnerSerializer(learners, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    

################################
# Client List APIView
################################

class ClientDetails(APIView):
    def get(self, request, id=None, format=None):
        if id is not None:
            client = Client.objects.get(user=User.objects.get(id=id))
            serializer = GetClientListSerializer(client)
            return Response(serializer.data, status=status.HTTP_200_OK)
        else:
            client = Client.objects.all()
            serializer = GetClientListSerializer(client, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)

    

################################
# Create Create APIView
################################

class ClientCreateView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        serializer = CreateClientSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


################################
# Client Details, Update, Delete  APIView
################################
class ClientRetrieve(mixins.ListModelMixin, 
                    mixins.RetrieveModelMixin,
                    mixins.UpdateModelMixin,
                    mixins.DestroyModelMixin,
                    generics.GenericAPIView):
    lookup_field = "user"
    queryset = Client.objects.all()
    serializer_class = ClientDataSerializer
    # parser_classes = [FileUploadParser]
    
    def get(self, request, *args, **kwargs):
        return self.retrieve(request, *args, **kwargs)

    def put(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)

    def delete(self, request, *args, **kwargs):
        return self.destroy(request, *args, **kwargs)
    


################################
# Contact APIView
################################

class ContactView(APIView):
    renderer_classes = [UserRenderer]

    def post(self, request, format=None):
        serializer = ContactSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        name = serializer.data.get("name")
        email = serializer.data.get("email")
        phone = serializer.data.get("phone")
        message = serializer.data.get("message")
        new_contact(name, email, phone, message)
        return Response({"msg" : "Your Query is Submitted"}, status=status.HTTP_202_ACCEPTED)


################################
# Create APIView
################################

class UploadProfileImageView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        try:
            user=User.objects.get(email=request.user)
            serializer=ProfileImageSerializer(data=request.data)
            serializer.is_valid(raise_exception=True)
            image=serializer.data.get("image")
            user.image=image
            user.save()
            return Response({"msg" : "Your image is uploaded successfully"}, status=status.HTTP_202_ACCEPTED)
        except Exception as e:
            print("UploadImageError:", e)
            return Response({"msg" : "Image failed to be uploaded"}, status=status.HTTP_400_BAD_REQUEST)


################################
# Create Academy APIView
################################

class CreateAcademyView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        serializer = CreateAcademySerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
   

################################
# List Academy APIView
################################

class AcademyListView(mixins.ListModelMixin,
                  mixins.CreateModelMixin,
                  generics.GenericAPIView):
    queryset = Academy.objects.all()
    serializer_class = AcademySerializer
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        return self.list(request, *args, **kwargs)
 


################################
# Academy Details APIView
################################

class AcademyDetailsView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def get(self, request, id=None, format=None):
        if id is not None:
            academy = Academy.objects.get(user=User.objects.get(id=id))
            serializer = AcademySerializer(academy)
            return Response(serializer.data, status=status.HTTP_200_OK)
        else:
            academy = Academy.objects.all() 
            serializer = AcademySerializer(academy, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)



class AcademyRetriveView(mixins.ListModelMixin, 
                    mixins.RetrieveModelMixin,
                    mixins.UpdateModelMixin,
                    mixins.DestroyModelMixin,
                    generics.GenericAPIView):
    lookup_fields = ['pk']
    queryset = Academy.objects.all()
    serializer_class = AcademyRetrieveSerializer 
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        return self.retrieve(request, *args, **kwargs)

    def put(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)

    def delete(self, request, *args, **kwargs):
        return self.destroy(request, *args, **kwargs)

################################
# Host Create APIView
################################

class HostCreateView(APIView): 
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        serializer = CreateHostSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
            

################################
# Host List,  APIView
################################
# class HostDetails(mixins.ListModelMixin, 
#                     mixins.RetrieveModelMixin,
#                     mixins.UpdateModelMixin,
#                     mixins.DestroyModelMixin,
#                     generics.GenericAPIView):
#     # lookup_fields = ['pk']
#     queryset = Host.objects.all()
#     serializer_class = GetHostListSerializer
#     # parser_classes = [FileUploadParser]

#     def get(self, request, *args, **kwargs):
#         return self.list(request, *args, **kwargs)

class HostDetails(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def get(self, request, id=None, format=None):
        if id is not None:
            host = Host.objects.get(user=User.objects.get(id=id))
            serializer = GetHostListSerializer(host)
            return Response(serializer.data, status=status.HTTP_200_OK)
        else:
            host = Host.objects.all() 
            serializer = GetHostListSerializer(host, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
    

################################
# Host Details, Update, Delete  APIView
################################
class HostRetrieve(mixins.ListModelMixin, 
                    mixins.RetrieveModelMixin,
                    mixins.UpdateModelMixin,
                    mixins.DestroyModelMixin,
                    generics.GenericAPIView):
    lookup_field = "user"
    queryset = Host.objects.all()
    # serializer_class = HostListSerializer
    permission_classes = [IsAuthenticated]
    serializer_class = GetHostListSerializer
    # parser_classes = [FileUploadParser]
    
    def get(self, request, *args, **kwargs):
        print("retrieveHost")
        return self.retrieve(request, *args, **kwargs)

    def put(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)

    def delete(self, request, *args, **kwargs):
        return self.destroy(request, *args, **kwargs)
    
################################
# SubHost Create APIView
################################

class SubHostCreateView(APIView): 
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        serializer = CreateSubHostSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    
    def get(self, request, id=None, format=None):
        if id is not None:
            subhost = SubHost.objects.get(user=User.objects.get(id=id))
            serializer = SubHostListSerializer(subhost)
            return Response(serializer.data, status=status.HTTP_200_OK)
        else:
            subhost = SubHost.objects.all() 
            serializer = SubHostListSerializer(subhost, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
    

################################
# SubHost List,  APIView
################################
class SubHostDetails(mixins.ListModelMixin, 
                    mixins.RetrieveModelMixin,
                    mixins.UpdateModelMixin,
                    mixins.DestroyModelMixin,
                    generics.GenericAPIView):
    # lookup_fields = ['pk']
    queryset = SubHost.objects.all()
    serializer_class = SubHostListSerializer
    # parser_classes = [FileUploadParser]

    def get(self, request, *args, **kwargs):
        return self.list(request, *args, **kwargs)
    
    
################################
# SubHost Details, Update, Delete  APIView
################################

class SubHostRetrieve(mixins.ListModelMixin, 
                    mixins.RetrieveModelMixin,
                    mixins.UpdateModelMixin,
                    mixins.DestroyModelMixin,
                    generics.GenericAPIView):
    lookup_field = "user"
    queryset = SubHost.objects.all()
    serializer_class = SubHostListSerializer
    # parser_classes = [FileUploadParser]
    
    def get(self, request, *args, **kwargs):
        return self.retrieve(request, *args, **kwargs)

    def put(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)

    def delete(self, request, *args, **kwargs):
        return self.destroy(request, *args, **kwargs)
    

################################
# Add to Group  APIView
################################

class AddToGroupView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]
    
    def post(self, request, format=None):
        serializers = AddToGroupSerializer(data=request.data)
        serializers.is_valid(raise_exception=True)
        user = serializers.data.get("user")
        group = serializers.data.get("group")
        user = User.objects.get(email=user)
        print("user", user)

        group1 = LearnerGroup.objects.get(name=group)
        print("group", group1)
        user.groups.add(group1)
        user.save()
        return Response(serializers.data, status=status.HTTP_202_ACCEPTED )
    
    def get(self, request, format=None):
        pass


################################
#  Group List APIView
################################

class GroupListView(mixins.ListModelMixin,
                  mixins.CreateModelMixin,
                  generics.GenericAPIView):
    queryset = LearnerGroup.objects.all()
    serializer_class = GroupSerializer
    # permission_classes = [IsAdmin]
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        return self.list(request, *args, **kwargs)

    def post(self, request, *args, **kwargs):
        return self.create(request, *args, **kwargs)


################################
# Create Learners  APIView
################################

class CreateLearnerView(APIView):  
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        serializer = CreateLearnerSerializer(data=request.data)
        serializer.is_valid(raise_exception=True) 
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    

################################
# Bulk User Upload APIView
################################

class BulkUserUpload(APIView):
    renderer_classes = [UserRenderer]
    # parser_classes = (FileUploadParser,)
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        print("Posting", request.data)
        # print("Posting1", request.FILES["file"])
        # file = request.FILES["file"]
        # serializer = BulkUploadSerializer(data=request.data) 
        # print(request.data)
        # serializer.is_valid(raise_exception=True)

        # file = request.data['file']
        file = request.FILES['file']
        print(file)
        obj = ImportFile.objects.create(file=file)
        print('path', obj.file)
        # create_bulk_users(obj)
        # Read the CSV file using pandas
        try:
            # df = pd.read_csv(obj) 
            create_bulk_users(obj.file)
        except Exception as e:
            print('Error', e)
            return Response({'error': e}, status=status.HTTP_400_BAD_REQUEST)
        
        return Response({"msg": "Learners imported Successfully "}, status=status.HTTP_200_OK)
    
import pandas as pd
def create_bulk_users(file_path):
    df = pd.read_csv(file_path, delimiter=",")
    print("fn", df.values)
    list_of_csv = [list(row) for row in df.values]
    print("list_of_csv", list_of_csv)

    for l in list_of_csv:
        # print("fn", l)
        print("email", l[0])
        print("name", l[1])
        print("phone", l[2])
        print("pass", l[3])
        user = User.objects.create( # note: Change create to "bulk create"
            email=l[0],
            name=l[1],
            phone=l[2],
            password=l[3] 
        )
        user.is_learner=True
        user.email_verified=True
        user.account_activated = True
        user.tc = True
        # inform_imported_user(user.email, user.name, user.phone)
        user.save()
        Learner.objects.create(user=user)
    

################################
# Assign Project,  APIView
################################

class AssignProjectView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        serializer = AssignProjectSerializer(data=request.data)
        serializer.is_valid(raise_exception=True) 
        learner = Learner.objects.get(user = serializer.data.get("learner"))
        project = Project.objects.get(id = serializer.data.get("project"))
        assign = ProjectAssignment.objects.create(learner=learner, project=project)
        
        print("Assigning", assign)
        return Response({"msg": "Project assigned successfully"}, status=status.HTTP_200_OK )
    

################################
# Assign Host to Learners,  APIView
################################

class AssignHostView(APIView):
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        serializer = AssignHostSerializer(data=request.data)
        serializer.is_valid(raise_exception=True) 
        
        return Response({"msg": "Host assigned successfully"}, status=status.HTTP_200_OK )


################################
# Assign Client to Learner,  APIView
################################

class AssignClientToLearnerView(APIView):  
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        serializer = AssignClientToLearnerSerializer(data=request.data)
        serializer.is_valid(raise_exception=True) 
        return Response(serializer.data, status=status.HTTP_200_OK )
        # learner = Learner.objects.get(user = serializer.data.get("learner"))
        # host = Host.objects.get(id = serializer.data.get("host"))
        # learner.host = host
        # learner.save()
        # print("Assigning", learner, host)
        # return Response({"msg": "Host assigned successfully"}, status=status.HTTP_200_OK )
  

################################
# Assign Client to Host,  APIView
################################

class AssignClientToHostView(APIView): # I'll see this later
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        serializer = AssignClientToHostSerializer(data=request.data)
        serializer.is_valid(raise_exception=True) 
        client = Client.objects.get(id = serializer.data.get("client"))
        host = Host.objects.select_related("client").get(id = serializer.data.get("host"))
        host.client = client
        host.save()
        print("Assigning", Client, host)
        return Response({"msg": "Host assigned to the client successfully"}, status=status.HTTP_200_OK )
    

################################
# Get Client's Host  APIView
################################

class ClientsHostView(APIView):  
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def get(self, request, id=None, format=None):
        if id is not None:
            client = Client.objects.get(user=id)
            hosts = Host.objects.filter(client=client)
            print("hosts", hosts)
            serializer = HostListSerializer(hosts, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)

# class HostRetrieve(mixins.ListModelMixin, 
#                     mixins.RetrieveModelMixin,
#                     mixins.UpdateModelMixin,
#                     mixins.DestroyModelMixin,
#                     generics.GenericAPIView):
#     lookup_field = "user"
#     queryset = Host.objects.all()
#     serializer_class = HostListSerializer
#     # parser_classes = [FileUploadParser]
    
#     def get(self, request, *args, **kwargs):
#         return self.retrieve(request, *args, **kwargs)

################################
# Get Client's Learners  APIView
################################

class ClientsLearnersView(APIView):  
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def get(self, request, id=None, format=None):
        if id is not None:
            client = Client.objects.get(user=id)
            learner = client.clients_learner.all()
            # print("learner", learner)
            serializer = AllLearnerSerializer(learner, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
        else:
            client = Client.objects.get(user=request.user)
            learner = client.clients_learner.all()
            # print("learner", learner)
            serializer = AllLearnerSerializer(learner, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
        

################################
# Get Host's Learners  APIView
################################

class HostsLearnersView(APIView):  
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]
 
    def get(self, request, id=None, format=None):
        if id is not None:
            host = Host.objects.get(user=id)
            learner = host.hosts_learner.all()
            print("learner", learner)
            serializer = AllLearnerSerializer(learner, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
        else:
            host = Host.objects.get(user=request.user)
            learner = host.hosts_learner.all()
            print("learner", learner)
            serializer = AllLearnerSerializer(learner, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)  
        

################################
# Get SubHost's Learners  APIView
################################

class SubHostsLearnersView(APIView):  
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]
 
    def get(self, request, id=None, format=None):
        if id is not None:
            subhost = SubHost.objects.get(user=id)
            learner = subhost.subhosts_learner.all()
            print("learner", learner)
            serializer = AllLearnerSerializer(learner, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
        else:
            subhost = SubHost.objects.get(user=request.user)
            learner = subhost.subhosts_learner.all()
            print("learner", learner)
            serializer = AllLearnerSerializer(learner, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)  
        

################################
# Get Academy's Learners  APIView
################################

class AcademysLearnersView(APIView):  
    renderer_classes = [UserRenderer]
    permission_classes = [IsAuthenticated]

    def get(self, request, id=None, format=None):
        if id is not None:
            academy = Academy.objects.get(user=id)
            learner = academy.academy_learner.all()
            # print("learner", learner)
            serializer = AllLearnerSerializer(learner, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
        else: 
            academy = Academy.objects.get(user=request.user)
            learner = academy.academy_learner.all()
            serializer = AllLearnerSerializer(learner, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)



# ################################
# # Create Learner Serializer 
# ################################

# class CreateLearnerSerializer(serializers.Serializer):
#     name = serializers.CharField(max_length=120)
#     email = serializers.CharField(max_length=120)
#     phone = serializers.CharField(max_length=120)
#     title = serializers.CharField(max_length=120)
#     id_number = serializers.CharField(max_length=120)
#     date_of_birth = serializers.CharField(max_length=120)
#     ethnicity = serializers.CharField(max_length=120)
#     citizenship = serializers.CharField(max_length=120)
#     disability = serializers.CharField(max_length=120)
#     gender = serializers.CharField(max_length=120)
#     tax_number = serializers.CharField(max_length=120)
#     employment_status = serializers.CharField(max_length=120)
#     home_language = serializers.CharField(max_length=120)
#     street_address = serializers.CharField(max_length=120)
#     residential_area = serializers.CharField(max_length=120)
#     city = serializers.CharField(max_length=120)
#     province = serializers.CharField(max_length=120)
#     postal_code = serializers.CharField(max_length=120)
#     postal_address = serializers.CharField(max_length=120)
#     emergency_number = serializers.CharField(max_length=120)
#     whatsapp_number = serializers.CharField(max_length=120)
#     last_school = serializers.CharField(max_length=120)
#     last_school_year = serializers.CharField(max_length=120)

#     class Meta:
#         fields = "__all__"

#     def validate(self, attrs):
#         name = attrs.get('name')
#         email = attrs.get('email')
#         phone = attrs.get('phone')
#         if User.objects.filter(email=email).exists() or User.objects.filter(phone=phone).exists():
#             raise serializers.ValidationError("User with this email or phone already exists...")
#         else:
#             user = User.objects.create(name=name, email=email, phone=phone)
#             user.is_learner = True
#             user.account_activated = True
#             user.email_verified = True
#             user.tc = True
#             user.save()
#             learner = Learner.objects.create(user=user)

#             profile = ProfileDetails.objects.create(user=user)
#             profile.approved = True
#             profile.title = attrs.get('title')
#             profile.id_number = attrs.get('id_number')
#             profile.date_of_birth = attrs.get('date_of_birth')
#             profile.ethnicity = attrs.get('ethnicity')
#             profile.citizenship = attrs.get('citizenship')
#             profile.disability = attrs.get('disability')
#             profile.gender = attrs.get('gender')
#             profile.save()
            
#             professional = ProfessionalDetails.objects.create(user=user)
#             professional.approved = True
#             professional.tax_number = attrs.get('tax_number')
#             professional.employment_status = attrs.get('employment_status')
#             professional.home_language = attrs.get('home_language')
#             professional.street_address = attrs.get('street_address')
#             professional.residential_area = attrs.get('residential_area')
#             professional.city = attrs.get('city')
#             professional.province = attrs.get('province')
#             professional.postal_code = attrs.get('postal_code')
#             professional.postal_address = attrs.get('postal_address')
#             professional.emergency_number = attrs.get('emergency_number')
#             professional.whatsapp_number = attrs.get('whatsapp_number')
#             professional.last_school = attrs.get('last_school')
#             professional.last_school_year = attrs.get('last_school_year')
#             professional.save()
#             print("learner", learner, profile, professional)
#             return attrs

