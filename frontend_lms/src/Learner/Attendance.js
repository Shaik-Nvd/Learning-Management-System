/* eslint-disable */
import React, { useEffect, useState } from 'react';
import axios from 'axios'
import { Typography, Container, Button, TextField, Box, Modal, Alert, Chip, Stack } from '@mui/material';
import { getToken } from '../services/LocalStorageService'
import { useCheckAvailabilityMutation, useMarkAttendanceMutation } from '../services/attendanceApi'
import AttendanceTable from './AttendanceTable'
import { CalendarView } from '../sections/calendar/view'
// import { CalendarView } from 'src/sections/calendar/view';

// import { DatePicker } from '@mui/lab';
// import { DatePicker } from '@mui/x-date-pickers';
// Sample list of students (replace with your actual student data)
// const students = [
//   { id: 1, name: 'John Doe', attendance: {} },
//   { id: 2, name: 'Jane Smith', attendance: {} },
//   // Add more students here
// ];

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function CalendarAttendance() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  // const [studentList, setStudentList] = useState(students);
  const [latitude, setLatitude] = useState()
    const [longitude, setLongitude] = useState()
    const [checkAvailability] = useCheckAvailabilityMutation()
    const [markAttendance, {isLoading}] = useMarkAttendanceMutation()
    const [output, setOutput] = useState(false)
    const [attendance_button, setAttendanceButton] = useState(false)
    const [label, setLabel] = useState("Unavailable")
    const [color, setColor] = useState("error")
    
    const [message, setMessage] = useState("")
    const { accessToken } = getToken()
    const geo = navigator.geolocation
    

    // Get user Current Location
    useEffect(() =>{
    geo.getCurrentPosition(userCoords)
  },)
    function userCoords (position) {
        const userLatitude = position.coords.latitude 
        const userLongitude = position.coords.longitude 
        // console.log("userLatitude", userLatitude)
        // console.log("userLongitude", userLongitude)
        setLatitude(userLatitude)
        setLongitude(userLongitude)
    }
 

  const handleDateChange = (date) => {
    setSelectedDate(date);
  };
  const checkHostAvailability = async () => {
    const data = {
      "lat": latitude,
      "lng": longitude
    }
    const res = await checkAvailability({data, accessToken})
    console.log("output", res)
    if (res.error) {
      setOutput(true)
      setAttendanceButton(false)
      setMessage("Failed to fetch location...")
      setColor("error")
    }
    if (res.data.msg) {
      setOutput(true)
      setAttendanceButton(true)
      setMessage(res.data.msg)
      setColor("success")
      setLabel("Available")
     }
     if (res.data.err) {
      setOutput(true)
      setAttendanceButton(false)
      setMessage(res.data.err)
      setColor("error")
     }
   
  }

  // const handleToggleAttendance = (studentId) => {
  //   setStudentList((prevList) =>
  //     prevList.map((student) => {
  //       const attendance = {
  //         ...student.attendance,
  //         [selectedDate.toISOString()]: !student.attendance[selectedDate.toISOString()],
  //       };
  //       return student.id === studentId ? { ...student, attendance } : student;
  //     })
  //   );
  // };

  // const getAttendanceStatus = (studentId) => {
  //   return studentList.find((student) => student.id === studentId)?.attendance[selectedDate.toISOString()]
  //     ? 'Present'
  //     : 'Absent';
  // };


  const handleSubmitAttendance = () => {
    // Implement logic to submit attendance data to the backend
    console.log("handleSubmitAttendance");
    handleOpen();
  };
  const submitAttendance =async (e) => {
    e.preventDefault();
    console.log(" SubmitAttendance");
    const res = await markAttendance(accessToken)
    console.log(" MarkAttendance", res);
    if (res.error) {
      console.log(" MarkAttendance.error", res.error);

      // setOutput(true)
      // setMessage("Failed to save location...")
      // setColor("error")
    }
    if (res.data) {
      console.log(" MarkAttendance.data", res.data);
      window.location.reload();
      // setMessage(res.data.msg)
      // setColor("success")
     }
     
  };

  const [openAttendance, setOpenAttendance] = useState(false)
  const handleOpen = () => setOpenAttendance(true);
  const handleClose = () => setOpenAttendance(false);

  return (
    <Container>
      <Typography variant="h4" align="center" gutterBottom>
        Student Attendance Calendar
      </Typography>
      <CalendarView /> 
      <AttendanceTable />
      {/* <DatePicker
        label="Select Date"
        value={selectedDate}
        onChange={handleDateChange}
        renderInput={(params) => <TextField {...params} />}
      /> */}
      <div>
        {/* {studentList.map((student) => (
          <div key={student.id}>
            <Typography variant="h6" gutterBottom>
              {student.name}
            </Typography>
            <Button
              variant={getAttendanceStatus(student.id) === 'Present' ? 'contained' : 'outlined'}
              color="primary"
              onClick={() => handleToggleAttendance(student.id)}
            >
              {getAttendanceStatus(student.id)}
            </Button>
          </div>
        ))} */}
      </div>
      <Button variant="contained" color="primary" onClick={handleSubmitAttendance}>
        Mark My Attendance
      </Button>
      <Modal
        component="form"
        open={openAttendance}
        onClose={handleClose}
        id='otp-form' 
        onSubmit={submitAttendance}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        // style={{backgrou}}
      >
        <Box
         
         noValidate
         sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
          My Current Location: {latitude}, {longitude}
          </Typography>
          <Stack spacing={8}  direction="row" >
          <Button onClick={checkHostAvailability} variant='contained' color='primary'>Check availability</Button>
          <Chip label={label} color={color}/>
          </Stack>
          {output ? <Alert severity={color}>{message}</Alert> : ""}
          {/* <label htmlFor="phoneOtp" className="col-form-label">OTP on Phone:</label>
          <input type="text" className="form-control" id="phoneOtp" name="phoneOtp" /> */}
          {/* <TextField margin='normal' required fullWidth id='phoneOtp' name='phoneOtp' label='Phone OTP'   /> */}
          {/* {otpError.phoneOtp ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{serverError.phoneOtp[0]}</Typography> : ""} */}
          {/* <label htmlFor="emailOtp" className="col-form-label">OTP on Email:</label>
          <input type="text" className="form-control" id="emailOtp" name="emailOtp"/>  */}
          {/* <TextField margin='normal' required fullWidth id='emailOtp' name='emailOtp' label='Email OTP' /> */}
          {/* {otpError.emailOtp ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{serverError.emailOtp[0]}</Typography> : ""} */}
          <Box textAlign='center'>
            <Button onClick={handleClose} variant='contained' color='primary' sx={{ mt: 3, mb: 2, px: 2,  }}>Cancel</Button>
            {attendance_button ? <Button type='submit' variant='contained'color='secondary' sx={{ mt: 3, mb: 2, px: 5, mx: 2 }}>Mark Attendance </Button>: ""}
          </Box>
          {/* {otpError.non_field_errors ? <Alert severity='error'>{serverError.non_field_errors[0]}</Alert> : ''} */}
        </Box>
      </Modal>
    </Container>
  );
} 
