from django.db import models
from django.contrib.auth.models import BaseUserManager, AbstractBaseUser, Group, PermissionsMixin
from django.core.validators import MinValueValidator, MaxValueValidator
from django.core.exceptions import ValidationError
from . import dropdowns
import uuid
# Create your models here.


################################
# Function to validate the User Uploads
################################

def validate_file_extension(value):
    pass
    # allowed_extensions = ['jpg', 'jpej','pdf', 'doc', 'docx'] ### ???
    # ext = str(value.name).split('.')[-1].lower()
    # print("ext", ext)
    # if ext not in allowed_extensions:
    #     raise ValidationError("Only PDF and Word document files are allowed.")

################################
# Custom User Manager
################################


class UserManager(BaseUserManager):
    def create_user(self, email, name, phone, tc, password=None, password2=None):
        """
        Creates and saves a User with the given email, name, phone, t&c and password.
        """
        if not email:
            raise ValueError("Users must have an email address")

        user = self.model(
            email=self.normalize_email(email),
            name=name,
            phone=phone,
            tc=tc,
        )

        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, name, phone, tc, password=None):
        """
        Creates and saves a superuser with the given email, name, phone, tc and password.
        """
        user = self.create_user(
            email,
            password=password,
            name=name,
            phone=phone,
            tc=tc,
        )
        user.is_admin = True
        user.account_activated = True
        user.phone_verified = True
        user.email_verified = True
        user.save(using=self._db)
        return user


################################
# Custom User Model
################################


class User(AbstractBaseUser, PermissionsMixin):
    id = models.UUIDField(primary_key=True, default=uuid.uuid1, editable=False, unique=True)
    email = models.EmailField(
        verbose_name="Email",
        max_length=255,
        unique=True,
    )
    name = models.CharField(max_length=255)
    phone = models.CharField(max_length=12, unique=True)
    tc = models.BooleanField(default=False)
    image = models.ImageField(upload_to="account", null=True)
    is_active = models.BooleanField(default=True)
    is_admin = models.BooleanField(default=False)
    account_activated = models.BooleanField(
        default=False, help_text="Account Verified or not"
    )
    phone_verified = models.BooleanField(
        default=False, help_text="Phone Verified or not"
    )
    email_verified = models.BooleanField(
        default=False, help_text="Email Verified or not"
    )
    is_learner = models.BooleanField(default=False)
    is_host = models.BooleanField(default=False)
    is_subhost = models.BooleanField(default=False)
    is_client = models.BooleanField(default=False)
    academy_manager = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now_add=True)
    groups = models.ManyToManyField(Group,  blank=True)
    objects = UserManager()

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["name", "phone", "tc"]

    def __str__(self):
        return str(self.email)

    def has_perm(self, perm, obj=None):
        "Does the user have a specific permission?"
        # Simplest possible answer: Yes, always
        return self.is_admin

    def has_module_perms(self, app_label):
        "Does the user have permissions to view the app `app_label`?"
        # Simplest possible answer: Yes, always
        return True

    @property
    def is_staff(self):
        "Is the user a member of staff?"
        # Simplest possible answer: All admins are staff
        return self.is_admin

    # def upload_to(instance, filename):
    #     return 'images/{filename}'.format(filename=filename)

#    class (models.Model):
#          creator = models.ForeignKey(User, on_delete=models.CASCADE, related_name="listings")
#         title = models.CharField(max_length=80, blank=False, null=False)
#     description = models.TextField()
#     image_url = models.ImageField(upload_to=upload_to, blank=True, null=True)


################################
# Profile Details Model
################################

class ProfileDetails(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    approved = models.BooleanField(default=False)
    title = models.CharField(max_length=10,choices=dropdowns.title, help_text="What is your title?", null=True, blank=True)
    id_number = models.CharField(max_length=12)
    date_of_birth = models.DateField(auto_now=True, blank=True)
    ethnicity = models.CharField(max_length=20)
    foreign_national = models.BooleanField(default=False)
    citizenship = models.CharField(max_length=50, choices=dropdowns.COUNTRY_CHOICES, null=True, blank=True)  ### ???
    disability = models.CharField(max_length=30, choices=dropdowns.disablities, null=True, blank=True)  ### ???
    gender = models.CharField(max_length=5)

    def __str__(self):
        return str(self.user)


################################
# Profile Details Model
################################

class ProfessionalDetails(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    approved = models.BooleanField(default=False)
    tax_number = models.CharField(max_length=50)
    employment_status = models.CharField(max_length=200, choices=dropdowns.employment, null=True, blank=True)
    home_language = models.CharField(max_length=20)
    street_address = models.CharField(max_length=110)
    residential_area = models.CharField(max_length=110)
    city = models.CharField(max_length=20)
    province = models.CharField(max_length=20)
    postal_code = models.CharField(max_length=10)
    postal_address = models.CharField(max_length=100)
    emergency_number = models.CharField(max_length=12)
    whatsapp_number = models.CharField(max_length=12)
    last_school = models.CharField(max_length=120)
    last_school_year = models.IntegerField(validators=[
            MinValueValidator(1900),
            MaxValueValidator(2100),
        ], null=True
    )  ### ???
    school_highest_grade = models.CharField(max_length=5)  ### ???

    def __str__(self):
        return str(self.user)
    

################################
# Upload Data Model
################################
 
class UploadData(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    approved = models.BooleanField(default=False)
    id_upload = models.FileField(upload_to='documents/', validators=[validate_file_extension], null=True, blank=True)  ### ???
    cv_upload = models.FileField(upload_to='documents/', validators=[validate_file_extension], null=True, blank=True)  ### ???
    bank_confirmation_upload = models.FileField(upload_to='documents/', validators=[validate_file_extension], null=True, blank=True)  ### ???
    highest_education_certificate = models.FileField(upload_to='documents/', validators=[validate_file_extension], null=True, blank=True)  ### ???
    sars_document_upload = models.FileField(upload_to='documents/', validators=[validate_file_extension], null=True, blank=True)  ### ???
    disability_document = models.FileField(upload_to='documents/', validators=[validate_file_extension], null=True, blank=True)  ### ???
    special_power_attorney = models.FileField(upload_to='documents/', validators=[validate_file_extension], null=True, blank=True)  ### ???

    def __str__(self):
        return str(self.user)
    
    def upload_issue(self):
        if self.id_upload:
            return self.id_upload.url
            # or self.cv_upload or self.bank_confirmation_upload or self.highest_education_certificate or self.sars_document_upload or self.disability_document or self.special_power_attorney:


################################
# Academy Model
################################

class Academy(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, null=True, blank=True)
    name = models.CharField(max_length=199, null=True, blank=True)
    registration_no = models.CharField(max_length=20, null=True, blank=True)
    vat_no = models.CharField(max_length=110, null=True, blank=True)
    bee_level = models.IntegerField(null=True, blank=True)
    description = models.TextField(blank=True, null=True)
    location = models.CharField(max_length=2000, blank=True, null=True)
    website = models.CharField(max_length=30, blank=True, null=True)
    founded_year = models.DateField(blank=True, null=True)
    employees = models.IntegerField(blank=True, null=True, default = 0)
    learners_active = models.IntegerField(blank=True, null=True, default = 0)
    learners_not_placed = models.IntegerField(blank=True, null=True, default = 0)
    
    def __str__(self):
        return str(self.name) 


################################
# Client Model
################################

class Client(models.Model):
    client_type = models.CharField(choices= dropdowns.client_type, max_length=15, null= True, blank=True)
    date_of_birth = models.DateTimeField(auto_now_add=True, blank=True, null=True)
    user = models.OneToOneField(User, on_delete=models.CASCADE, null=True, blank=True)
    # host = models.ForeignKey(Host, on_delete=models.CASCADE, null=True, blank=True)
    ngo = models.CharField(max_length=199, null=True, blank=True)
    company_name = models.CharField(max_length=110, null=True, blank=True)
    registration_no = models.CharField(max_length=110, null=True, blank=True)
    vat_no = models.CharField(max_length=110, null=True, blank=True)
    bee_level = models.IntegerField(null=True, blank=True)
    address = models.CharField(max_length=200, null=True, blank=True)
    qualification = models.CharField(max_length=2000, blank=True, null=True)
    bio = models.TextField(blank=True, null=True)    
    learners = models.IntegerField(blank=True, null=True)
    no_of_host = models.IntegerField(blank=True, null=True)
    sponsor = models.BooleanField(default=False, null=True, blank=True)
    hosting_provider = models.BooleanField(default=False, null=True, blank=True)
    project_provider = models.BooleanField(default=False, null=True, blank=True)

    # def save(self, *args, **kwargs):
    #     self.user.is_host = True
    #     # self.save()
    #     super().save(*args, **kwargs)   
    
    def __str__(self):
        return str(self.user)


################################
# Host Model
################################

class Host(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, null=True, blank=True)
    date_of_birth = models.DateTimeField(auto_now_add=True, blank=True, null=True)
    academy = models.ForeignKey(Academy, on_delete=models.CASCADE, related_name="academy_host", null=True, blank=True)
    client = models.ForeignKey(Client, on_delete=models.SET_NULL, related_name="clients_host", null=True, blank=True)
    company_name = models.CharField(max_length=110, blank=True, null=True)
    department = models.CharField(max_length=2000, blank=True, null=True)
    qualification = models.CharField(max_length=2000, blank=True, null=True)
    bio = models.TextField(blank=True, null=True)    
    research_interests = models.TextField(blank=True, null=True)
    address = models.CharField(max_length=110, blank=True, null=True)
    region = models.CharField(max_length=110, blank=True, null=True)
    report_status = models.CharField(choices= dropdowns.reporting_status, max_length=10, null=True, blank=True)
    

    # def save(self, *args, **kwargs):
    #     self.user.is_host = True

    #     # self.save()
    #     super().save(*args, **kwargs)   
    
    def __str__(self):
        return str(self.user)



################################
# SubHost Model
################################

class SubHost(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, null=True, blank=True)
    date_of_birth = models.DateTimeField(auto_now_add=True, blank=True, null=True)
    company_name = models.CharField(max_length=110, blank=True, null=True)
    host = models.ForeignKey(Host,on_delete=models.CASCADE, related_name="hosts_subhost", null=True, blank=True)
    client = models.ForeignKey(Client, on_delete=models.SET_NULL, null=True, blank=True)
    no_of_learners = models.IntegerField(blank=True, null=True)
    address = models.CharField(max_length=110, blank=True, null=True)
    region = models.CharField(max_length=110, blank=True, null=True)
    qualification = models.CharField(max_length=2000, blank=True, null=True)
    department = models.CharField(max_length=2000, blank=True, null=True)
    
    def __str__(self):
        return str(self.user)


################################
# Learner Model
################################

class Learner(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, null=True, blank=True)
    department = models.CharField(max_length=2000, blank=True, null=True)
    host = models.ForeignKey(Host, on_delete=models.SET_NULL, related_name="hosts_learner", null=True, blank=True)
    subhost = models.ForeignKey(SubHost, on_delete=models.SET_NULL, related_name="subhosts_learner", null=True, blank=True)
    client = models.ForeignKey(Client, on_delete=models.SET_NULL, related_name="clients_learner", null=True, blank=True)
    academy = models.ForeignKey(Academy, on_delete=models.SET_NULL, related_name="academy_learner", null=True, blank=True)


    def save(self, *args, **kwargs):
        self.user.is_learner = True 
        super().save(*args, **kwargs)
    
    def __str__(self):
        return str(self.user)


################################
# Contact Model
################################

class Contact(models.Model):
    name = models.CharField(max_length=20)
    email = models.EmailField(max_length=100)
    phone = models.CharField(max_length=15)
    message = models.TextField()

    def __str__(self):
        return str(self.name)
    

    
################################
# Learner Group
################################

class LearnerGroup(Group):
    description = models.TextField(blank=True)
    assigned_to = models.ForeignKey(Host, on_delete=models.CASCADE, null=True, blank=True) 


################################
# Import File
################################

class ImportFile(models.Model):
    file = models.FileField(upload_to="files")
    



# title, citizenship, disability, employment_status, 
    # user 
    # title 
    # id_number 
    # date_of_birth 
    # ethnicity 
    # foreign_national 
    # citizenship  
    # disability  
    # gender  
    # tax_number 
    # employment_status 
    # home_language 
    # street_address 
    # residential_area 
    # city 
    # province 
    # postal_code 
    # postal_address 
    # emergency_number 
    # whatsapp_number 
    # last_school 
    # last_school_year 
    # school_highest_grade 
    # id_upload  
    # cv_upload  
    # bank_confirmation_upload 
    # highest_education_certificate 
    # sars_document_upload 
    # disability_document  
    # special_power_attorney 

