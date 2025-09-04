import React, { useEffect, useState } from "react"
import { Link, NavLink, useNavigate, useParams } from "react-router-dom"
import { useUserContext } from "../context/adminContext"
import {Card,Table, Stack, Paper, Avatar, Button, Popover, Checkbox, TableRow, MenuItem, TableBody, TableCell, Container, Typography, IconButton, TableContainer, TablePagination, Grid, Box, TextField, Modal, CircularProgress,
} from "@mui/material"
import { useNotifyUserMutation } from "../services/userAuthApi"
import { getToken } from "../services/LocalStorageService"
import currentServer from "../_mock/server"
// const API = "http://127.0.0.1:8000/api/user/profileData"


const SelectedProfile = () => {
console.log("🚀 ~ file: SelectedProfile.js:9 ~ currentServer:", currentServer)

    const { getUserData, isSingleLoading, singleUser, isError } = useUserContext()
    const { id } = useParams()
    const [application_status, setApplicationStatus] = useState("")
    const [message, setMessage] = useState("")
    const [openOTP, setOpenOTP] = useState(false)
    const handleOpen = () => setOpenOTP(true);
    const handleClose = () => setOpenOTP(false);
    const navigate = useNavigate()
    const {access_token} = getToken()
    const [notifyUser, {isLoading}] = useNotifyUserMutation()

    const isApproved = () => {
        setApplicationStatus("Approval");
        handleOpen()
        
    }
    const notApproved = () => {
        setApplicationStatus("Rejection");
        handleOpen()
    }

    useEffect(() => {
        // var call = getUserData(`${API}/${id}`)
        console.log(call)
    }, [id, ])

 
    const handleNotify = async (e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const actualData = {
          to_user: user,
          application_status: application_status,
          message: data.get('message'),
           
        }
        console.log(actualData)
        const res = await notifyUser({ actualData, access_token })
        if (res.error) {
            // console.log(typeof (res.error.data.errors))
            console.log("error",res.error)
            // setServerError(res.error.data.errors)
        }
        if (res.data){
            console.log(res.data)
            navigate("/admin/allUsers")
        }
    }

    const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 450,
        bgcolor: 'background.paper',
        border: '2px solid #000',
        boxShadow: 24,
        p: 4,
      };

    const {
        id: alias, user, title, id_number, date_of_birth, ethnicity, foreign_national, citizenship, disability, gender, tax_number, employment_status, home_language, street_address, residential_area,city, province, postal_code, postal_address, emergency_number, whatsapp_number, last_school, last_school_year, school_highest_grade, id_upload, cv_upload, bank_confirmation_upload, highest_education_certificate, sars_document_upload, disability_document, special_power_attorney,
    } = singleUser;


    console.log("error", isError)
    if (isSingleLoading){
      return(<h1 className="text-center" mt={10} mx={10}><br/><br/><br/>No Data Found for the Selected User...</h1>)
    }  
    
    if (isError){
      return(<h1 className="text-center" mt={10} mx={10}><br/><br/><br/>Loading...</h1>)
    }else{

    return (<>
        <Grid container mt={8}>
            <Grid item sm={9} mx="auto" mb={10}>
                {/* <table class="table table-dark table-borderless"> */}
                <table class="table table-primary table-borderless">
                    {/* <table class="table"> */}
                    <thead>
                        <tr>
                            <th scope="col">Field</th>
                            <th scope="col">Value</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Title</td>
                            <td >{title}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>id_number</td>
                            <td >{id_number}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>date_of_birth</td>
                            <td >{date_of_birth}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>ethnicity</td>
                            <td >{ethnicity}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>User</td>
                            <td >{user}</td>
                            <th></th>
                        </tr>
                        <tr>
                            <td>citizenship</td>
                            <td >{citizenship}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>disability</td>
                            <td >{disability}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>gender</td>
                            <td >{gender}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>tax_number</td>
                            <td >{tax_number}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>employment_status</td>
                            <td >{employment_status}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>home_language</td>
                            <td >{home_language}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>street_address</td>
                            <td >{street_address}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>residential_area</td>
                            <td >{residential_area}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>city</td>
                            <td >{city}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>province</td>
                            <td >{province}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>postal_code</td>
                            <td >{postal_code}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>postal_address</td>
                            <td >{postal_address}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>emergency_number</td>
                            <td >{emergency_number}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>whatsapp_number</td>
                            <td >{whatsapp_number}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>last_school</td>
                            <td >{last_school}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>last_school_year</td>
                            <td >{last_school_year}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>school_highest_grade</td>
                            <td >{school_highest_grade}</td>
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        <tr>
                            <td>id_upload</td>
                            <td ><Link target="_blank" to={`${currentServer}/${id_upload}`} >{id_upload}</Link></td>
                            <th><Button variant="contained" color="warning" size="medium" osx={{ mt: 8 }} >Discard</Button></th>
                        </tr>
                        <tr>
                            <td>cv_upload</td>
                            <td ><Link target="_blank" to={`${currentServer}/${cv_upload}`} >{cv_upload}</Link></td>
                            <th><Button variant="contained" color="grey" size="medium" osx={{ mt: 8 }} >Discard</Button></th>
                        </tr>
                        <tr>
                            <td>bank_confirmation_upload</td>
                            <td ><Link target="_blank" to={`${currentServer}/${bank_confirmation_upload}`} >{bank_confirmation_upload}</Link></td>
                            <th><Button variant="contained" color="info" size="medium" osx={{ mt: 8 }} >Discard</Button></th>
                        </tr>
                        <tr>
                            <td>highest_education_certificate</td>
                            <td ><Link target="_blank" to={`${currentServer}/${highest_education_certificate}`} >{highest_education_certificate}</Link></td>
                            {/* <th><Button variant="contained" color="warning" size="large" onClick={handleDiscard} sx={{ mt: 8 }} >Discard</Button></th> */}
                            <th><Button variant="contained" color="warning" size="medium" osx={{ mt: 8 }} >Discard</Button></th>
                        </tr> 
                        <tr>
                            <td>sars_document_upload</td>
                            <td ><Link target="_blank" to={`${currentServer}/${sars_document_upload}`} >{sars_document_upload}</Link></td>
                            <th><Button variant="contained" color="primary" size="medium" osx={{ mt: 8 }} >Discard</Button></th>
                        </tr> 
                        <tr>
                            <td>disability_document</td>
                            <td ><Link target="_blank" to={`${currentServer}/${disability_document}`} >{disability_document}</Link></td>
                            <td><Button variant="contained" color="success" size="medium" osx={{ mt: 8 }} >Discard</Button></td>
                        </tr> 
                        <tr>
                            <td>special_power_attorney</td>
                            <td ><Link target="_blank" to={`${currentServer}/${special_power_attorney}`} >{special_power_attorney}</Link></td>
                            {/* <th><Button variant="contained" color="grey" size="medium" osx={{ mt: 8 }} >Discard</Button></th> */}
                            <th><div class="form-check form-switch"><input class="form-check-input" type="checkbox" id="flexSwitchCheckChecked"></input></div></th>
                        </tr>
                        {/* <tr>
                              <th scope="row">2</th> 
                            <td>Jacob</td>
                            <td>Thornton</td>
                            
                        </tr>
                        <tr>
                            <th scope="row">3</th>
                            <td colspan="2">Larry the Bird</td>
                            <td>@twitter</td>
                        </tr> */}
                    </tbody>
                </table>
            </Grid>
        </Grid>
        <Grid container>
        <Grid
            item
            sm={4}
            mx="auto"
            sx={{ backgroundColor: "info", mx: "auto", color: "white" }}
                >
                    <Button
                    variant="contained"
                    color="warning"
                    size="large"
                    onClick={notApproved}
                    sx={{ mt: 8 }}
                >
                    Reject
                </Button>
                
                <Button
                    variant="contained"
                    size="large"
                    sx={{ mt: 8, mx:4 }}
                    onClick={isApproved}
                >
                    Approve
                </Button>
            </Grid>

        {/* OTP modal */}
    <Modal
        component="form"
            open={openOTP}
            onClose={handleClose}
            id='notify-form' 
            onSubmit={handleNotify}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
            // style={{backgrou}}
      >
        <Box
         noValidate
         sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Notify User Regarding {application_status} of their application
          </Typography>
          {/* <label htmlFor="phone_otp" className="col-form-label">OTP on Phone:</label>
          <input type="text" className="form-control" id="phone_otp" name="phone_otp" /> */}
          {/* <TextField margin='normal' required fullWidth id='phone_otp' name='phone_otp' label='Phone OTP'  onChange={(phone_otp) => {}} /> */}
          {/* {server_error.phone_otp ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.phone_otp[0]}</Typography> : ""} */}
          {/* <label htmlFor="email_otp" className="col-form-label">OTP on Email:</label>
          <input type="text" className="form-control" id="email_otp" name="email_otp"/>  */}
          <TextField margin='normal' required fullWidth id='message' name='message' label='Describe ...' onChange={(message) => {setMessage(message)}}/>
          {/* {server_error.email_otp ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.email_otp[0]}</Typography> : ""} */}
          <Box textAlign='center'>
            <Button onClick={handleClose} variant='contained' color='primary' sx={{ mt: 3, mb: 2, px: 5,  }}>Cancel</Button>
            {isLoading ? <CircularProgress /> : <Button type='submit' variant='contained'color='secondary' sx={{ mt: 3, mb: 2, px: 5, mx: 4 }}>Notify User</Button>}
          </Box> 
          {/* {server_error.non_field_errors ? <Alert severity='error'>{server_error.non_field_errors[0]}</Alert> : ''} */}
        </Box>
      </Modal>
            </Grid>
</>)}
}

export default SelectedProfile
