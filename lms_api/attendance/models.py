from django.db import models
from account.models import Host, Learner
from datetime import datetime, time, timedelta
# Create your models here.


################################
# Location Model 
################################
    
class Locations(models.Model): 
    host = models.ForeignKey(Host, null=True, blank=True, on_delete=models.CASCADE)
    name = models.CharField(max_length=200, blank=True, null=True)
    zipcode = models.CharField(max_length=200, blank=True, null=True)
    city = models.CharField(max_length=200, blank=True, null=True)
    country = models.CharField(max_length=200, blank=True, null=True)
    address = models.CharField(max_length=200, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True, null=True, blank=True)
    edited_at = models.DateTimeField(auto_now=True)

    lat = models.CharField(max_length=200, blank=True, null=True)
    lng = models.CharField(max_length=200, blank=True, null=True)
    place_id = models.CharField(max_length=200, blank=True, null=True)
    
    def __str__(self):
        return f"{self.host} - {self.lat} - {self.lng}"


################################
# Distances Model  
################################

class Distances(models.Model):
    from_location = models.ForeignKey(Locations, related_name="from_location", on_delete=models.CASCADE)
    to_location = models.ForeignKey(Locations, related_name="to_location", on_delete=models.CASCADE)
    mode = models.CharField(max_length=200, blank=True, null=True)
    distance_km = models.DecimalField(max_digits=10, decimal_places=2)
    duration_mins = models.DecimalField(max_digits=10, decimal_places=2)
    duration_traffic_mins = models.DecimalField(max_digits=10, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True, null=True, blank=True)
    edited_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.from_location} - {self.to_location}"


################################
# Attendance Model 
################################
    
class Attendance(models.Model): 
    learner = models.ForeignKey(Learner, on_delete=models.CASCADE)
    date = models.DateField(null=True, blank=True)
    entry_time = models.TimeField(null=True, blank=True)
    exit_time = models.TimeField(null=True, blank=True)
    total_time = models.TimeField(null=True, blank=True)

    def save(self, *args, **kwargs):
        try: 
        # self.total_time = self.entry_time.hour -self.exit_time.hour
            if self.entry_time and self.exit_time:
                entry_datetime = datetime.combine(datetime.today(), self.entry_time)
                exit_datetime = datetime.combine(datetime.today(), self.exit_time)
                # Check if exit time is less than entry time, indicating it's on the next day
                if exit_datetime < entry_datetime:
                    # Subtract one day from exit time
                    exit_datetime += timedelta(days=1)
    
                time_difference = exit_datetime - entry_datetime
                # Extract total hours, minutes, and seconds from timedelta
                total_hours, remainder = divmod(time_difference.total_seconds(), 3600)
                total_minutes, total_seconds = divmod(remainder, 60)
                self.total_time = time(int(total_hours), int(total_minutes), int(total_seconds))
        except Exception as e:
            print(f"Error in attendance: {e}")
        super().save(*args, **kwargs) 

    def __str__(self):
        return f"{self.learner} - {self.entry_time} - {self.exit_time}"
    

################################
# Attendance Track Model 
################################
    
class AttendanceTrack(models.Model):
    learner = models.ForeignKey(Learner, on_delete=models.CASCADE)
    month = models.IntegerField()
    total_working_days = models.IntegerField(default=0)
    total_attendance = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.learner} attended {self.total_attendance} days out of {self.total_working_days}"