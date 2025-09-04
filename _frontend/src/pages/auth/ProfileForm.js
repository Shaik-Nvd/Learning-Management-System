import { Grid, TextField, Typography, FormControlLabel, Checkbox, Button, Box, Alert, InputLabel, MenuItem, Select, FormControl, FormLabel, RadioGroup, Radio, FormGroup, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Avatar, CircularProgress } from '@mui/material'
import { DatePicker } from '@mui/lab'
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import LocalizationProvider from '@mui/lab/LocalizationProvider';
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import AdapterDateFns from '@mui/lab/AdapterDateFns'
import { useEffect, useState } from 'react'
import { styled } from '@mui/material/styles'
import { format } from 'date-fns'
import { useGetLoggedUserQuery, useProfileDetailsMutation } from '../../services/userAuthApi'
import { getToken } from '../../services/LocalStorageService'
import { useNavigate } from 'react-router-dom'

function ProfileForm() {
  const {access_token} = getToken()
  const {data} = useGetLoggedUserQuery(access_token)
  console.log("user:", data)

  // Style for Upload Button
  const Input = styled('input')({
    display: 'none',
  })

  // States
  const [title, setTitle] = useState()
  const [id_number, setIdnumber] = useState()
  const [date_of_birth, setDob] = useState(null)
  const [ethnicity, setEthnicity] = useState('')
  const [gender, setGender] = useState()
  const [citizenship, setCitizenship] = useState()
  const [disability, setDisability] = useState()
  // const [disability, setDisability] = useState([])
  const [tax_number, setTax] = useState()
  const [employment_status, setEmployment] = useState()
  const [home_language, setHomeLanguage] = useState()
  const [street_address, setStreet] = useState()
  const [residential_area, setResidentalArea] = useState()
  const [city, setCity] = useState()
  const [province, setProvince] = useState()
  const [postal_code, setPostalCode] = useState()
  const [postal_address, setPostalAddress] = useState()
  const [emergency_number, setEmergencyNumber] = useState()
  const [whatsapp_number, setWhatsappNumber] = useState()
  const [last_school, setLastSchool] = useState()
  const [last_school_year, setLastSchoolYear] = useState()
  const [school_highest_grade, setSchoolHighestGrade] = useState()
  const [id_upload, setID] = useState('')
  const [cv_upload, setCV] = useState('')
  const [bank_confirmation_upload, setBank] = useState('')
  const [highest_education_certificate, setEduCertificate] = useState('')
  const [sars_document_upload, setSars] = useState('')
  const [disability_document, setDisabilityDocument] = useState('')
  const [special_power_attorney, setSPA] = useState('')
  const [error, setError] = useState({
    status: false,
    msg: "",
    type: "" 
  })
  // const [candidates, setCandidates] = useState([])
  // const [value, setValue] = useState('1')

  // const handleChange = (event, newValue) => {
  //   setValue(newValue)
  // }

  const TITLE = [
    ['a', 'None'],
    ['b', 'Mr.'],
    ['c', 'Miss.'],
    ['d', 'Mrs.'],
    ['e', 'Prof.'],
    ['g', 'Dr.'],
  ]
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

  // Clear Form
  const resetForm = () => {
    setTitle('')
    setIdnumber('')
    setDob(null)
    setEthnicity('')
    setGender('')
    // setPjl([])
    setCitizenship('')
    setDisability('')
    setTax('')
    setEmployment('')
    setHomeLanguage('')
    setStreet('')
    setResidentalArea('')
    setCity('')
    setProvince('')
    setPostalCode('')
    setPostalAddress('')
    setEmergencyNumber('')
    setWhatsappNumber('')
    setLastSchool('')
    setLastSchoolYear('')
    setSchoolHighestGrade('')
    setID('')
    setCV('')
    setBank('')
    setEduCertificate('')
    setSars('')
    setDisabilityDocument('')
    setSPA('')
     
    document.getElementById('profileDetails-form').reset()
  }

  // RTK Query
  const [profileDetails, { isLoading }] = useProfileDetailsMutation()
  const navigate = useNavigate()
  //   useEffect(() => {
  //     if (data && isSuccess) {
  //       setCandidates(data.candidates)
  //     }
  //   }, [data, isSuccess])

  // const handleSubmit = () => {}

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    const data = new FormData()
    // data.append('user', parseInt( data.id))
    // data.append('user',  data)
    data.append('title', title)
    data.append('id_number', id_number)
    // data.append('email', email)
    data.append('date_of_birth', date_of_birth == null ? null : format(date_of_birth, 'yyyy-MM-dd'))
    data.append('ethnicity', ethnicity)
    data.append('gender', gender)
    data.append('citizenship', citizenship)
    data.append('disability', disability) 
    data.append('tax_number', tax_number)
    data.append('employment_status', employment_status)
    data.append('home_language', home_language)
    data.append('street_address', street_address)
    data.append('residential_area', residential_area)
    data.append('city', city)
    data.append('province', province)
    data.append('postal_code', postal_code)
    data.append('postal_address', postal_address)
    data.append('emergency_number', emergency_number)
    data.append('whatsapp_number', whatsapp_number)
    data.append('last_school', last_school)
    data.append('last_school_year', last_school_year)
    data.append('school_highest_grade', school_highest_grade)
    data.append('id_upload', id_upload)
    data.append('cv_upload', cv_upload)
    data.append('bank_confirmation_upload', bank_confirmation_upload)
    data.append('highest_education_certificate', highest_education_certificate)
    data.append('sars_document_upload', sars_document_upload)
    data.append('disability_document', disability_document)
    data.append('special_power_attorney', special_power_attorney)
    // data.append('pimage', pimage)
    // data.append('rdoc', rdoc)
    if (title && ethnicity && gender && citizenship) {  
      const res = await profileDetails({ data, access_token })
      console.log(res)
      console.log(res.data)
      console.log(res.error)
      if (res.data) {
        console.log("data")
          setError({ status: true, msg: "Resume Uploaded Successfully", type: 'success' })
          resetForm()
          navigate("/learner/dashboard")
      }else if (res.error) {
        setError({ status: true, msg: res.error.data, type: 'error' })
      }else  {
        setError({ status: true, msg: "All Fields are Required", type: 'error' })
      }
    }
    // data[0].map(item =>console.log(item))
    
    // console.log(special_power_attorney);
  }
  
  return (
    <>
      <Box display="flex" justifyContent="center" sx={{ backgroundColor: '', padding: 2, mt: 4 }}>
        <Typography variant='h2' component="div" sx={{ fontWeight: 'bold', color: 'purple' }}>Profile Details</Typography>
      </Box>
      <Grid container justifyContent="center">

        <Grid item xs={7}>
          <Box component="form" sx={{ p: 3 }} noValidate id="profileDetails-form" onSubmit={handleSubmit}>
            <div className="container">
              <div className="row">
                <nav>
                  <div className="nav nav-tabs" id="nav-tab" role="tablist">
                    <button className="nav-link active" id="nav-personal-tab" data-bs-toggle="tab" data-bs-target="#nav-personal" type="button" role="tab" aria-controls="nav-personal" aria-selected="true">Personal Details</button>
                    <button className="nav-link" id="nav-professional-tab" data-bs-toggle="tab" data-bs-target="#nav-professional" type="button" role="tab" aria-controls="nav-professional" aria-selected="true">Other Details</button>
                    <button className="nav-link" id="nav-upload-tab" data-bs-toggle="tab" data-bs-target="#nav-upload" type="button" role="tab" aria-controls="nav-upload" aria-selected="false">Uploads</button>
                  </div>
                </nav>
              </div>
              <div className="tab-content" id="nav-tabContent">

                {/* personal fields  */}
                <div className="tab-pane fade show active" id="nav-personal" role="tabpanel" aria-labelledby="nav-personal-tab" tabIndex="0">
                  <TextField fullWidth margin='normal' id="title" select name="title" label="Title" helperText="Please select your Title" SelectProps={{ native: true, }} onChange={(e) => setTitle(e.target.value)}>
                    {TITLE.map(([value, label]) => (<option key={value} value={value}>{label}</option>))}</TextField>
                  
                  <TextField margin='normal' fullWidth label="Select a Date" id="date_of_birth" name="date_of_birth" type="date" InputLabelProps={{ shrink: true, }} onChange={(e) => setDob(e.target.value)} />
                  
                  <TextField fullWidth margin='normal' id="citizenship" select name="citizenship" label="Citizenship"   helperText="Please select your currency" SelectProps={{native: true, }} onChange={(e) => setCitizenship(e.target.value)}>          
                    {COUNTRY_CHOICES.map(([value, label]) => (<option key={value}value={value}>{label}</option>))}</TextField>
                  
                  <TextField fullWidth margin='normal' id="disability" select name="disability" label="Disability"   helperText="Please select your currency" SelectProps={{native: true, }} onChange={(e) => setDisability(e.target.value)}>          
                    {DISABILITY.map(([value, label]) => (<option key={value}value={value}>{label}</option>))}</TextField>

                  <TextField id="gender" required fullWidth margin='normal' label='Gender' onChange={(e) => setGender(e.target.value)} />
                  
                  <TextField id="home_language"  required fullWidth margin='normal' label='Home Language' onChange={(e) => setHomeLanguage(e.target.value)} />
                  {/* <TextField id="email" email="email" required fullWidth margin='normal' label='Email' onChange={(e) => setEmail(e.target.value)} /> */}
                
                  {/* <Box mt={2}> */}
                  {/* <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker label="Date of Birth" value={dob} onChange={(newValue) => { setDob(newValue) }} renderInput={(params) => <TextField {...params} />} />
                    </LocalizationProvider> */}
                  {/* </Box> */}
                  <TextField margin='normal' required fullWidth id='ethnicity' name='ethnicity' label='Ethnicity' onChange={(e) => setEthnicity(e.target.value)}/>
                </div>

                {/* Professional Information */}
                <div className="tab-pane fade" id="nav-professional" role="tabpanel" aria-labelledby="nav-professional-tab" tabIndex="1">
                  <TextField margin='normal' required fullWidth id='id_number' name='id_number' label='ID number' onChange={(e) => setIdnumber(e.target.value)}/>
                
                {/* <FormControl fullWidth margin='normal'>
                  <InputLabel id="state-select-label">State</InputLabel>
                  <Select labelId='state-select-label' id='state-select' value={st} label='st' onChange={(e) => { setSt(e.target.value) }}>
                    <MenuItem value="Jharkhand">Jharkhand</MenuItem>
                    <MenuItem value="Bihar">Bihar</MenuItem>
                    <MenuItem value="West Bengal">West Bengal</MenuItem>
                  </Select>
                </FormControl> */}
                <TextField fullWidth margin='normal' id="employment_status" select name="employment_status" label="Employment Status"   helperText="Please select your Employment Status" SelectProps={{native: true, }} onChange={(e) => setEmployment(e.target.value)}>          
                  {EMPLOYMENT.map(([value, label]) => (<option key={value}value={value}>{label}</option>))}</TextField>

                  <TextField id="tax_number" required fullWidth margin='normal' label='Tax Number' onChange={(e) => setTax(e.target.value)} />
                  
                  <TextField id="street_address" required fullWidth margin='normal' label='Street Address' onChange={(e) => setStreet(e.target.value)} />
                  
                  <TextField id="residential_area" required fullWidth margin='normal' label='Residential Area' onChange={(e) => setResidentalArea(e.target.value)} />
                  
                  <TextField id="city" required fullWidth margin='normal' label='City' onChange={(e) => setCity(e.target.value)} />
                  
                  <TextField id="province" required fullWidth margin='normal' label='Province' onChange={(e) => setProvince(e.target.value)} />
                  
                  <TextField id="postal_code" required fullWidth margin='normal' label='Postal Code' onChange={(e) => setPostalCode(e.target.value)} />
                  
                  <TextField id="postal_address" required fullWidth margin='normal' label='Postal Address' onChange={(e) => setPostalAddress(e.target.value)} />
                  
                  <TextField id="emergency_number" required fullWidth margin='normal' label='Emergency Number' onChange={(e) => setEmergencyNumber(e.target.value)} />
                  
                  <TextField id="whatsapp_number" required fullWidth margin='normal' label='Whatsapp Number' onChange={(e) => setWhatsappNumber(e.target.value)} />
                  
                  <TextField id="last_school" required fullWidth margin='normal' label='Last School Name' onChange={(e) => setLastSchool(e.target.value)} />
                  
                  <TextField id="last_school_year" required fullWidth margin='normal' label='Last School Year' onChange={(e) => setLastSchoolYear(e.target.value)} />
                  
                  <TextField id="school_highest_grade" required fullWidth margin='normal' label='School Highest Grade' onChange={(e) => setSchoolHighestGrade(e.target.value)} />
              </div>

                {/* Uploads  */}
                <div className="tab-pane fade" id="nav-upload" role="tabpanel" aria-labelledby="nav-upload-tab" tabIndex="2">
                  <Stack direction="row" alignItems="center" spacing={4} py={4}>
                    <label htmlFor='id_upload'>
                      <p>Upload Id</p>
                      <Input accept="doc/*,.pdf" id="id_upload" type="file" onChange={(e) => { setID(e.target.files[0]) }} />
                      <Button variant='contained' color='secondary' component='span'>Select file... </Button>
                    </label>
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={4} py={4}>
                    <label htmlFor="cv_upload">
                      <p>Upload CV</p>
                      <Input accept="doc/*,.pdf*" id="cv_upload" type="file" onChange={(e) => { setCV(e.target.files[0]) }} />
                      <Button variant="contained" color='secondary' component="span">Select file...</Button>
                    </label>
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={4} py={4}>
                    <label htmlFor="bank_confirmation_upload">
                      <p>Upload Bank Confirmation</p>
                      <Input accept="doc/*,.pdf*" id="bank_confirmation_upload" type="file" onChange={(e) => { setBank(e.target.files[0]) }} />
                      <Button variant="contained" color='secondary' component="span">Select file...</Button>
                    </label>
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={4} py={4}>
                    <label htmlFor="highest_education_certificate">
                      <p>Upload Highest Education Certificate</p>
                      <Input accept="doc/*,.pdf*" id="highest_education_certificate" type="file" onChange={(e) => { setEduCertificate(e.target.files[0]) }} />
                      <Button variant="contained" color='secondary' component="span">Select file...</Button>
                    </label>
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={4} py={4}>
                    <label htmlFor="sars_document_upload">
                      <p>Upload Sars Document</p>
                      <Input accept="doc/*,.pdf*" id="sars_document_upload" type="file" onChange={(e) => { setSars(e.target.files[0]) }} />
                      <Button variant="contained" color='secondary' component="span">Select file...</Button>
                    </label>
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={4} py={4}>
                    <label htmlFor="disability_document">
                      <p>Upload Disability Document</p>
                      <Input accept="doc/*,.pdf*" id="disability_document" type="file" onChange={(e) => { setDisabilityDocument(e.target.files[0]) }} />
                      <Button variant="contained" color='secondary' component="span">Select file...</Button>
                    </label>
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={4} py={4}>
                    <label htmlFor="special_power_attorney">
                      <p>Special Power Attorney</p>
                      <Input accept="doc/*,.pdf*" id="special_power_attorney" type="file" onChange={(e) => { setSPA(e.target.files[0]) }} />
                      <Button variant="contained" color='secondary' component="span">Select file...</Button>
                    </label>
                  </Stack>
                </div>
              </div>
            </div>
            {isLoading ? <CircularProgress /> : <Button type='submit' variant='contained' sx={{ mt: 3, mb: 2, px: 5 }} color="success">Submit</Button>}
            {error.status ? <Alert severity={error.type}>{error.msg}</Alert> : ''}
          </Box>
        </Grid>
      </Grid>
    </>
  )
}

export default ProfileForm