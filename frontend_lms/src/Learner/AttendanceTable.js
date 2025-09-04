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
import { useGetAttendanceQuery, useTrackAttendanceQuery } from '../services/attendanceApi'


const TABLE_HEAD = [
    { id: 'Date', label: 'Date', alignRight: false },
    { id: 'in_time', label: 'In Time', alignRight: false },
    { id: 'exit', label: 'Exit Time', alignRight: false },
    { id: 'total', label: 'Total Time', alignRight: false },
    // { id: 'role', label: 'Role', alignRight: false },
    // { id: 'companyName', label: 'CompanyName', alignRight: false },
    // { id: 'assignClient', label: 'ClientAssigned', alignRight: false },
    // { id: '' },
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

export default function AttendanceTable() {
  
  const [page, setPage] = useState(0);
  const [order, setOrder] = useState('asc');
  const [serverError, setServerError] = useState({});
  const [selected, setSelected] = useState([]);

  const [orderBy, setOrderBy] = useState('name');

  const [filterName, setFilterName] = useState('');
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const { accessToken } = getToken()
  const getAttendance = useGetAttendanceQuery(accessToken)
  const [attendance, setAttendance] = useState([])
  // console.log("🚀 ~ ColumnGroupingTable ~ attendance:", attendance)
  const [trackUserAttendance, setTrackAttendance] = useState({
    totalAttendance: "",
    totalWorkingDay: "",

  })
  const trackAttendance = useTrackAttendanceQuery(accessToken)
  console.log("🚀 ~ CalendarAttendance ~ trackAttendance:", trackAttendance.data)

  const emptyRows = page > 0 ? Math.max(0, (1 + page) * rowsPerPage - USERLIST.length) : 0;
  useEffect(() => {
    if (trackAttendance.data && trackAttendance.isSuccess) {
      setTrackAttendance({
        totalAttendance: trackAttendance.data.total_attendance,
        totalWorkingDay: trackAttendance.data.total_working_days,
      })
    }
  }, [trackAttendance.data, trackAttendance.isSuccess])
  useEffect(() => {
    if (getAttendance.data && getAttendance.isSuccess) {
        setAttendance(getAttendance.data)
    }
  }, [getAttendance.data, getAttendance.isSuccess])  


  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  /////////////////////////////////////////////////////////////////////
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

//   const handleChangePage = (event, newPage) => {
//     setPage(newPage);
//   };

//   const handleChangeRowsPerPage = (event) => {
//     setPage(0);
//     setRowsPerPage(parseInt(event.target.value, 10));
//   };

  const handleFilterByName = (event) => {
    setPage(0);
    setFilterName(event.target.value);
  };
  const handleCreateHost = () => {
    handleOpen();
  };

  return (
    <Paper sx={{ width: '100%' }}>
      <TableContainer sx={{ maxHeight: 440 }}>
      <Table>
            <UserListHead
            order={order}
            orderBy={orderBy}
            headLabel={TABLE_HEAD}
            rowCount={attendance.length}
            numSelected={selected.length}
            onRequestSort={handleRequestSort}
            onSelectAllClick={handleSelectAllClick}
            />
            <TableBody>
            {/* {filteredUsers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => { */}
            {attendance.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => {
                // const { id, name, role, status, company, avatarUrl, isVerified } = row;
                const {
                id, learner, date, exit_time, entry_time, total_time

                } = row;
                // const isActive = String(is_active);
                // const accountActivated = String(account_activated);
                const selectedUser = selected.indexOf(learner) !== -1;
                // if (is_admin) {
                // var role = 'Admin';
                // } else if (is_learner) {
                // var role = 'Learner';
                // } else if (is_host) {
                // var role = 'Host';
                // }
                return (
                // <TableRow hover key={id} tabIndex={-1} role="checkbox" selected={selectedUser}>
                <TableRow hover key={id} tabIndex={-1} selected={selectedUser}>
                    <TableCell padding="checkbox">
                    {/* <Checkbox checked={selectedUser} onChange={(event) => handleClick(event, name)} /> */}
                    </TableCell>

                    {/* <NavLink to={`http://${currentNetwork}/adminpage/hosts/${id}`}> */}
                    {/* <TableCell component="th" scope="row" padding="none">
                        <Stack direction="row" alignItems="center" spacing={2}>
                        <Avatar alt={name} src={image} />
                        <Typography variant="subtitle2" noWrap>
                            {name}
                        </Typography>
                        </Stack>
                    </TableCell> */}
                    {/* </NavLink> */}

                    <TableCell align="left">{date}</TableCell>

                    <TableCell align="left">{entry_time}</TableCell>
                    

                    {/* <TableCell align="left">{role}</TableCell> */}

                    <TableCell align="left">
                    {exit_time}
                    {/* <Label color={(accountActivated === 'banned' && 'error') || 'success'}>
                        {sentenceCase(accountActivated)}
                    </Label> */}
                    </TableCell>
                    {/* <TableCell align="left">{total_time.slice(0, 2)} hours, {total_time.slice(3,5)} mins</TableCell> */}
                    <TableCell align="left">{total_time} </TableCell>
                    {/* <TableCell align="left">
                    {client ? client.slice(3,23) :<Button onClick={(e) => handleClientOpen(e, id)}>Assign Client</Button>}
                    </TableCell> */}

                    {/* <TableCell align="right">
                    <IconButton size="large" color="inherit" onClick={handleOpenMenu}>
                        <Iconify icon={'eva:more-vertical-fill'} />
                    </IconButton>
                    </TableCell> */}
                </TableRow>
                );
            })}
            {emptyRows > 0 && (
                <TableRow style={{ height: 53 * emptyRows }}>
                <TableCell colSpan={6} />
                </TableRow>
            )}
            </TableBody>

            {getAttendance.isError && (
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
          {/* <TableBody>
            <TableRow>
              <TableCell rowSpan={3} />
              <TableCell align="center" colSpan={2}>Total Working days:</TableCell>
              <TableCell align="center" colSpan={2}>{trackUserAttendance.totalWorkingDay}</TableCell>
            </TableRow>
          </TableBody>
          <TableBody>
            <TableRow>
              <TableCell rowSpan={3} />
              <TableCell align="center" colSpan={2}>Total Attended:</TableCell>
              <TableCell align="center" colSpan={2}>{trackUserAttendance.totalAttendance}</TableCell>
            </TableRow>
          </TableBody> */}
          {/* <TableRow>
            <TableCell rowSpan={3} />
            <TableCell align="center" colSpan={2}>Subtotal</TableCell>
            <TableCell align="center" colSpan={2}>sdagf</TableCell>
          </TableRow> */}
          <TableRow></TableRow>
        </Table>
        {/* <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              <TableCell align="center" colSpan={2}>
                Country
              </TableCell>
              <TableCell align="center" colSpan={3}>
                Details
              </TableCell>
            </TableRow>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{ top: 57, minWidth: column.minWidth }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {attendance
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => {
                return (
                  <TableRow hover role="checkbox" tabIndex={-1} key={row.code}>
                    {columns.map((column) => {
                      const value = row[attendance.id];
                      return (
                        <TableCell key={column.id} align={column.align}>
                          {attendance.format && typeof value === 'number'
                            ? attendance.format(value)
                            : value}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
          </TableBody>
        </Table> */}
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[10, 25, 100]}
        component="div"
        count={attendance.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}
