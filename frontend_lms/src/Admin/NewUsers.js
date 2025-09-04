/* eslint-disable */
import React, { useState, useEffect } from "react"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { Helmet } from 'react-helmet-async';
import { filter } from 'lodash';
import { sentenceCase } from 'change-case';
import { Card, Table, Stack, Paper, Avatar, Button, Popover, Checkbox, TableRow, MenuItem, TableBody, TableCell, Container, Typography, IconButton, TableContainer, TablePagination, Skeleton, Grid, List, ListItem, ListItemText, ListItemAvatar, CircularProgress, Alert,
  } from '@mui/material';
import { useDispatch, useSelector } from "react-redux"
import Iconify from '../components/iconify';
import Scrollbar from '../components/scrollbar';
import { getToken } from "../services/LocalStorageService"
// sections
import { UserListHead, UserListToolbar } from '../sections/@dashboard/user';
import { useGetAllUsersQuery } from "../services/userAuthApi"


const TABLE_HEAD = [
    { id: 'name', label: 'Name', alignRight: false },
    { id: 'phone', label: 'Phone', alignRight: false },
    { id: 'email', label: 'Email', alignRight: false },
    // { id: 'role', label: 'Role', alignRight: false },
    // { id: 'approved', label: 'Approved', alignRight: false },
    { id: 'role', label: 'Role', alignRight: false },
    { id: 'action', label: 'Action', alignRight: false },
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

const NewUsers = () => {
  const [newUsers, setNewUsers] = useState([])
  const {accessToken} = getToken()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [open, setOpen] = useState(null);
  const [page, setPage] = useState(0);
  const [order, setOrder] = useState('asc');
  const [selected, setSelected] = useState([]);
  const [orderBy, setOrderBy] = useState('name');
  const [filterName, setFilterName] = useState('');
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [error, setError] = useState({
    status: false,
    msg: "",
    type: ""
  })
  const getAllUsers = useGetAllUsersQuery(accessToken)
  useEffect(() => {
    if (getAllUsers.data && getAllUsers.isSuccess) {
      var newData = getAllUsers.data.filter((curElem) => {
        return curElem.account_activated === false;
        })
        setNewUsers(newData)
    }
  }, [getAllUsers.data, getAllUsers.isSuccess]) 

  const handleOpenMenu = (event) => {
    setOpen(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setOpen(null);
  };

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelecteds = newUsers.map((n) => n.name);
      setSelected(newSelecteds);
      return;
    }
    setSelected([]);
  };

  const handleClick = (event, learner) => {
    const selectedIndex = selected.indexOf(learner);
    let newSelected = [];
    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, learner);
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
  // const handleApprove = async (e, id) => {
  //   // const selectedIndex = selected.indexOf(id);

  //   // console.log(selectedIndex);
  //   const res = await approveRequest({data, accessToken})
  //   if (res.error){
  //     console.log(res.error.data.errors)
  //     setError({ status: true, msg: res.error.data.errors[0], type: 'error' })
  //   }
  //   if (res.data){
  //     console.log(res.data)
  //     setError({ status: true, msg: "Course Approved", type: 'success' })
  //     window.location.reload(); 
  //   }

  // };

  const emptyRows = page > 0 ? Math.max(0, (1 + page) * rowsPerPage - USERLIST.length) : 0;

  const filteredUsers = applySortFilter(newUsers, getComparator(order, orderBy), filterName);

  const isNotFound = !filteredUsers.length && !!filterName;

  if (getAllUsers.isLoading) {
      ;<Stack spacing={1}>
          <h1 className="mt-4">Loading</h1>
          {/* For variant="text", adjust the height via font-size */}
          <Skeleton variant="text" sx={{ fontSize: "1rem" }} />
          {/* For other variants, adjust the size with `width` and `height` */}
          <Skeleton variant="circular" width={40} height={40} />
          <Skeleton variant="rectangular" width={210} height={60} />
          <Skeleton variant="rounded" width={210} height={60} />
      </Stack>
  }

  return (
      <>
    <Helmet>
      <title> New Users | Y-Plan </title>
    </Helmet>

    <Container>
      <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
        <Typography variant="h4" gutterBottom>
          All Users:
        </Typography>
        {/* <Button variant="contained" startIcon={<Iconify icon="eva:plus-fill" />}>
          New User
        </Button>   */}
        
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
                rowCount={newUsers.length}
                numSelected={selected.length}
                onRequestSort={handleRequestSort}
                onSelectAllClick={handleSelectAllClick}
              />
              <TableBody>
                {/* {filteredUsers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => { */}
                {newUsers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => {
                  // const { id, name, role, status, company, avatarUrl, isVerified } = row;
                  // eslint-disable-next-line
                  const { id, name, email, image, phone, is_active, phone_verified, email_verified, is_learner, account_activated } = row;
                  // console.log("approval", id, approved, learner, course)
                  
                  const isActive = "error"
                  const selectedUser = selected.indexOf(newUsers) !== -1;
                  if (phone_verified && email_verified){
                      var authenticated = "Verified"
                  }else{
                      var authenticated = "Not Verified"
                  }

                  return (
                    <TableRow hover key={id} tabIndex={-1} role="checkbox" selected={selectedUser}>
                      <TableCell padding="checkbox">
                        <Checkbox checked={selectedUser} onChange={(event) => handleClick(event, name)} />
                      </TableCell>

                      <NavLink to={`/adminpage/selectedProfile/${id}`}>
                    <TableCell component="th" scope="row" padding="none">
                      <Stack direction="row" alignItems="center" spacing={2}>
                        <Avatar alt={name} src={image} />
                        <Typography variant="subtitle2" noWrap>
                          {name}
                        </Typography>
                      </Stack>
                    </TableCell></NavLink>
                    <TableCell align="left">{phone}</TableCell>
                      
                      <TableCell align="left">{email}</TableCell>
                      <TableCell align="left">{authenticated}</TableCell>
                      
                      {/* <TableCell align="left">{learner}</TableCell> */}
        {/* // eslint-disable-next-line */}
                      {/* <TableCell align="left">{approved ? 'Yes' : 'No'}</TableCell> */}
                      {/* <TableCell align="left">{approved ? 'Yes' : 'No'}</TableCell> */}

                      {/* <TableCell align="left">
                        <Label color={(isActive === 'banned' && 'error') || 'success'}>{sentenceCase("NotApproved")}</Label>
                      </TableCell> */}

                      <TableCell align="left">
                        {/* <IconButton size="large" color="inherit" onClick={handleOpenMenu}>
                          <Iconify icon={'eva:more-vertical-fill'} />
                        </IconButton> */}
                          {/* <Button variant="contained"  onClick={(e) => handleApprove(e, id)}>Approve</Button> */}
                          <Button variant="contained" component={NavLink} to={`/adminpage/selectedProfile/${id}`} color="info" size="small" >Details</Button>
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
            {error.status ? <Alert severity={error.type}>{error.msg}</Alert> : ''}


              {getAllUsers.isError && (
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
                          <strong>&quot;New Users&quot;</strong>.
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
          count={newUsers.length}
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
      <MenuItem >
        <Iconify icon={'eva:edit-fill'} sx={{ mr: 2 }} />
        <Button >Approve</Button>
      </MenuItem>

      <MenuItem sx={{ color: 'error.main' }}>
        <Iconify icon={'eva:trash-2-outline'} sx={{ mr: 2 }} />
        Delete
      </MenuItem>
    </Popover>
  </>

  )
}

export default NewUsers

// import React from "react"
// import {List, Grid, ListItem, Divider, ListItemText, ListItemAvatar, Avatar, Typography, Skeleton, Stack, Button,} from "@mui/material"
// import { Link, NavLink } from "react-router-dom"
// import { useSelector } from "react-redux"

// const NewUsers = () => {
//     return (
//         <>
//             <Grid container>
//                 <Grid
//                     item
//                     sm={7}
//                     mx={4}
//                     sx={{ backgroundColor: "", p: 5, color: "white" }}
//                 >
//                     <h1> All Users:</h1>

//                     <List
//                         sx={{
//                             width: "100%",
//                             maxWidth: 360,
//                             bgcolor: "background.paper",
//                         }}
//                     >
//                         {newUsers.map((curElem) => {
//                             return (
//                                 <Link to={`/adminpage/selectedProfile/${curElem.id}`}>
//                                     <ListItem
//                                         key={curElem.id}
//                                         alignItems="flex-start"
//                                     >
//                                         <ListItemAvatar>
//                                             <Avatar
//                                                 alt="  Sharp"
//                                                 src={curElem.image}
//                                             />
//                                         </ListItemAvatar>
//                                         <ListItemText
//                                             primary={curElem.name}

//                                             secondary={
//                                                 <React.Fragment>
//                                                     <Typography
//                                                         sx={{
//                                                             display: "inline",
//                                                         }}
//                                                         component="span"
//                                                         variant="body2"
//                                                         color="text.primary"
//                                                     >
//                                                         {curElem.email}
//                                                     </Typography>
//                                                     <Typography
//                                                         sx={{
//                                                             display: "inline",
//                                                         }}
//                                                         component="span"
//                                                         variant="body2"
//                                                         color="text.primary"
//                                                     >
//                                                         {curElem.name}
//                                                     </Typography>
//                                                     {/* {curElem.name} */}
//                                                     {/* {" — I'll be in your neighborhood doing errands this…"}  */}
//                                                 </React.Fragment>
//                                             }
//                                         />
//                                         <Button
//                                             variant="contained"
//                                             component={NavLink}
//                                             to={`/adminpage/selectedProfile/${curElem.id}`}
//                                             color="warning"
//                                             size="large"
//                                             sx={{ mt: 8 }}
//                                         >
//                                             Verify
//                                         </Button>
//                                     </ListItem>
//                                 </Link>
//                             )
//                         })}
//                     </List>
//                 </Grid>
//             </Grid>
//         </>
//     )
// }

// export default NewUsers
