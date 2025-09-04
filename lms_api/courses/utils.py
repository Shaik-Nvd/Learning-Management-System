from django.core.mail import send_mail, EmailMessage



import os


################################################################
# Email for new user join
################################################################
 
def send_request_to_admin(request,course, user):
    subject = f"New  Enrollment Request for {course}"
    link = "http://localhost:3000/adminpage/requests/"
    message = f"\n User {user} has requested for enrollment of Course {course} \n Please Check the information and approve the enrollment. \n\n\n Click on the link to see the request details: {link}"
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