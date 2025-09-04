import React, { useState } from 'react';
import { Typography, TextField, Button } from '@mui/material';
import { makeStyles } from '@mui/styles';
const useStyles = makeStyles((theme) => ({
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(2),
      maxWidth: '400px',
      margin: '0 auto',
    },
    submitButton: {
      marginTop: theme.spacing(2),
    },
  }));
  const HostProfile = () => {
    const classes = useStyles();
    const [companyInfo, setCompanyInfo] = useState({
      companyName: '',
      mission: '',
      values: '',
    });
  
    const handleInputChange = (event) => {
      const { name, value } = event.target;
      setCompanyInfo((prevInfo) => ({
        ...prevInfo,
        [name]: value,
      }));
    };
  
    const handleSubmit = (event) => {
      event.preventDefault();
      // Add logic to submit and update the profile information
      console.log(companyInfo);
    };
  
    return (
      <div>
        <Typography variant="h6" component="h2">
          Company Profile
        </Typography>
        <form className={classes.form} onSubmit={handleSubmit}>
          <TextField
            name="companyName"
            label="Company Name"
            value={companyInfo.companyName}
            onChange={handleInputChange}
            required
          />
          <TextField
            name="mission"
            label="Mission"
            value={companyInfo.mission}
            onChange={handleInputChange}
            required
          />
          <TextField
            name="values"
            label="Values"
            value={companyInfo.values}
            onChange={handleInputChange}
            required
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            className={classes.submitButton}
          >
            Save Profile
          </Button>
        </form>
      </div>
    );
  };
  
  export default HostProfile;
    