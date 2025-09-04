from rest_framework import serializers
################################################################
    # to be shifted to attendence app

class GeocodingSerializer(serializers.Serializer):
    lat = serializers.CharField(max_length=100)
    lng = serializers.CharField(max_length=100)


################################
# Attendance Track Serializer 
################################
    
class DistanceMatrixSerializer(serializers.Serializer):
    lat1 = serializers.CharField(max_length=100)
    lng1 = serializers.CharField(max_length=100)
    lat2 = serializers.CharField(max_length=100)
    lng2 = serializers.CharField(max_length=100)


################################
# Attendance Track Serializer 
################################
    
class CheckAvailabilitySerializer(serializers.Serializer):
    lat = serializers.CharField(max_length=100)
    lng = serializers.CharField(max_length=100)


################################
# Attendance Track Serializer 
################################
    
class AttendanceSerializer(serializers.Serializer):
    learner = serializers.CharField(max_length=100)
    date = serializers.CharField(max_length=100)
    entry_time = serializers.CharField(max_length=100)
    exit_time = serializers.CharField(max_length=100)
    total_time = serializers.CharField(max_length=100)


################################
# Attendance Track Serializer 
################################
    
class MarkAttendanceSerializer(serializers.ModelSerializer):
    # print("context serializer", serializers.context)
    
    pass


################################
# Attendance Track Serializer 
################################

class AttendanceTrackSerializer(serializers.Serializer):
    learner = serializers.CharField(max_length=100)
    month = serializers.CharField(max_length=100)
    total_working_days = serializers.CharField(max_length=100)
    total_attendance = serializers.CharField(max_length=100)