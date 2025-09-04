import { TextField,Modal, FormControlLabel, Checkbox, Button, Box, Alert, Typography, CircularProgress } from '@mui/material';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useRegisterUserMutation, useVerifyOTPMutation } from '../../services/userAuthApi'
import { storeToken, removeToken, storeSessionKey, getSessionKey,removeSessionKey } from '../../services/LocalStorageService';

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

const Registration = () => {
  const [openOTP, setOpenOTP] = useState(false)
  const [phoneOtp, setPhone] = useState("");
  const [emailOtp, setEmail] = useState("");
  const [server_error, setServerError] = useState({})
  const navigate = useNavigate();
  const [registerUser, { isLoading }] = useRegisterUserMutation()
  const [verifyOTP, {isLoading1}] = useVerifyOTPMutation()
  const {session_key} = getSessionKey()


  const handleOpen = () => setOpenOTP(true);
  const handleClose = () => setOpenOTP(false);

  // Verify Otp function 
  const verifyOtp = async (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    
    console.log("session_key23", session_key)
    const actualData = {
      phone_otp: data.get('phone_otp'),
      email_otp: data.get('email_otp'),
      session_key: session_key,
    }
    console.log("data", actualData)
    const res = await verifyOTP(actualData)
    if (res.error) {
      // console.log(typeof (res.error.data.errors))
      console.log("error",res.error)
      // setServerError(res.error.data.errors)
    }
    if (res.data) {
      console.log(typeof (res.data))
      console.log("data", res.data)
      console.log("token", res.data.token)
      storeToken(res.data.token)
      removeSessionKey()
      
      navigate('/learner/profileDetails')
    }
  }
 
  // handle registration function 
  const handleSubmit = async (e) => {
    e.preventDefault();
   const data = new FormData(e.currentTarget);
   const actualData = {
     name: data.get('name'),
     email: data.get('email'),
     phone: data.get('phone'),
     // phone: phone_number,
     password: data.get('password'),
     password2: data.get('password2'),
     tc: data.get('tc'),
   }
   console.log(actualData)
   const res = await registerUser(actualData)
   if (res.error) {
     // console.log(typeof (res.error.data.errors))
     console.log(res.error)
     console.log(res.error.data.errors)
     setServerError(res.error.data.errors)
   }
   if (res) {
     console.log(typeof (res.data))
     console.log("data", res.data)
     console.log("key", res.data.session_key)
     storeSessionKey(res.data.session_key)
    //  console.log("token", res.data.token)
    //  storeToken(res.data.token)
     handleOpen();
     // navigate('/dashboard')
    }
    // data-bs-toggle="modal" data-bs-target="#otpModal" 

  }
  return <>
    {/* {server_error.non_field_errors ? console.log(server_error.non_field_errors[0]) : ""}
    {server_error.name ? console.log(server_error.name[0]) : ""}
    {server_error.email ? console.log(server_error.email[0]) : ""}
    {server_error.password ? console.log(server_error.password[0]) : ""}
    {server_error.password2 ? console.log(server_error.password2[0]) : ""}
    {server_error.tc ? console.log(server_error.tc[0]) : ""} */}
    <Box component='form' noValidate sx={{ mt: 1 }} id='registration-form' onSubmit={handleSubmit}>
      <TextField margin='normal' required fullWidth id='name' name='name' label='Name' />
      {server_error.name ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.name[0]}</Typography> : ""}
      <TextField margin='normal' required fullWidth id='email' name='email' label='Email Address' />
      {server_error.email ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.email[0]}</Typography> : ""}

      <TextField margin='normal' required fullWidth id='phone' name='phone' label='Phone(+966)' />
      {/* <PhoneInput country={"sa"} required inputStyle={{border: "round", borderColor: "brown", height: "3.5rem", width: "20rem", marginLeft: "0",}} onChange={(phone) => setPhone(phone)}/> */}
      {server_error.phone ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.phone[0]}</Typography> : ""}
      <TextField margin='normal' required fullWidth id='password' name='password' label='Password' type='password' />
      {server_error.password ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.password[0]}</Typography> : ""}
      <TextField margin='normal' required fullWidth id='password2' name='password2' label='Confirm Password' type='password' />
      {server_error.password2 ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.password2[0]}</Typography> : ""}
      <FormControlLabel control={<Checkbox value={true} color="primary" name="tc" id="tc" />} label="I agree to term and condition." />
      {server_error.tc ? <span style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.tc[0]}</span> : ""}
      <Link to="/T&C">T&C</Link>
      {/* <Box textAlign='center'>
        <Button type='submit' variant='contained'sx={{ mt: 3, mb: 2, px: 5 }}>Join</Button>
      </Box> */}
      <Box textAlign='center'>
        {isLoading ? <CircularProgress /> : <Button type='submit' variant='contained' sx={{ mt: 3, mb: 2, px: 5 }}>Join</Button>}
      </Box>
      {server_error.non_field_errors ? <Alert severity='error'>{server_error.non_field_errors[0]}</Alert> : ''}
    </Box>

    {/* OTP modal */}
    <Modal
    component="form"
        open={openOTP}
        onClose={handleClose}
        id='otp-form' 
        onSubmit={verifyOtp}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        // style={{backgrou}}
      >
        <Box
         
         noValidate
         sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Verify OTPs
          </Typography>
          {/* <label htmlFor="phone_otp" className="col-form-label">OTP on Phone:</label>
          <input type="text" className="form-control" id="phone_otp" name="phone_otp" /> */}
          <TextField margin='normal' required fullWidth id='phone_otp' name='phone_otp' label='Phone OTP'  onChange={(phone_otp) => {setPhone(phone_otp)}} />
          {server_error.phone_otp ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.phone_otp[0]}</Typography> : ""}
          {/* <label htmlFor="email_otp" className="col-form-label">OTP on Email:</label>
          <input type="text" className="form-control" id="email_otp" name="email_otp"/>  */}
          <TextField margin='normal' required fullWidth id='email_otp' name='email_otp' label='Email OTP' onChange={(email_otp) => {setEmail(email_otp)}}/>
          {server_error.email_otp ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.email_otp[0]}</Typography> : ""}
          <Box textAlign='center'>
            <Button onClick={handleClose} variant='contained' color='primary' sx={{ mt: 3, mb: 2, px: 5,  }}>Cancel</Button>
            <Button type='submit' variant='contained'color='secondary' sx={{ mt: 3, mb: 2, px: 5, mx: 4 }}>Verify OTP</Button>
          </Box>
          {server_error.non_field_errors ? <Alert severity='error'>{server_error.non_field_errors[0]}</Alert> : ''}
        </Box>
      </Modal>
  </>;
};

export default Registration;
