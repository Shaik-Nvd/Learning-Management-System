from django.contrib import admin
from attendance.models import Locations, Distances, Attendance, AttendanceTrack
# Register your models here.
admin.site.register(Locations) 
admin.site.register(Distances)
admin.site.register(Attendance)
admin.site.register(AttendanceTrack)