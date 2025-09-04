import React, { useState } from 'react';
import {
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Switch,
  Button,
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { CheckCircle, Cancel } from '@mui/icons-material';
const useStyles = makeStyles((theme) => ({
    listItem: {
      marginBottom: theme.spacing(1),
    },
  }));
  const AttendanceMarking = () => {
    const classes = useStyles();
    const [attendance, setAttendance] = useState([]);
  
    const handleAttendanceChange = (index) => (event) => {
      const newAttendance = [...attendance];
      newAttendance[index] = event.target.checked;
      setAttendance(newAttendance);
    };
  
    const handleMarkAllPresent = () => {
      const newAttendance = attendance.map(() => true);
      setAttendance(newAttendance);
    };
  
    const handleMarkAllAbsent = () => {
      const newAttendance = attendance.map(() => false);
      setAttendance(newAttendance);
    };
  
    return (
      <div>
        <Typography variant="h6" component="h2">
          Attendance Marking
        </Typography>
        <Button onClick={handleMarkAllPresent}>Mark All Present</Button>
        <Button onClick={handleMarkAllAbsent}>Mark All Absent</Button>
        <List>
          {attendance.map((attended, index) => (
            <ListItem key={index} className={classes.listItem}>
              <ListItemText primary={`Participant ${index + 1}`} />
              <ListItemSecondaryAction>
                <Switch
                  checked={attended || false}
                  onChange={handleAttendanceChange(index)}
                  color="primary"
                />
              </ListItemSecondaryAction>
            </ListItem>
          ))}
        </List>
      </div>
    );
  };
  
  export default AttendanceMarking;
    