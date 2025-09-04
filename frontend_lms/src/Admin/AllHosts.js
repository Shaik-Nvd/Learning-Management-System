/* eslint-disable */
import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { filter } from 'lodash';
import { sentenceCase } from 'change-case';
import {
  Card,
  Table,
  Stack,
  Paper,
  Avatar,
  Button,
  Popover,
  Checkbox,
  TableRow,
  MenuItem,
  TableBody,
  TableCell,
  Container,
  Typography,
  IconButton,
  TableContainer,
  TablePagination,
  Skeleton,
  Grid,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Modal,
  Box,
  TextField,
  FormControl,
  Select,
  InputLabel,
  CircularProgress,
  OutlinedInput,
  Alert,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { setUserInfo } from '../features/userSlice';
import Label from '../components/label';
import Iconify from '../components/iconify';
import Scrollbar from '../components/scrollbar';
import { getToken } from '../services/LocalStorageService';
// sections
import { UserListHead, UserListToolbar } from '../sections/@dashboard/user';
// mock
import USERLIST from '../_mock/user';

import {
  useAssignClientToHostMutation,
  useCreateHostMutation,
  useGetAcademyQuery,
  useGetAllUsersQuery,
  useGetClientListQuery,
  useGetHostListQuery,
  useGetLoggedUserQuery,
} from '../services/userAuthApi';
import currentNetwork from '../_mock/network';


const TABLE_HEAD = [
  { id: 'name', label: 'Name', alignRight: false },
  { id: 'phone', label: 'Phone', alignRight: false },
  { id: 'email', label: 'Email', alignRight: false },
  // { id: 'role', label: 'Role', alignRight: false },
  { id: 'companyName', label: 'CompanyName', alignRight: false },
  { id: 'assignClient', label: 'ClientAssigned', alignRight: false },
  { id: '' },
];

function descendingComparator(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) {
    return -1;
  }
  if (b[orderBy] > a[orderBy]) {
    return 1;
  }
  return 0;
}

function getComparator(order, orderBy) {
  return order === 'desc'
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}

function applySortFilter(array, comparator, query) {
  const stabilizedThis = array.map((el, index) => [el, index]);
  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });
  if (query) {
    return filter(array, (_user) => _user.name.toLowerCase().indexOf(query.toLowerCase()) !== -1);
  }
  return stabilizedThis.map((el) => el[0]);
}
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const AllHosts = () => {
  // const {hosts} = useSelector(state => state.user)
  const [hostUsers, setHostUsers] = useState([]);
  const [hosts, setHosts] = useState([]);
  const [createHost, { isLoading }] = useCreateHostMutation();
  const [assignClientToHost] = useAssignClientToHostMutation()
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { accessToken } = getToken();
  const [open, setOpen] = useState(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('');

  const [academyList, setAcademyList] = useState([]);
  const [clientList, setClientList] = useState([]);
  const [academy, setAcademy] = useState('');
  const [client, setClient] = useState('');

  const [clientToAssign, setClientToAssign] = useState('');
  const [hostForClient, setHostForClient] = useState("");
  const [clientOpen, setClientOpen] = useState(false);
  const [assignClientList, setAssignClientList] = useState([])
  const [showAlert, setShowAlert] = useState(false)


  const [page, setPage] = useState(0);
  const [order, setOrder] = useState('asc');
  const [serverError, setServerError] = useState({});
  const [selected, setSelected] = useState([]);

  const [orderBy, setOrderBy] = useState('name');

  const [filterName, setFilterName] = useState('');
  const [openOTP, setOpenOTP] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  // const getAllUsers = useGetAllUsersQuery(accessToken);
  const getAllHosts = useGetHostListQuery(accessToken);
  // console.log("🚀 ~ getAllHosts:", getAllHosts)
  const getAcademy = useGetAcademyQuery(accessToken);
  const getAllClients = useGetClientListQuery(accessToken);
  // useEffect(() => {
  //   if (getAllUsers.data && getAllUsers.isSuccess) {
  //     var hostData = getAllUsers.data.filter((curElem) => {
  //       return curElem.is_host === true;
  //     });
  //     var clientData = getAllUsers.data.filter((curElem) => {
  //       return curElem.is_client === true;
  //     });
  //     setHostUsers(hostData);
  //     setClientList(clientData);
  //   }
  // }, [getAllUsers.data, getAllUsers.isSuccess]);
  useEffect(() => {
    if (getAllClients.data && getAllClients.isSuccess) {
      setClientList(getAllClients.data);
    }
  }, [getAllClients.data, getAllClients.isSuccess]);

  useEffect(() => {
    if (getAcademy.data && getAcademy.isSuccess) {
      setAcademyList(getAcademy.data);
    }
  }, [getAcademy.data, getAcademy.isSuccess]); 

  useEffect(() => {
    if (getAllHosts.data && getAllHosts.isSuccess) {
      setHosts(getAllHosts.data);
    }
  }, [getAllHosts.data, getAllHosts.isSuccess]); 
  
  // Get the list of Clients
  useEffect(() => {
    if (getAllClients.data && getAllClients.isSuccess) {
      setAssignClientList(getAllClients.data);
    }
  }, [getAllClients.data, getAllClients.isSuccess]);

  // console.log("hostUserList", hostUsers)
  // console.log("hostList", hosts[0]["user"]);

//   const combinedList = hostUsers.map(host => {
//     const matchedItem = hosts.find(item2 => item2.user === host.email);
//     return { ...host, ...matchedItem };
// });
// console.log("combinedList", combinedList);

  const handleOpenMenu = (event) => {
    setOpen(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setOpen(null);
  };
  const handleOpen = () => setOpenOTP(true);
  const handleClose = () => setOpenOTP(false);

///////////////////////////////////////////////////////////////////////
  const setClientChange = (event) => {
    // setAge(Number(event.target.value) || '');
    setClientToAssign(event.target.value);
    console.log(client)
  };

  const handleClientOpen = (e, id) => {
    setHostForClient(id)
    setClientOpen(true);
  };
  const handleClientClose= (event, reason) => {
    if (reason !== 'backdropClick') {
      setClientOpen(false);
    }
  };

  const handleClientAssigned = async (e) => {
    e.preventDefault();
    const data = new FormData()
    data.append('client', clientToAssign) 
    data.append('host', hostForClient) 
    console.log("handleClientAssign", typeof(clientToAssign), typeof(hostForClient) )
    const res = await assignClientToHost( {data, accessToken})
    if (res.error) {
      // console.log(typeof (res.error.data.errors))
      console.log("error",res.error)
    //   setOtpError(res.error.data.errors)
    }
    if (res.data) {
      // console.log(typeof (res.data))
      console.log("data", res.data)
      // console.log("token", res.data.token)
      setClientOpen(false); 
      setShowAlert(true)
      window.location.reload();
    }
  }

//////////////////////////////////////////////////////////////////////
  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelecteds = USERLIST.map((n) => n.name);
      setSelected(newSelecteds);
      return;
    }
    setSelected([]);
  };

  const handleClick = (event, name) => {
    const selectedIndex = selected.indexOf(name);
    let newSelected = [];
    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, name);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected.slice(1));
    } else if (selectedIndex === selected.length - 1) {
      newSelected = newSelected.concat(selected.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(selected.slice(0, selectedIndex), selected.slice(selectedIndex + 1));
    }
    setSelected(newSelected);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setPage(0);
    setRowsPerPage(parseInt(event.target.value, 10));
  };

  const handleFilterByName = (event) => {
    setPage(0);
    setFilterName(event.target.value);
  };
  const handleCreateHost = () => {
    handleOpen();
  };


  const submitHost = async (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    const actualData = {
      name: data.get('name'),
      company_name: data.get('company_name'),
      email: data.get('email'),
      phone: data.get('phone'),
      department: data.get('department'),
      address: data.get('address'),
      region: data.get('region'),
      client: client,
      // academy: academy,
    };
    console.log("data:", actualData)
    const res = await createHost({ actualData, accessToken });
    if (res.error) {
      // console.log(typeof (res.error.data.errors))
      console.log('error', res.error);
      setServerError(res.error.data.errors);
    }
    if (res.data) {
      // console.log(typeof res.data);
      console.log('data', res.data);
      // console.log("token", res.data.token)

      handleClose();
      window.location.reload();
      // navigate('/adminpage/hosts');
    }
  };

  const handleAcademyChange = (event) => {
    setAcademy(event.target.value);
  };
  const handleClientChange = (event) => {
    setClient(event.target.value);
  };

  const emptyRows = page > 0 ? Math.max(0, (1 + page) * rowsPerPage - USERLIST.length) : 0;

  const filteredUsers = applySortFilter(USERLIST, getComparator(order, orderBy), filterName);

  const isNotFound = !filteredUsers.length && !!filterName;

  if (getAllHosts.isLoading) {
    <Stack spacing={1}>
      <h1 className="mt-4">Loading</h1>
      {/* For variant="text", adjust the height via font-size */}
      <Skeleton variant="text" sx={{ fontSize: '1rem' }} />
      {/* For other variants, adjust the size with `width` and `height` */}
      <Skeleton variant="circular" width={40} height={40} />
      <Skeleton variant="rectangular" width={210} height={60} />
      <Skeleton variant="rounded" width={210} height={60} />
    </Stack>;
  }

  //  if (getAllUsers.isLoading){
  //    return(<h1 className="text-center" mt={10} mx={10}><br/><br/><br/>Loading User...</h1>)
  //  }

  // if (getAllUsers.isError) {
  //   return (
  //     <h1 className="text-center" mt={10} mx={10}>
  //       <br />
  //       <br />
  //       <br />
  //       No User Data Found...
  //     </h1>
  //   );
  // } else {
    return (
      <>
        <Helmet>
          <title> Hosts | Y-Plan </title>
        </Helmet>

        <Container>
        {showAlert ? <Alert onClose={() => {setShowAlert(false)}}>Client Assigned To Host Successfully!!</Alert>: ""}
          <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
            <Typography variant="h4" gutterBottom>
              Hosts
            </Typography>
            <Button variant="contained" startIcon={<Iconify icon="eva:plus-fill" />} onClick={handleCreateHost}>
              New Host
            </Button>
          </Stack>
          <Card>
            <UserListToolbar numSelected={selected.length} filterName={filterName} onFilterName={handleFilterByName} />
            <Scrollbar>
              <TableContainer sx={{ minWidth: 800 }}>
                <Table>
                  <UserListHead
                    order={order}
                    orderBy={orderBy}
                    headLabel={TABLE_HEAD}
                    rowCount={hosts.length}
                    numSelected={selected.length}
                    onRequestSort={handleRequestSort}
                    onSelectAllClick={handleSelectAllClick}
                  />
                  <TableBody>
                    {/* {filteredUsers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => { */}
                    {hosts.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => {
                      // const { id, name, role, status, company, avatarUrl, isVerified } = row;
                      const {
                        id, user, client, company_name, 
                      } = row;
                      // const isActive = String(is_active);
                      // const accountActivated = String(account_activated);
                      const selectedUser = selected.indexOf(user.name) !== -1;
                      // if (is_admin) {
                      //   var role = 'Admin';
                      // } else if (is_learner) {
                      //   var role = 'Learner';
                      // } else if (is_host) {
                      //   var role = 'Host';
                      // }
                      return (
                        <TableRow hover key={id} tabIndex={-1} role="checkbox" selected={selectedUser}>
                          <TableCell padding="checkbox">
                            <Checkbox checked={selectedUser} onChange={(event) => handleClick(event, name)} />
                          </TableCell>

                          
                            <TableCell component="th" scope="row" padding="none">
                            {/* <NavLink to={`http://${currentNetwork}/adminpage/hosts/${user.id}`} > */}
                            <NavLink to={`/adminpage/hosts/${user.id}`} >
                              <Stack direction="row" alignItems="center" spacing={2}>
                                <Avatar alt={user.name} src={user.image} />
                                <Typography variant="subtitle2" sx={{color: "black"}}  noWrap>
                                  {user.name}
                                </Typography>
                              </Stack>
                          </NavLink>

                            </TableCell>

                          <TableCell align="left">{user.phone}</TableCell>

                          <TableCell align="left">{user.email}</TableCell>

                          {/* <TableCell align="left">{role}</TableCell> */}

                          <TableCell align="left">
                            {company_name}
                            {/* <Label color={(accountActivated === 'banned' && 'error') || 'success'}>
                              {sentenceCase(accountActivated)}
                            </Label> */}
                          </TableCell>

                          <TableCell align="left">
                            {client ? client :<Button onClick={(e) => handleClientOpen(e, id)}>Assign Client</Button>}
                          </TableCell>

                          <TableCell align="right">
                            <IconButton size="large" color="inherit" onClick={handleOpenMenu}>
                              <Iconify icon={'eva:more-vertical-fill'} />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                    {emptyRows > 0 && (
                      <TableRow style={{ height: 53 * emptyRows }}>
                        <TableCell colSpan={6} />
                      </TableRow>
                    )}
                  </TableBody>

                  {getAllHosts.isError && (
                    <TableBody>
                      <TableRow>
                        <TableCell align="center" colSpan={6} sx={{ py: 3 }}>
                          <Paper
                            sx={{
                              textAlign: 'center',
                            }}
                          >
                            <Typography variant="h6" paragraph>
                              Not found
                            </Typography>

                            <Typography variant="body2">
                              No results found for &nbsp;
                              {/* <strong>&quot;{filterName}&quot;</strong>. */}
                              <strong>&quot;Hosts&quot;</strong>.
                              <br /> Try to Log In again with an Admin Id...
                            </Typography>
                          </Paper>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  )}
                </Table>
              </TableContainer>
            </Scrollbar>

            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={hosts.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </Card>
        </Container>

        <Popover
          open={Boolean(open)}
          anchorEl={open}
          onClose={handleCloseMenu}
          anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          PaperProps={{
            sx: {
              p: 1,
              width: 140,
              '& .MuiMenuItem-root': {
                px: 1,
                typography: 'body2',
                borderRadius: 0.75,
              },
            },
          }}
        >
          <MenuItem>
            <Iconify icon={'eva:edit-fill'} sx={{ mr: 2 }} />
            Edit
          </MenuItem>

          <MenuItem sx={{ color: 'error.main' }}>
            <Iconify icon={'eva:trash-2-outline'} sx={{ mr: 2 }} />
            Delete
          </MenuItem>
        </Popover>

        {/* Create host Modal  */}
        <Modal
          component="form"
          open={openOTP}
          onClose={handleClose}
          id="otp-form"
          onSubmit={submitHost}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
          // style={{backgrou}}
        >
          <Box noValidate sx={style}>
            <Typography id="modal-modal-title" variant="h6" component="h2">
              Create a Host
            </Typography>

            <Stack direction="row">
              <TextField margin="normal" required fullWidth id="name" name="name" label="Name" />
              {serverError.name ? (
                <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{serverError.name[0]}</Typography>
              ) : (
                ''
              )}
              <TextField margin="normal" required fullWidth id="department" name="department" label="department" />
              {serverError.department ? (
                <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>
                  {serverError.department[0]}
                </Typography>
              ) : (
                ''
              )}
            </Stack>

            <Stack direction="row">
              <TextField margin="normal" required fullWidth id="email" name="email" label="email" />
              {serverError.email ? (
                <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>
                  {serverError.phoneOtp[0]}
                </Typography>
              ) : (
                ''
              )}
              <TextField margin="normal" required fullWidth id="phone" name="phone" label="phone" />
              {serverError.phone ? (
                <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{serverError.phone[0]}</Typography>
              ) : (
                ''
              )}
            </Stack>


            <Stack direction="row">
              <TextField margin="normal" required fullWidth id="company_name" name="company_name" label="Name of Company" />
              {serverError.company_name ? (
                <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>{serverError.company_name[0]}</Typography>
              ) : (
                ''
              )}
              <TextField margin="normal" required fullWidth id="address" name="address" label="Address" />
              {serverError.address ? (
                <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>
                  {serverError.address[0]}
                </Typography>
              ) : (
                ''
              )}
            </Stack>

            <Stack direction="row">
              {/* <FormControl margin="normal" fullWidth>
                <InputLabel id="demo-simple-select-label">Academy</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={academy}
                  label="Category"
                  onChange={handleAcademyChange}
                >
                  {academyList.map((category) => (
                    <MenuItem key={category.id} value={category.id}>
                      {category.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl> */}
              <TextField margin="normal" required fullWidth id="region" name="region" label="Region" />
              {serverError.region ? (
                <Typography style={{ fontSize: 12, color: 'red', paddingLeft: 10 }}>
                  {serverError.region[0]}
                </Typography>
              ) : (
                ''
              )}
              <FormControl margin="normal" fullWidth mx={2}>
                <InputLabel id="demo-simple-select-label">Client</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  value={client}
                  label="Client"
                  onChange={handleClientChange}
                >
                  {clientList.map((client) => (
                    <MenuItem key={client.id} value={client.id}>
                      {client.user.email}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Stack>

            <Box textAlign="right">
              <Button onClick={handleClose} variant="contained" color="primary" sx={{ mt: 3, mb: 2, px: 5 }}>
                Cancel
              </Button>
              {isLoading ? (
                <CircularProgress />
              ) : (
                <Button type="submit" variant="contained" color="secondary" sx={{ mt: 3, mb: 2, px: 5, mx: 4 }}>
                  Create Host
                </Button>
              )}
            </Box>
            {serverError.non_field_errors ? <Alert severity="error">{serverError.non_field_errors[0]}</Alert> : ''}
          </Box>
        </Modal>

        {/* Assign Client Box */}
    <Modal
    component="form"
    open={clientOpen}
    onClose={handleClientClose}
    id='assign-client-form' 
    onSubmit={handleClientAssigned}
    aria-labelledby="modal-modal-title"
    aria-describedby="modal-modal-description"
    // style={{backgrou}}
  >
    <Box noValidate sx={style}>
      <Typography id="modal-modal-title" variant="h6" component="h2">
      Assign Client
      </Typography>

      {/* <Stack direction="row" alignItems="center" spacing={4} py={2}>
        <Typography style={{width: "50%"}}>Import Learner</Typography>
        <Input accept="*" id="import_learners" type="file" onChange={(e) => { setImportFile(e.target.files[0]) }} />
        </Stack> */}
        <FormControl sx={{ m: 1, minWidth: 120 }}>
            <InputLabel htmlFor="demo-dialog-native">Clients</InputLabel>
            <Select
              native
              value={clientToAssign}
              onChange={setClientChange}
              input={<OutlinedInput label="Clients" id="demo-dialog-native" />}
            >
              <option aria-label="None" value="" />
            {assignClientList.map((client) => (<option key={client.id} value={client.id}>{client.user.email}</option>))}

            </Select>
          </FormControl>
      <Box textAlign='center'>
        <Button onClick={handleClientClose} variant='contained' color='primary' sx={{ mt: 3, mb: 2, px: 5,  }}>Cancel</Button>
        <Button type='submit' variant='contained'color='secondary' sx={{ mt: 3, mb: 2, px: 5, mx: 4 }}>Assign</Button>
      </Box>
      {serverError.non_field_errors ? <Alert severity='error'>{serverError.non_field_errors[0]}</Alert> : ''}
    </Box>
    </Modal>
      </>
    );
  }
// };

export default AllHosts;
