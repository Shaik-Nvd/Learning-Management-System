import React, { useState } from 'react';
import { Typography, List, ListItem, ListItemText, Button, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { Check, Close } from '@mui/icons-material';
const useStyles = makeStyles((theme) => ({
    listItem: {
      '&:hover': {
        backgroundColor: '#e0e0e0',
      },
    },
    dialogContent: {
      display: 'flex',
      flexDirection: 'column',
    },
    dialogActions: {
      justifyContent: 'flex-end',
    },
  }));
  const ApplicationManagement = () => {
    const classes = useStyles();
    const [applications, setApplications] = useState([
    //   { id: 1, applicantName: 'John Doe', qualifications: 'Bachelor's Degree', status: 'Pending' },
    //   { id: 2, applicantName: 'Jane Smith', qualifications: 'Master's Degree', status: 'Pending' },
      // Add more applications as needed
    ]);
    const [selectedApplication, setSelectedApplication] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);
  
    const handleApplicationClick = (application) => {
      setSelectedApplication(application);
      setOpenDialog(true);
    };
  
    const handleDialogClose = () => {
      setOpenDialog(false);
    };
  
    const handleApplicationStatusUpdate = (status) => {
      // Update the status of the selected application
      const updatedApplications = applications.map((application) => {
        if (application.id === selectedApplication.id) {
          return { ...application, status };
        }
        return application;
      });
      setApplications(updatedApplications);
      setOpenDialog(false);
      // TODO: Notify the applicant about their application status
    };
  
    return (
      <div>
        <Typography variant="h6" component="h2">
          Manage Learner Applications
        </Typography>
        <List>
          {applications.map((application) => (
            <ListItem
              key={application.id}
              button
              className={classes.listItem}
              onClick={() => handleApplicationClick(application)}
            >
              <ListItemText primary={application.applicantName} secondary={application.qualifications} />
              {application.status === 'Pending' && <Typography color="textSecondary">Pending</Typography>}
              {application.status === 'Accepted' && <Check color="primary" />}
              {application.status === 'Rejected' && <Close color="error" />}
            </ListItem>
          ))}
        </List>
        <Dialog open={openDialog} onClose={handleDialogClose}>
          <DialogTitle>Application Details</DialogTitle>
          <DialogContent className={classes.dialogContent}>
            <Typography variant="subtitle1" gutterBottom>
              Applicant: {selectedApplication?.applicantName}
            </Typography>
            <Typography variant="body1" gutterBottom>
              Qualifications: {selectedApplication?.qualifications}
            </Typography>
          </DialogContent>
          <DialogActions className={classes.dialogActions}>
            <Button onClick={() => handleApplicationStatusUpdate('Accepted')} color="primary">
              Accept
            </Button>
            <Button onClick={() => handleApplicationStatusUpdate('Rejected')} color="error">
              Reject
            </Button>
            <Button onClick={handleDialogClose} color="inherit">
              Cancel
            </Button>
          </DialogActions>
        </Dialog>
      </div>
    );
  };
  
  export default ApplicationManagement;
    