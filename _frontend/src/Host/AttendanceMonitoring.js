import React, { useState } from 'react';
import { Typography, Table, TableContainer, TableHead, TableRow, TableCell, TableBody, Paper } from '@mui/material';
import { makeStyles } from '@mui/styles';
const useStyles = makeStyles((theme) => ({
  tableContainer: {
    marginTop: theme.spacing(2),
  },
}));
const AttendanceMonitoring = () => {
  const classes = useStyles();
  const [attendanceRecords, setAttendanceRecords] = useState([
    { learnerName: 'John Doe', date: '2023-06-15', present: true },
    { learnerName: 'Jane Smith', date: '2023-06-15', present: false },
    // Add more attendance records as needed
  ]);

  return (
    <div>
      <Typography variant="h6" component="h2">
        Learner Attendance Records
      </Typography>
      <TableContainer component={Paper} className={classes.tableContainer}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Learner Name</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Attendance Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {attendanceRecords.map((record, index) => (
              <TableRow key={index}>
                <TableCell>{record.learnerName}</TableCell>
                <TableCell>{record.date}</TableCell>
                <TableCell>{record.present ? 'Present' : 'Absent'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default AttendanceMonitoring;
