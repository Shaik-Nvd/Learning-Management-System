from django.core.mail import send_mail, EmailMessage
from django.contrib.sessions.backends.db import SessionStore
from django.conf import settings
import random 
import requests 
import os 
import pyotp  
from datetime import datetime, timedelta
import boto3 as boto 
from django.conf import settings
from twilio.rest import Client

#----------------------------------------------------------------
# AWS credentials
#----------------------------------------------------------------
#

################################################################
# Code for Sending OTP on Phone
################################################################

def send_otp_to_phone(request, phone):
     
    account_sid = os.environ.get("account_sid")
    auth_token = os.environ.get("auth_token")
    from_phone = os.environ.get("from_phone")
    client = Client(account_sid, auth_token)
    totp = pyotp.TOTP(pyotp.random_base32(), interval=900)
    otp = totp.now()
    request.session["phone_otp_secret_key"] = totp.secret 
    print("session:", request.session)
    print("totp:", totp.secret)
    # print("otp:", otp)
    valid_date = datetime.now()+timedelta(seconds=900)
    request.session["valid_time"] = str(valid_date)
    
    # Send a test message
    message = client.messages.create(
        body="Your One time verification Code for LMS is:"+otp,
        from_=from_phone,
        to=phone
    )
    return otp

 
################################################################
# Email for new user join
################################################################
 
def inform_admin(request, user):
    subject = "Verify New User"
    link = "http://localhost:3000/adminpage/userRequests/"
    message = f"\n New User has joined \n Please Check the information and verify the user.\n {user} \n\n\n Click on the link to see the user details: {link}"
    admin_email = os.environ.get('ADMIN_EMAIL')
    email = EmailMessage(
            subject=subject,
            body=message,
            from_email=os.environ.get("EMAIL_FROM"),
            to=[admin_email]
        )
    email.send()
    # return otp
# teamnatiive.in@gmail.com


################################################################
# Email for new user join
################################################################

def notify_user(request, to_user, application_status, message):
    subject = f"Update about {application_status} of your account on LMS" #application_status = approval/rejection
    email = EmailMessage(
            subject=subject,
            body=message,
            from_email=os.environ.get("EMAIL_FROM"),
            to=[to_user]
        )
    email.send()
    pass

################################################################
# Code for Sending OTP on Phone
################################################################

def send_otp_to_email(request, email):
     

    # send the msg to the client
    totp = pyotp.TOTP(pyotp.random_base32(), interval=900)
    otp = totp.now()
    request.session["email_otp_secret_key"] = totp.secret 
    valid_date = datetime.now()+timedelta(seconds=900)
    request.session["valid_time"] = str(valid_date)
    subject="OTP for verification"
    # from_email = "1hk18cs009@hkbk.edu.in"
    message = f"Your One time Verification code is: {otp}"
    email = EmailMessage(
            subject=subject,
            body=message,
            from_email=os.environ.get("EMAIL_FROM"),
            to=[email]
        )
    email.send()

    
    print(otp)
    # send mail 
    # send_mail(subject, message, from, to )
    # send_mail(subject, message, from_email, [email] )
    return otp

 












class Util:
    @staticmethod
    def send_email(data):
        email = EmailMessage(
            subject=data["subject"],
            body=data["body"],
            from_email=os.environ.get("EMAIL_FROM"),
            to=[data["to_email"]]
        )
        email.send()

 
################################################################
# Email for ContactForm
################################################################

def  new_contact(name, email, phone, message):
    subject = f"A new query is received from {name} "
    body=f"{name} with email {email} and phone number {phone} has submitted a query: \n \n \n {message}"
    email = EmailMessage(
    subject=subject,
    body=body,
    from_email=os.environ.get("EMAIL_FROM"),
    to=[os.environ.get("ADMIN_EMAIL")],
    #to=[to_user]
    )
    email.send()
    pass


################################################################
# Email for Imported Users
################################################################

def inform_imported_user(email, name, phone):
    subject = f"Hi {name}, You're in! Access your Y-Plan account."
    body=f"Congrations {name} \n Email: {email} \n Phone No.: {phone} \n Your account has been created successfully: \n \n \n"
    email = EmailMessage(
    subject=subject,
    body=body,
    from_email=os.environ.get("EMAIL_FROM"),
    to=[os.environ.get("ADMIN_EMAIL")],
    #to=[to_user]
    )
    email.send()
    pass