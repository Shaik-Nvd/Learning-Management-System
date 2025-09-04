from rest_framework import serializers
from account.models import User, ProfileDetails, Academy, Academy, Host, SubHost, Learner, ProfessionalDetails, UploadData, Contact, Client, LearnerGroup
from .utils import Util
from django.utils.encoding import smart_str, force_bytes, DjangoUnicodeDecodeError
from django.utils.http import urlsafe_base64_decode, urlsafe_base64_encode
from django.contrib.auth.tokens import PasswordResetTokenGenerator

################################
# User Registration Serializer  
################################
 
class UserRegisterationSerializer(serializers.ModelSerializer):
    password2 = serializers.CharField(style={'input_type': 'password'}, write_only=True)
    class Meta:
        model = User
        fields = ["email", "name", "phone", "password", "password2", "tc"]
        extra_kwargs = {
            "password": {"write_only": True}
        }

    # Validating Password and Confirm Password while Registering
    def validate(self, attrs):
        password = attrs.get('password')
        password2 = attrs.get('password2')
        if password != password2:
            raise serializers.ValidationError("Passwords do not match")
        return attrs
    
    # def create(self, validate_data):
    #     print("validate_data", validate_data)
    #     return User.objects.create_user(**validate_data)
    

################################
# Verify OTPs Serializer 
################################
    
class VerifyOTPSerializer(serializers.Serializer):
    phone_otp = serializers.CharField(max_length=8)
    email_otp = serializers.CharField(max_length=8)
    session_key = serializers.CharField(max_length=50)

    class Meta:
        fields = ["phone_otp", "email_otp", "session_key"]

    def validate(self, attrs):
        phone_otp = attrs.get('phone_otp')
        email_otp = attrs.get('email_otp')
        if phone_otp is None or email_otp is None:
            raise serializers.ValidationError("You must enter both the OTPs")
        return attrs


################################
# User Login Serializer 
################################

class UserLoginSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(max_length=255)
    class Meta:
        model = User
        fields = ['email', 'password']


################################
# Host Login Serializer 
################################

class UserLoginSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(max_length=255)
    class Meta:
        model = User
        fields = ['email', 'password']


################################
# Profile View Serializer 
################################      
        
class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        # fields = ['id', 'email', 'name']
        fields = "__all__"
        


################################
# Profile View Serializer 
################################      
        
class ProfileUpdateSerializer(serializers.ModelSerializer):
    name = serializers.CharField(required=False)
    email = serializers.CharField(required=False)
    phone = serializers.CharField(required=False)
    password = serializers.CharField(required=False)

    class Meta:
        model = User
        # fields = ['id', 'email', 'name']
        fields = "__all__"
        

################################
# User Change Password Serializer 
################################

class UserChangePasswordSerializer(serializers.Serializer):
    password = serializers.CharField(max_length=255, style={"input_type": "password"}, write_only=True)
    password2 = serializers.CharField(max_length=255, style={"input_type": "password"}, write_only=True)
    class Meta:
        fields = ["password", "pasword2"]

    def validate(self, attrs):
        password = attrs.get('password')
        password2 = attrs.get('password2')
        user = self.context.get('user')
        if password != password2:
            raise serializers.ValidationError("Password and Confirm Password doesn't match.")
        
        user.set_password(password)
        user.save()
        return attrs


################################
# USER Serializer 
################################

class SendPasswordResetEmailSerializer(serializers.Serializer):
    email = serializers.EmailField(max_length=225)
    class Meta:
        fields = ['email']
    
    def validate(self, attrs):
        email = attrs.get('email')
        if User.objects.filter(email=email).exists():
            user = User.objects.get(email=email)
            # We are extracting the id of the user and encoding it into bytes
            # urlsafe_base64_encode: this function doesn't work on integers, so we used force_bytes
            uid = urlsafe_base64_encode(force_bytes(user.id))
            print("Encoded user id", uid)
            token = PasswordResetTokenGenerator().make_token(user)
            print("Password Reset Token", token)
            link = "http://localhost:3000/api/user/reset/"+uid+"/"+token+"/"
            print("Password reset link",link)
            # Send Email 
            body = "Click following Link to Reset Your Password " + link
            data = {
                "subject": "Reset Your Password",
                "body": body,
                "to_email": user.email,
                # "to_email": "akashkr.sahebjung5@gmail.com",
            }
            Util.send_email(data)
            return attrs

        else:
            raise serializers.ValidationError("You are not Registered User")
        return 


################################
# USER Password Reset Serializer 
################################

class UserPasswordResetSerializer(serializers.Serializer):
    password = serializers.CharField(max_length=255, style={"input_type": "password"}, write_only=True)
    password2 = serializers.CharField(max_length=255, style={"input_type": "password"}, write_only=True)
    
    class Meta:
        fields = ["password", "pasword2"]
    
    def validate(self, attrs):
        try:
            password = attrs.get("password")
            password2 = attrs.get("password2")
            uid = self.context.get("uid")
            token = self.context.get("token")
            print(password, password2)
            if password != password2:
                raise serializers.ValidationError("Password and Confirm Password doesn't match.") 
            id = smart_str(urlsafe_base64_decode(uid))
            user = User.objects.get(id=id)
            if not PasswordResetTokenGenerator().check_token(user, token):
                raise serializers.ValidationError("Token is not Valid or Expired.")
            user.set_password(password)
            user.save()
            return attrs
        except DjangoUnicodeDecodeError as identifier:
            raise serializers.ValidationError("Token is not Valid or Expired")

    
   



################################
# USER Serializer 
################################

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        # fields = "__all__"
        fields = ["id", "name", "email", "phone", "image", "tc", "is_active", "is_admin", "is_learner", "is_host","is_subhost","is_client","academy_manager"]


################################
# USER Serializer 
################################

class UserModelSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = "__all__"
        # fields = ["name", "email", "phone", "tc", "is_active", "is_admin", "account_activated", "phone_verified", "email_verified", "is_learner", "is_host", "created_at", "updated_at"]

################################
# OTP Verification Serializer 
################################

# class OtpVerification(serializers.ModelSerializer):
#     sms_otp = serializers.CharField(max_length=6)
#     mail_otp = serializers.CharField(max_length=6)
#     class Meta:
#         fields = ["sms_otp", "mail_otp"]
    
#     def validate()


################################
# Profile Details Data Serializer 
################################

class ProfileDetailsDataSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProfileDetails 
        fields = "__all__"



################################
# Profile Details Serializer 
################################    

class ProfileDetailDataSerializer(serializers.ModelSerializer):     
    class Meta:
        model = ProfileDetails 
        fields = "__all__"
    
        


################################
# Professional Details Data Serializer 
################################

class ProfessionalDetailsDataSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProfessionalDetails 
        fields = "__all__"



################################
# Upload Data Serializer 
################################

class UploadDataSerializer(serializers.ModelSerializer):
    class Meta:
        model = UploadData 
        fields = "__all__"
################################
# Notify User Serializer 
################################

class NotifyUserSerializer(serializers.Serializer):
    # print("hi")
    # from_admin = serializers.EmailField()
    to_user = serializers.UUIDField()
    application_status = serializers.CharField(max_length=100)
    message = serializers.CharField(max_length=210)
    class Meta:
        fields = [ "to_user", "application_status", "message"]


################################
# Create Learner Serializer 
################################

class CreateLearnerSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=120)
    email = serializers.CharField(max_length=120)
    phone = serializers.CharField(max_length=120)
    title = serializers.CharField(max_length=120)
    id_number = serializers.CharField(max_length=120)
    date_of_birth = serializers.CharField(max_length=120)
    ethnicity = serializers.CharField(max_length=120)
    citizenship = serializers.CharField(max_length=120)
    disability = serializers.CharField(max_length=120)
    gender = serializers.CharField(max_length=120)
    tax_number = serializers.CharField(max_length=120)
    employment_status = serializers.CharField(max_length=420)
    
    home_language = serializers.CharField(max_length=120)
    street_address = serializers.CharField(max_length=120)
    residential_area = serializers.CharField(max_length=120)
    city = serializers.CharField(max_length=120)
    province = serializers.CharField(max_length=120)
    postal_code = serializers.CharField(max_length=120)
    postal_address = serializers.CharField(max_length=120)
    emergency_number = serializers.CharField(max_length=120)
    whatsapp_number = serializers.CharField(max_length=120)
    last_school = serializers.CharField(max_length=120)
    last_school_year = serializers.CharField(max_length=120)

    # department = serializers.CharField(max_length=120)
    # host = serializers.CharField(max_length=120, required=False)
    # subhost = serializers.CharField(max_length=120, required=False)
    # client = serializers.CharField(max_length=120, required=False)
    # academy = serializers.CharField(max_length=120, required=False)

    class Meta:
        fields = "__all__"

    def validate(self, attrs):
        name = attrs.get('name')
        email = attrs.get('email')
        phone = attrs.get('phone')
        if User.objects.filter(email=email).exists() or User.objects.filter(phone=phone).exists():
            raise serializers.ValidationError("User with this email or phone already exists...")
        else:
            user = User.objects.create(name=name, email=email, phone=phone)
            user.is_learner = True
            user.account_activated = True
            user.email_verified = True
            user.tc = True
            user.save()
            learner = Learner.objects.create(user=user, department=attrs.get("department"))

            profile = ProfileDetails.objects.create(user=user)
            profile.approved = True
            profile.title = attrs.get('title')
            profile.id_number = attrs.get('id_number')
            profile.date_of_birth = attrs.get('date_of_birth')
            profile.ethnicity = attrs.get('ethnicity')
            profile.citizenship = attrs.get('citizenship')
            profile.disability = attrs.get('disability')
            profile.gender = attrs.get('gender')
            profile.save()
            
            professional = ProfessionalDetails.objects.create(user=user)
            professional.approved = True
            professional.tax_number = attrs.get('tax_number')
            professional.employment_status = attrs.get('employment_status')
            professional.home_language = attrs.get('home_language')
            professional.street_address = attrs.get('street_address')
            professional.residential_area = attrs.get('residential_area')
            professional.city = attrs.get('city')
            professional.province = attrs.get('province')
            professional.postal_code = attrs.get('postal_code')
            professional.postal_address = attrs.get('postal_address')
            professional.emergency_number = attrs.get('emergency_number')
            professional.whatsapp_number = attrs.get('whatsapp_number')
            professional.last_school = attrs.get('last_school')
            professional.last_school_year = attrs.get('last_school_year')
            professional.save()
            print("learner", learner, profile, professional)
            return attrs


################################
# Learner Serializer 
################################

class LearnerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Learner
        fields = "__all__"


class LearnerUserSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=120)
    email = serializers.CharField(max_length=120)
    department = serializers.CharField(max_length=120)
    host = serializers.CharField(max_length=120)
    # subhost = serializers.CharField(max_length=120)
    # client = serializers.CharField(max_length=120)
    # academy = serializers.CharField(max_length=120)
    # user = UserModelSerializer()
    # user = UserSerializer()
    # learners = LearnerSerializer()



################################
# All Learner Serializer 
################################

class AllLearnerSerializer(serializers.ModelSerializer):
    user = UserSerializer()
    host = serializers.CharField(max_length=150)
    subhost = serializers.CharField(max_length=150)
    client = serializers.CharField(max_length=150)
    academy = serializers.CharField(max_length=150)

    class Meta:
        model = Learner
        fields = "__all__"


################################
# List Learner Serializer 
################################

class ListLearnerSerializer(serializers.Serializer):
    id = serializers.IntegerField() 
    user = serializers.CharField(max_length=120)
    department = serializers.CharField(max_length=120)
    host = serializers.CharField(max_length=120)
    subhost = serializers.CharField(max_length=120)
    client = serializers.CharField(max_length=120)
    academy = serializers.CharField(max_length=120)
    
    class Meta:
        fields = "__all__"


################################
# Client's Learner Serializer 
################################
class ClientsLearnerSerializer(serializers.ModelSerializer):
    user = UserSerializer()
    host = serializers.CharField(max_length=150)
    subhost = serializers.CharField(max_length=150)
    client = serializers.CharField(max_length=150)
    academy = serializers.CharField(max_length=150)

    class Meta:
        model = Learner
        fields = "__all__"

################################
# Academy Serializer 
################################

class AcademySerializer(serializers.ModelSerializer):
    user = UserSerializer()
    class Meta:
        model = Academy
        fields = "__all__"


 
################################
# Academy Retrieve Serializer 
################################

class AcademyRetrieveSerializer(serializers.Serializer):
    user = serializers.CharField(max_length=120)
    name = serializers.CharField(max_length=120)
    vat_no = serializers.CharField(max_length=120)
    bee_level = serializers.CharField(max_length=120)
    registration_no = serializers.CharField(max_length=120)
    description = serializers.CharField(max_length=120)
    location = serializers.CharField(max_length=120)
    website = serializers.CharField(max_length=120)
    founded_year = serializers.CharField(max_length=120)
    employees = serializers.CharField(max_length=120)
    learners_active = serializers.CharField(max_length=120)
    learners_not_placed = serializers.CharField(max_length=120)
 
    class Meta:
        fields = "__all__"


################################
# create Academy Serializer 
################################

class CreateAcademySerializer(serializers.Serializer):
    name = serializers.CharField(max_length=150)
    email = serializers.EmailField(max_length=150)
    phone = serializers.CharField(max_length=12) 
    registration_no = serializers.CharField(max_length=120)
    vat_no = serializers.CharField(max_length=120)
    website = serializers.CharField(max_length=120)

    class Meta:
        fields = "__all__"

    def validate(self, attrs):
        name = attrs.get('name')
        email = attrs.get('email')
        phone = attrs.get('phone')
        registration_no = attrs.get('registration_no')
        vat_no = attrs.get('vat_no')
        website = attrs.get('website')

        if User.objects.filter(email=email).exists() or User.objects.filter(phone=phone).exists():
            raise serializers.ValidationError("User with this email or phone already exists...")
        else:
            user = User.objects.create(name=name, email=email, phone=phone)
            user.academy_manager = True
            user.account_activated = True
            user.email_verified = True
            user.tc = True
            user.save()
            # client = Client.objects.get(user=attrs.get('client'))
            academy = Academy.objects.create(user=user, name=name, registration_no=registration_no, vat_no=vat_no, website=website)
            print("academy", academy)
            return attrs


################################
# GetHost Serializer 
################################

class HostListSerializer(serializers.ModelSerializer):
    user = UserSerializer
    class Meta:
        model = Host
        fields = "__all__"

################################
# GetHost Serializer 
################################

class GetHostListSerializer(serializers.ModelSerializer):
    user = UserSerializer()
    company_name = serializers.CharField(max_length=150)
    client = serializers.CharField(max_length=150)
    # user = serializers.CharField(max_length=150)
    # user = serializers.CharField(max_length=150)
    # user = serializers.CharField(max_length=150)
    # user = serializers.CharField(max_length=150)

    class Meta:  
        model = Host
        fields = "__all__"


################################
# GetSubHost Serializer 
################################

class SubHostListSerializer(serializers.ModelSerializer):
    user = UserSerializer()
    client = serializers.CharField(max_length=150)
    host = serializers.CharField(max_length=150)
    
    class Meta:
        model = SubHost
        fields = "__all__"
    
 # Validating Password and Confirm Password while Registering
    # def validate(self, attrs):
    #     password = attrs.get('password')
    #     password2 = attrs.get('password2')
    #     if password != password2:
    #         raise serializers.ValidationError("Passwords do not match")
    #     return attrs
        

        
################################
# Client Data Serializer 
################################

class ClientDataSerializer(serializers.ModelSerializer):
    class Meta:
        model = Client
        fields = "__all__"        


################################
# Client List Serializer 
################################

class GetClientListSerializer(serializers.ModelSerializer):
    user = user = UserSerializer()
    company_name = serializers.CharField(max_length=150)

    class Meta: 
        model = Client
        fields = "__all__"


################################
# Host Serializer 
################################
 
class CreateHostSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=150)
    email = serializers.EmailField(max_length=150)
    phone = serializers.CharField(max_length=12) 
    department = serializers.CharField(max_length=120)
    client = serializers.CharField(max_length=120)
    company_name = serializers.CharField(max_length=120)
    address = serializers.CharField(max_length=120)
    region = serializers.CharField(max_length=120)

    # class Meta:
    #     # model = Host
    #     # fields = "__all__"
    #     fields = ["name", "email", "phone", "company_name", "department", "client", "address", "region" ]

    def validate(self, attrs):
        name = attrs.get('name')
        email = attrs.get('email')
        phone = attrs.get('phone')
        department = attrs.get('department')
        company_name = attrs.get('company_name')
        address = attrs.get('address')
        region = attrs.get('region')

        if User.objects.filter(email=email).exists() or User.objects.filter(phone=phone).exists():
            raise serializers.ValidationError("User with this email or phone already exists...")
        else:
            user = User.objects.create(name=name, email=email, phone=phone)
            user.is_host = True
            user.account_activated = True
            user.email_verified = True
            user.tc = True
            
            client = Client.objects.get(id=attrs.get('client'))
            host = Host.objects.create(user=user, company_name=company_name, department=department, client=client, address=address, region=region)
            user.save()
            print("host", host)
            return attrs

################################
# SubHost Serializer 
################################
 
class CreateSubHostSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=150)
    email = serializers.EmailField(max_length=150)
    phone = serializers.CharField(max_length=12) 
    host = serializers.CharField(max_length=120)
    client = serializers.CharField(max_length=120)
    company_name = serializers.CharField(max_length=150)
    # qualification = serializers.CharField(max_length=150)
    # date_of_birth = serializers.DateField()

    class Meta:
        # model = SubHost
        fields = "__all__"
        # fields = ["name", "email", "phone", "password", "academy", "department", "qualification", "date_of_birth" ]

    def validate(self, attrs):
        name = attrs.get('name')
        email = attrs.get('email')
        phone = attrs.get('phone')
        company_name = attrs.get('company_name')

        if User.objects.filter(email=email).exists() or User.objects.filter(phone=phone).exists():
            raise serializers.ValidationError("User with this email or phone already exists...")
        else:
            user = User.objects.create(name=name, email=email, phone=phone)
            user.is_subhost = True
            user.account_activated = True
            user.email_verified = True
            user.tc = True
            user.save()
            client = Client.objects.get(user=attrs.get('client'))
            host = Host.objects.get(user=attrs.get('host'))
            subhost = SubHost.objects.create(user=user, company_name=company_name, client=client, host=host)
            print("subhost", subhost)
            return attrs

################################
# Client Serializer 
################################
 
class CreateClientSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=150)
    company_name = serializers.CharField(max_length=150)
    email = serializers.EmailField(max_length=150)
    phone = serializers.CharField(max_length=12) 
    ngo = serializers.CharField(max_length=120)
    registration_no = serializers.CharField(max_length=120)
    vat_no = serializers.CharField(max_length=150)
    sponsor = serializers.CharField(max_length=150)
    hosting_provider = serializers.CharField(max_length=150)
    project_provider = serializers.CharField(max_length=150)

    class Meta:
        # model = Host
        # fields = "__all__"
        fields = ["name", "email", "phone", "ngo", "registration_no", "vat_no"]

    def validate(self, attrs):
        name = attrs.get('name')
        email = attrs.get('email')
        phone = attrs.get('phone')
        company_name = attrs.get('company_name')
        ngo = attrs.get('ngo')
        registration_no = attrs.get('registration_no')
        vat_no = attrs.get('vat_no')
        sponsor = attrs.get('sponsor')
        hosting_provider = attrs.get('hosting_provider')
        project_provider = attrs.get('project_provider')
        print(sponsor, project_provider, hosting_provider)

        if User.objects.filter(email=email).exists() or User.objects.filter(phone=phone).exists():
            raise serializers.ValidationError("User with this email or phone already exists...")
        else:
            user = User.objects.create(name=name, email=email, phone=phone)
            user.is_client = True
            user.account_activated = True
            user.email_verified = True
            user.tc = True
            user.save()
            client = Client.objects.create(user=user, company_name=company_name, ngo=ngo, registration_no=registration_no, vat_no=vat_no)
            # min = a if a < b else b
            client.sponsor = True if sponsor == "True" else False
            client.hosting_provider = True if hosting_provider == "True" else False
            client.project_provider = True if project_provider == "True" else False
            client.save()
            print("client", client)
            return attrs

    
################################
# Contact Serializer 
################################

class ContactSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contact
        fields = "__all__"


################################
# ProfileImage Serializer 
################################

class ProfileImageSerializer(serializers.Serializer):
    image=serializers.ImageField(max_length=None, use_url=True)
    class Meta:
        fields = "__all__"
        

################################
# AddToGroup Serializer 
################################

class AddToGroupSerializer(serializers.Serializer):
    user=serializers.CharField(max_length=50)
    group=serializers.CharField(max_length=50)
    
    class Meta:
        fields = "__all__"        


################################
#  Group Serializer 
################################

class GroupSerializer(serializers.ModelSerializer):
    
    class Meta:
        model=LearnerGroup
        fields = "__all__"


################################
#  Bulk Upload Serializer 
################################

class BulkUploadSerializer(serializers.Serializer):
    file = serializers.FileField(use_url=False)


################################
#  Assign Project Serializer 
################################

class AssignProjectSerializer(serializers.Serializer):
    learner = serializers.CharField(max_length=100)
    project = serializers.CharField(max_length=100)
    

################################
#  Assign Host Serializer 
################################

class AssignHostSerializer(serializers.Serializer):
    learner = serializers.CharField(max_length=100)
    host = serializers.CharField(max_length=100)

    def validate(self, attrs):
        learner = Learner.objects.get(id = attrs.get('learner'))
        host = Host.objects.get(id = attrs.get('host'))
        learner.host = host
        learner.save()
        print("Assigning", learner, host)
        return attrs
    

################################
#  Assign Host Serializer 
################################

class AssignClientToLearnerSerializer(serializers.Serializer):
    learner = serializers.CharField(max_length=100)
    client = serializers.CharField(max_length=100)

    def validate(self, attrs):
        learner = Learner.objects.get(id=attrs.get('learner'))
        client = Client.objects.get(id =attrs.get('client'))
        learner.client = client
        learner.save()
        # print("Assigning", learner, client)
        return attrs


################################
#  Assign Host To Client Serializer 
################################

class AssignClientToHostSerializer(serializers.Serializer):
    host = serializers.CharField(max_length=100)
    client = serializers.CharField(max_length=100)




################################################################
    # to be shifted to attendence app

class GeocodingSerializer(serializers.Serializer):
    lat = serializers.CharField(max_length=100)
    lng = serializers.CharField(max_length=100)


class DistanceMatrixSerializer(serializers.Serializer):
    lat1 = serializers.CharField(max_length=100)
    lng1 = serializers.CharField(max_length=100)
    lat2 = serializers.CharField(max_length=100)
    lng2 = serializers.CharField(max_length=100)


class CheckAvailabilitySerializer(serializers.Serializer):
    lat = serializers.CharField(max_length=100)
    lng = serializers.CharField(max_length=100)

# class AttendanceSerializer(serializers.Serializer):
