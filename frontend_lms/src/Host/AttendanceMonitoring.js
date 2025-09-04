import React, { useState } from 'react';
import { Typography, Container, Button, TextField } from '@mui/material';
import { DatePicker } from '@mui/lab';

// Sample list of students (replace with your actual student data)
const students = [
  { id: 1, name: 'John Doe', attendance: {} },
  { id: 2, name: 'Jane Smith', attendance: {} },
  // Add more students here
];

export default function AttendanceMonitoring() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [studentList, setStudentList] = useState(students);

  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  const handleToggleAttendance = (studentId) => {
    setStudentList((prevList) =>
      prevList.map((student) => {
        const attendance = {
          ...student.attendance,
          [selectedDate.toISOString()]: !student.attendance[selectedDate.toISOString()],
        };
        return student.id === studentId ? { ...student, attendance } : student;
      })
    );
  };

  const getAttendanceStatus = (studentId) => {
    return studentList.find((student) => student.id === studentId)?.attendance[selectedDate.toISOString()]
      ? 'Present'
      : 'Absent';
  };

  const handleSubmitAttendance = () => {
    // Implement logic to submit attendance data to the backend
    // console.log(studentList);
  };

  return (
    <Container>
      <Typography variant="h4" align="center" gutterBottom>
        Student Attendance Calendar
      </Typography>
      <DatePicker
        label="Select Date"
        value={selectedDate}
        onChange={handleDateChange}
        renderInput={(params) => <TextField {...params} />}
      />
      <div>
        {studentList.map((student) => (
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
        ))}
      </div>
      <Button variant="contained" color="primary" onClick={handleSubmitAttendance}>
        Submit Attendance
      </Button>
    </Container>
  );
}
