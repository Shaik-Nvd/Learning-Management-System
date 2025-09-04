import { TextField, Button, Box, Alert, Typography, CircularProgress, InputLabel, MenuItem, FormControl, Select  } from '@mui/material';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { NavLink, useNavigate } from 'react-router-dom';
import { setUserToken } from '../../features/authSlice';
import { getToken, storeToken } from '../../services/LocalStorageService';
import { useLoginUserMutation, useHostLoginMutation, useAdminLoginMutation } from '../../services/userAuthApi';

const UserLogin = () => {
  const [server_error, setServerError] = useState({})

  const navigate = useNavigate();
  const [loginUser, { isLoading }] = useLoginUserMutation()
  const [hostLogin ] = useHostLoginMutation()
  const [adminLogin ] = useAdminLoginMutation()
  const dispatch = useDispatch()
  const [user_type, setUser] = useState('');

  const handleChange = (event) => {
    setUser(event.target.value);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const actualData = {
      email: data.get('email'),
      password: data.get('password'),
    }
    console.log("data", actualData, user_type);
    let res

    if (user_type === "learner") {
     res = await loginUser(actualData)
    } else if (user_type === "host") {
       res = await hostLogin(actualData)
    } else if (user_type === "admin") {
       res = await adminLogin(actualData)
    }
    if (res.error) {
      // console.log(typeof (res.error.data.errors))
      // console.log(res.error.data.errors)
      setServerError(res.error.data.errors)
    }
    if (res.data) {
      // console.log(typeof (res.data))
      // console.log(res.data)
      // storeToken(res.data.token)
      // let { access_token } = getToken()
      // dispatch(setUserToken({ access_token: access_token }))
      if (user_type === "learner") {
        navigate('/learner/dashboard')
        
       } else if (user_type === "host") {
        navigate('/host/dashboard')
       } else
       {
        navigate('/admin/dashboard')
       }
      storeToken(res.data.token)
      let { access_token } = getToken()
      dispatch(setUserToken({ access_token: access_token }))
    }
  }
  let { access_token } = getToken()
  useEffect(() => {
    dispatch(setUserToken({ access_token: access_token }))
  }, [access_token, dispatch])
 

  return <>
    {/* {server_error.non_field_errors ? console.log(server_error.non_field_errors[0]) : ""}
    {server_error.email ? console.log(server_error.email[0]) : ""}
    {server_error.password ? console.log(server_error.password[0]) : ""} */}
    <Box sx={{ minWidth: 120, mt: 2 }}>
      <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">Login As</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={user_type}
          label="Login As"
          onChange={handleChange}
        >
          <MenuItem value={"learner"}>Learner</MenuItem>
          <MenuItem value={"host"}>Host</MenuItem>
          <MenuItem value={"admin"}>Admin</MenuItem>
        </Select>
      </FormControl>
    </Box>
    <Box component='form' noValidate sx={{ mt: 1 }} id='login-form' onSubmit={handleSubmit}>
      <TextField margin='normal' required fullWidth id='email' name='email' label='Email Address' />
      {server_error.email ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.email[0]}</Typography> : ""}
      <TextField margin='normal' required fullWidth id='password' name='password' label='Password' type='password' />
      {server_error.password ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.password[0]}</Typography> : ""}
      <Box textAlign='center'>
        {isLoading ? <CircularProgress /> : <Button type='submit' variant='contained' sx={{ mt: 3, mb: 2, px: 5 }}>Login</Button>}
      </Box>
      <NavLink to='/sendpasswordresetemail' >Forgot Password ?</NavLink>
      <br />
      {/* <NavLink to='/adminLogin' >Go to Admin Dashboard</NavLink> */}
      {server_error.non_field_errors ? <Alert severity='error'>{server_error.non_field_errors[0]}</Alert> : ''}
    </Box>
  </>;
};

export default UserLogin;
