from django.shortcuts import render
from django.http import HttpResponse
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from attendance.models import Locations, Distances, Attendance, AttendanceTrack
import base64

# Create your views here.
from account.models import Host, Learner
from rest_framework import status, generics
from rest_framework.response import Response
from attendance.serializers import (
    GeocodingSerializer,
    DistanceMatrixSerializer,
    CheckAvailabilitySerializer,
    AttendanceSerializer,
    MarkAttendanceSerializer,
    AttendanceTrackSerializer,
)
import googlemaps
from django.conf import settings
import datetime
import pandas as pd


################################
# Geocoding View
################################


class GeocodingView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        serializer = GeocodingSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        lat = serializer.data.get("lat")
        lng = serializer.data.get("lng")
        gmaps = googlemaps.Client(key=settings.GOOGLE_API_KEY)
        reverse_geocode_result = gmaps.reverse_geocode((lat, lng))[0]
        address = reverse_geocode_result.get("formatted_address")
        host = Host.objects.get(user=request.user)

        location = Locations.objects.create(host=host, lat=lat, lng=lng)
        location.place_id = reverse_geocode_result.get("place_id")
        location.address = address
        location.save()
        return Response(address, status=status.HTTP_200_OK)


################################
# Distances View
################################


class DistancesView(APIView):
    def post(self, request, format=None):
        serializer = DistanceMatrixSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        lat1 = serializer.data.get("lat1")
        lat2 = serializer.data.get("lat2")
        lng1 = serializer.data.get("lng1")
        lng2 = serializer.data.get("lng2")
        print("data", serializer.data)
        origins = (lat1, lng1)
        destination = (lat2, lng2)
        gmaps = googlemaps.Client(key=settings.GOOGLE_API_KEY)
        # result = gmaps.distance_matrix(origins, destination, mode='walking')
        result = gmaps.distance_matrix(origins, destination, mode="walking")["rows"][0][
            "elements"
        ][0]["distance"]["value"]
        return Response(result, status=status.HTTP_200_OK)


################################
# CheckAvailability View
################################


class CheckAvailabilityView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        serializer = CheckAvailabilitySerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        lat2 = serializer.data.get("lat")
        lng2 = serializer.data.get("lng")
        learner = Learner.objects.get(user=request.user)
        host = learner.host
        try:
            location = Locations.objects.filter(host=host).last()
            # location = Locations.objects.get(host=host).last()
            if location is None:
                return Response({"err": "No location found"}, status=status.HTTP_200_OK)
        except Exception as e:
            print("error getting location", e)
            return Response({"msg": e}, status=status.HTTP_404_NOT_FOUND)
        lat1 = location.lat
        lng1 = location.lng
        gmaps = googlemaps.Client(key=settings.GOOGLE_API_KEY)
        origins = (lat1, lng1)
        destination = (lat2, lng2)
        # result = gmaps.distance_matrix(origins, destination, mode='walking')
        result = gmaps.distance_matrix(origins, destination, mode="walking")["rows"][0][
            "elements"
        ][0]["distance"]["value"]
        if result <= 500:
            return Response({"msg": "In the region"}, status=status.HTTP_200_OK)
        else:
            return Response({"err": "Out of the region"}, status=status.HTTP_200_OK)


################################
# MarkAttendance View
################################

class MarkAttendanceView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, format=None):
        learner = Learner.objects.get(user=request.user)
        attendance = Attendance.objects.filter(learner=learner)
        serializers = AttendanceSerializer(attendance, many=True)
        return Response(serializers.data, status=status.HTTP_200_OK)


    def post(self, request, format=None):
        # serializers = MarkAttendanceSerializer(data=request.data, context=request.user)
        # serializers.is_valid(raise_exception=True)
        # print(request.data)
        learner = Learner.objects.get(user = request.user)
        date = datetime.datetime.now().date().strftime ("%Y-%m-%d")
        month = datetime.datetime.now().date().month
        current_time = datetime.datetime.now().time().strftime ("%H:%M:%S")

        if not AttendanceTrack.objects.get(learner=learner, month=month):
            attendance_track = AttendanceTrack.objects.create(learner=learner, month=month)
        else:
            attendance_track = AttendanceTrack.objects.get(learner=learner, month=month)
            # attendance_track.total_attendance += 1

        attendance, created =  Attendance.objects.get_or_create(learner=learner, date=date)
        if created: 
            attendance.entry_time = current_time 
            attendance.save()
            return Response({"msg": "1st Attendance Created for the day"}, status=status.HTTP_200_OK)
        else:   
            # entry_time = attendance.entry_time


        # if not Attendance.objects.get(learner=learner, date=date): 
        #     attendance = Attendance.objects.create(learner=learner, date=date, entry_time=current_time )
        # else:    
        #     attendance = Attendance.objects.get(learner=learner, date=date)
        # entry_time = attendance.entry_time
            attendance.exit_time = datetime.datetime.now().time().strftime ("%H:%M:%S")
        # print(datetime.datetime.now().time().hour - entry_time.hour)
            # if datetime.datetime.now().time().hour - int(attendance.entry_time[0:2]) >= 8: # time to be set here................................................................
            # if datetime.datetime.now().time().hour - attendance.entry_time.hour >= 8: # time to be set here................................................................
            attendance_track.total_attendance += 1
            attendance.save()
            attendance_track.save()
            
            print("Attendance created", attendance)

            return Response({"msg": "Attendance Created"}, status=status.HTTP_200_OK)
    

################################
# Track Attendance View
################################
    
class TrackAttendanceView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, id =None, format=None):
        if id is None:
            learner = Learner.objects.get(user = request.user)
            month = datetime.datetime.now().date().month
            attendance, created = AttendanceTrack.objects.get_or_create(learner=learner, month=month)
            
            serializers = AttendanceTrackSerializer(attendance)
            return Response(serializers.data, status=status.HTTP_200_OK)
        else:
            pass


################################
# Host's Learners Attendance View
################################

class HostsLearnersAttendance(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, id=None, format=None):
        if id is not None:
            # host = Host.objects.get(user=request.user)
            learner = Learner.objects.get(id=id)
            attendance = Attendance.objects.filter(learner=learner)
            serializers = AttendanceSerializer(attendance, many=True)
            # print(serializers.data)
            df = pd.DataFrame(serializers.data)
            # df.to_csv(f"attendance_csv/{learner.user}.csv", encoding="UTF-8", index=False)
            csv_data = df.to_csv(encoding="UTF-8", index=False)
            csv_base64 = base64.b64encode(csv_data.encode()).decode()
            print(csv_base64)
            return Response({"csv_base64": csv_base64}, status=status.HTTP_200_OK)
            # response = HttpResponse(csv_data, content_type='text/csv')
            # response['Content-Disposition'] = f'attachment; filename="{learner.user}.csv"'
            # return Response({"msg":"Csv created successfully"}, status=status.HTTP_200_OK)