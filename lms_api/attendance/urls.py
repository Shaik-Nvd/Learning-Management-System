from django.urls import path
from attendance.views import (
    # to be shifted to attendence ..
    GeocodingView,
    DistancesView,
    CheckAvailabilityView,
    MarkAttendanceView,
    TrackAttendanceView,
    HostsLearnersAttendance,
)



urlpatterns = [
    # to be shifted to attendence app
    path("geocoding/", GeocodingView.as_view(), name="geocoding"),
    path("distance/", DistancesView.as_view(), name="distance"),
    path("checkAvailability/", CheckAvailabilityView.as_view(), name="checkAvailability"),
    path("markAttendance/", MarkAttendanceView.as_view(), name="markAttendance"),
    path("trackAttendance/", TrackAttendanceView.as_view(), name="trackAttendance"),
    path("hostLearnerAttendance/<int:id>", HostsLearnersAttendance.as_view(), name="hostLearnerAttendance"),
]