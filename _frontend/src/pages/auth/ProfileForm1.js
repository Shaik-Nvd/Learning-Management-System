import React, { useState } from 'react';
import { TextField, Select, MenuItem, FormControlLabel, Checkbox, Button, Box, Alert, Typography } from '@mui/material';
import Pic1 from '../../images/pic1.png';
import { Link, useNavigate } from 'react-router-dom'
import { useProfileDetailsMutation } from '../../services/userAuthApi'
import { getToken } from '../../services/LocalStorageService'
import { styled } from '@mui/material/styles';


const ProfileForm = () => {
  const [server_error, setServerError] = useState({})
  const [checked, setChecked] = useState([true, false]);
  const [upload_id, setId] = useState(null);
  const navigate = useNavigate();
  const [profileDetails, { isLoading }] = useProfileDetailsMutation()
  const { access_token } = getToken()
  const Input = styled('input')({
    display: 'none',
  });
  // const user = request.user

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Perform form submission logic here
    const data = new FormData(e.currentTarget)
    const actualData = {
      title: data.get("title"),
      id_number: data.get("id_number"),
      date_of_birth: data.get("date_of_birth"),
      ethnicity: data.get("ethnicity"),
      citizenship: data.get("citizenship"),
      disability: data.get("disability"),
      gender: data.get("gender"),
      tax_number: data.get("tax_number"),
      employment_status: data.get("employment_status"),
      home_language: data.get("home_language"),
      street_address: data.get("street_address"),
      residential_area: data.get("residential_area"),
      city: data.get("city"),
      province: data.get("province"),
      postal_code: data.get("postal_code"),
      postal_address: data.get("postal_address"),
      emergency_number: data.get("emergency_number"),
      whatsapp_number: data.get("whatsapp_number"),
      last_school: data.get("last_school"),
      last_school_year: data.get("last_school_year"),
      school_highest_grade: data.get("school_highest_grade"),
      id_upload: data.get("id_upload"),
      
      // id_upload: data.append("id_upload"),
      cv_upload: data.get("cv_upload"),
      bank_confirmation_upload: data.get("bank_confirmation_upload"),
      highest_education_certificate: data.get("highest_education_certificate"),
      sars_document_upload: data.get("sars_document_upload"),
      disability_document: data.get("disability_document"),
      special_power_attorney: data.get("special_power_attorney"),
    }

    console.log('Form submitted:', actualData);
    const res = await profileDetails({ actualData, access_token })
    console.log("res", res) 
    if (res.error) {
      // console.log(typeof (res.error.data.errors))
      console.log(res.error)
      console.log(res.error.data)
      setServerError(res.error.data)
    }
    if (res.data) {
      console.log(typeof (res.data))
      console.log("data", res.data)
      // navigate('/dashboard')
     }
  };
  const handleCheckbox  = (e) => {
    setChecked([checked[0], e.target.checked]);
  }

  const EMPLOYMENT = [
    [
      'a',
      'None',
    ],
    [
      'b',
      'I am not presently employed in any capacity and do not anticipate becoming employed within the next 12 months.',
    ],
    [
      'c',
      'I am not presently employed in any capacity but anticipate becoming employed within the next 12 months, however, I do not yet have a job offer.',
    ],
    ['d', 'I am presently employed'],
  ];

  const TITLE = [
    ['a', 'None'],
    ['b', 'Mr.'],
    ['c', 'Miss.'],
    ['d', 'Mrs.'],
    ['e', 'Prof.'],
    ['g', 'Dr.'],
  ];

  const DISABILITY = [
    ['a', 'None'],
    ['b', 'Visual Impairment'],
    ['c', 'Hearing Impairment'],
    ['d', 'Mobility Impairment'],
    ['e', 'Speech and Language Impairment'],
  ];

  const COUNTRY_CHOICES = [
    ['None', 'None'],
    ['Nigeria', 'Nigeria'],
    ['Ethiopia', 'Ethiopia'],
    ['Egypt', 'Egypt'],
    ['DR Congo', 'DR Congo'],
    ['Tanzania', 'Tanzania'],
    ['South Africa', 'South Africa'],
    ['Kenya', 'Kenya'],
    ['Uganda', 'Uganda'],
    ['Algeria', 'Algeria'],
    ['Sudan', 'Sudan'],
    ['Morocco', 'Morocco'],
    ['Angola', 'Angola'],
    ['Mozambique', 'Mozambique'],
    ['Madagascar', 'Madagascar'],
    ['Cameron', 'Cameron'],
    ["Cote d'Ivoire", "Cote d'Ivoire"],
    ['Niger', 'Niger'],
    ['Burkina Faso', 'Burkina Faso'],
    ['Mali', 'Mali'],
    ['Malawi', 'Malawi'],
    ['Zambia', 'Zambia'],
    ['Senegal', 'Senegal'],
    ['Chad', 'Chad'],
    ['Somalia', 'Somalia'],
    ['Zimbabwe', 'Zimbabwe'],
    ['Guinea', 'Guinea'],
    ['Rwanda', 'Rwanda'],
    ['Benin', 'Benin'],
    ['Burundi', 'Burundi'],
    ['Tunisia', 'Tunisia'],
    ['South Sudan', 'South Sudan'],
    ['Togo', 'Togo'],
    ['Sierra Leone', 'Sierra Leone'],
    ['Libya', 'Libya'],
    ['Congo', 'Congo'],
    ['Liberia', 'Liberia'],
    ['Central African Republic', 'Central African Republic'],
    ['Mauritania', 'Mauritania'],
    ['Eritrea', 'Eritrea'],
    ['Namibia', 'Namibia'],
    ['Gambia', 'Gambia'],
    ['Botswana', 'Botswana'],
    ['Gabon', 'Gabon'],
    ['Lesotho', 'Lesotho'],
    ['Guinea-Bissau', 'Guinea-Bissau'],
    ['Equatorial Guinea', 'Equatorial Guinea'],
    ['Mauritius', 'Mauritius'],
    ['Eswatini', 'Eswatini'],
    ['Djibouti', 'Djibouti'],
    ['Comoros', 'Comoros'],
    ['Cabo Verde', 'Cabo Verde'],
    ['Sao Tome & Principe', 'Sao Tome & Principe'],
    ['Sychelles', 'Sychelles'],
    // ... other country choices
  ];
  
  return (
    <Box component='form' noValidate sx={{ mt: 1 }} method="post" encType="multipart/form-data" id='profileDetails-form' onSubmit={handleSubmit}>

      <TextField fullWidth margin='normal' id="title" select name="title" label="Title" helperText="Please select your Title" SelectProps={{native: true, }}>         
      {TITLE.map(([value, label]) => (<option key={value} value={value}>{label}</option>))}</TextField>
      {server_error.title ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.title[0]}</Typography> : ""} 
     {/* 
      <TextField margin='normal' required fullWidth id='name' name='name' label='Name' />
      {server_error.name ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.name[0]}</Typography> : ""} */}

      <TextField margin='normal' required fullWidth id='id_number' name='id_number' label='ID number' />
      {server_error.id_number ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.id_number[0]}</Typography> : ""}
      <TextField
      margin='normal' fullWidth
      label="Select a Date"
      id="date_of_birth"
      name="date_of_birth"
      type="date"
      InputLabelProps={{
        shrink: true,
      }}
    />
    {server_error.date_of_birth ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.date_of_birth[0]}</Typography> : ""} 
    <TextField margin='normal' required fullWidth id='ethnicity' name='ethnicity' label='Ethnicity' />
      {server_error.ethnicity ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.ethnicity[0]}</Typography> : ""}

      <TextField fullWidth margin='normal' id="citizenship" select name="citizenship" label="Citizenship"   helperText="Please select your currency" SelectProps={{native: true, }}>          
      {COUNTRY_CHOICES.map(([value, label]) => (<option key={value}value={value}>{label}</option>))}</TextField>
      {server_error.citizenship ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.citizenship[0]}</Typography> : ""} 

      <TextField fullWidth margin='normal' id="disability" select name="disability" label="Disability"   helperText="Please select your currency" SelectProps={{native: true, }}>          
      {DISABILITY.map(([value, label]) => (<option key={value}value={value}>{label}</option>))}</TextField>
      {server_error.disability ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.disability[0]}</Typography> : ""} 

      <TextField margin='normal' required fullWidth id='gender' name='gender' label='Gender' />
      {server_error.gender ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.gender[0]}</Typography> : ""} 
      <TextField margin='normal' required fullWidth id='tax_number' name='tax_number' label='Tax Number' />
      {server_error.tax_number ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.tax_number[0]}</Typography> : ""}

      <TextField fullWidth margin='normal' id="employment_status" select name="employment_status" label="Employment Status"   helperText="Please select your Employment Status" SelectProps={{native: true, }}>          
      {EMPLOYMENT.map(([value, label]) => (<option key={value}value={value}>{label}</option>))}</TextField>
      {server_error.employment_status ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.employment_status[0]}</Typography> : ""} 

      <TextField margin='normal' required fullWidth id='home_language' name='home_language' label='Home Language' />
      {server_error.home_language ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.home_language[0]}</Typography> : ""} 
      <TextField margin='normal' required fullWidth id='street_address' name='street_address' label='Street Address' />
      {server_error.street_address ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.street_address[0]}</Typography> : ""}
      <TextField margin='normal' required fullWidth id='residential_area' name='residential_area' label='Residental Area' />
      {server_error.residential_area ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.residential_area[0]}</Typography> : ""} 
      <TextField margin='normal' required fullWidth id='city' name='city' label='City' />
      {server_error.city ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.city[0]}</Typography> : ""}
      <TextField margin='normal' required fullWidth id='province' name='province' label='Province' />
      {server_error.province ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.province[0]}</Typography> : ""}
      <TextField margin='normal' required fullWidth id='postal_code' name='postal_code' label='Postal Code' />
      {server_error.postal_code ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.postal_code[0]}</Typography> : ""}
      <TextField margin='normal' required fullWidth id='postal_address' name='postal_address' label='Postal Address' />
      {server_error.postal_address ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.postal_address[0]}</Typography> : ""} 
      <TextField margin='normal' required fullWidth id='emergency_number' name='emergency_number' label='Emergency Number' />
      {server_error.emergency_number ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.emergency_number[0]}</Typography> : ""} 
      <TextField margin='normal' required fullWidth id='whatsapp_number' name='whatsapp_number' label='Whatsapp Number' />
      {server_error.whatsapp_number ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.whatsapp_number[0]}</Typography> : ""}
      <TextField margin='normal' required fullWidth id='last_school' name='last_school' label='Last School' />
      {server_error.last_school ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.last_school[0]}</Typography> : ""}
      <TextField margin='normal' required fullWidth type="year" id='last_school_year' name='last_school_year' label='Last School Year' />
      {server_error.last_school_year ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.last_school_year[0]}</Typography> : ""}
      <TextField margin='normal' required fullWidth  id='school_highest_grade' name='school_highest_grade' label='School Highest Grade' />
      {server_error.school_highest_grade ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.school_highest_grade[0]}</Typography> : ""}

      {/* upload fields starts here  */}
      {/* <label htmlFor="resume-file">upload resume file
                <Input accept="doc/*" id="id_upload" name="id_upload" type="file" onChange={(e) => {}}/>
                <Button variant="contained" component="span">Upload File</Button>
              </label> */}
      <TextField accept=".pdf/*" margin='normal'  fullWidth type="file" id='id_upload' name='id_upload' helperText="Upload Your ID"  onChange={(e)=>{setId(e.target.files[0])}}/>
      {server_error.id_upload ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.id_upload[0]}</Typography> : ""}
      <TextField margin='normal'   fullWidth type="file" id='cv_upload' name='cv_upload' helperText="Upload Your CV"   />
      {server_error.cv_upload ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.cv_upload[0]}</Typography> : ""}

      <TextField margin='normal'   fullWidth type="file" id='bank_confirmation_upload' name='bank_confirmation_upload' helperText="Upload Your Bank Confirmation"   />
      {server_error.bank_confirmation_upload ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.bank_confirmation_upload[0]}</Typography> : ""}

      <TextField margin='normal'   fullWidth type="file" id='highest_education_certificate' name='highest_education_certificate' helperText="Upload Your Highest Education Certificate"  />
      {server_error.highest_education_certificate ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.highest_education_certificate[0]}</Typography> : ""}

      <TextField margin='normal'   fullWidth type="file" id='sars_document_upload' name='sars_document_upload' helperText="Upload Your Sars Document" />
      {server_error.sars_document_upload ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.sars_document_upload[0]}</Typography> : ""}

      <TextField margin='normal'   fullWidth type="file" id='disability_document' name='disability_document' helperText="Upload Your Disability Document" />
      {server_error.disability_document ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.disability_document[0]}</Typography> : ""}

      <TextField margin='normal'   fullWidth type="file" id='special_power_attorney' name='special_power_attorney' helperText="Special Power Attorney certificate"  />
      {server_error.special_power_attorney ? <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{server_error.special_power_attorney[0]}</Typography> : ""}

      <Box textAlign='center'>
        <Button type='submit' variant='contained' color="secondary" sx={{ mt: 3, mb: 2, px: 5 }}>Upload</Button>
      </Box> 
      {server_error.non_field_errors ? <Alert severity='error'>{server_error.non_field_errors[0]}</Alert> : ''}
  </Box>
  
  );
};

export default ProfileForm;
