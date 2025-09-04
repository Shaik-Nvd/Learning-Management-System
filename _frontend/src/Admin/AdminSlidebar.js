import {React, useState, useEffect} from 'react'
import { styled, useTheme, Theme, CSSObject } from "@mui/material/styles";
import MuiDrawer from "@mui/material/Drawer";
import MuiAppBar, { AppBarProps as MuiAppBarProps } from "@mui/material/AppBar";
import {Box, Toolbar, List, CssBaseline, Typography, Divider, IconButton, ListItem, ListItemButton, ListItemIcon, ListItemText, Button } from "@mui/material";
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import HowToRegIcon from '@mui/icons-material/HowToReg';
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { getToken, removeToken } from '../services/LocalStorageService'
import { useDispatch } from 'react-redux'
import { useGetLoggedUserQuery } from '../services/userAuthApi'
import { setUserInfo, unsetUserInfo } from '../features/userSlice'
import { unSetUserToken } from '../features/authSlice'

const drawerWidth = 240;
const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

interface AppBarProps extends MuiAppBarProps {
  open?: boolean;
}

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(["width", "margin"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  ...(open && {
    ...openedMixin(theme),
    "& .MuiDrawer-paper": openedMixin(theme),
  }),
  ...(!open && {
    ...closedMixin(theme),
    "& .MuiDrawer-paper": closedMixin(theme),
  }),
}));


const AdminSlidebar = () => {

  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { access_token } = getToken()
  // const { data, isSuccess } = useGetLoggedUserQuery(access_token)
  const handleLogout = () => {
    dispatch(unsetUserInfo({ name: "", email: "" }))
    dispatch(unSetUserToken({ access_token: null }))
    removeToken()
    navigate("/login") 
  }
  // const [userData, setUserData] = useState({
  //   email: "",
  //   name: "",
  // })

  // Store User Data in Local State
  // useEffect(() => {
  //   if (data && isSuccess) {
  //       setUserData({
  //           email: data.email,
  //           name: data.name,
  //       })
  //   }
  // }, [data, isSuccess])

    // Store User Data in Redux Store
  //   useEffect(() => {
  //     if (data && isSuccess) {
  //         dispatch(
  //             setUserInfo({
  //                 email: data.email,
  //                 name: data.name,
  //             })
  //         )
  //     }
  // }, [data, isSuccess, dispatch])
 

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };
 
  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar position="fixed" open={open}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={{
              marginRight: 5,
              ...(open && { display: "none" }),
            }}
          >
            <MenuIcon />
          </IconButton>
          <Link to="/admin/dashboard">
          <Typography variant="h6" noWrap component="div" style={{color: "white"}}>
            Admin Dashboard
          </Typography></Link>
        </Toolbar>
      </AppBar>
      <Drawer variant="permanent" open={open}>
        <DrawerHeader>
          <IconButton onClick={handleDrawerClose}>
            {theme.direction === "rtl" ? (
              <ChevronRightIcon />
            ) : (
              <ChevronLeftIcon />
            )}
          </IconButton>
        </DrawerHeader>
        <Divider />
        {/* <List>
          {["Inbox", "Starred", "Send email", "New Users"].map((text, index) => (
            <ListItem key={text} disablePadding sx={{ display: "block" }}>
              <ListItemButton
                sx={{
                  minHeight: 48,
                  justifyContent: open ? "initial" : "center",
                  px: 2.5,
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: open ? 3 : "auto",
                    justifyContent: "center",
                  }}
                >
                  {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                </ListItemIcon>
                <ListItemText primary={text} sx={{ opacity: open ? 1 : 0 }} />
              </ListItemButton>
            </ListItem>
          ))}
        </List> */}
        <List>
          <ListItem key="New Users" disablePadding sx={{ display: "block", mx:4}}>
          <ListItemButton sx={{ minHeight: 48, justifyContent: open ? "initial" : "center", px: 3, }}>
          <Link to="/admin/newUsers"><ListItemIcon sx={{minWidth: 0, mr: open ? 3 : "auto", justifyContent: "center",}}>
          <PersonAddIcon /><ListItemText primary="New Users" sx={{ opacity: open ? 1 : 0, px: open ? 2 : 0 }} />
            </ListItemIcon></Link>
          </ListItemButton>
          </ListItem>
          
          <ListItem key="All Users" disablePadding sx={{ display: "block", mx:3}}>
          <ListItemButton sx={{ minHeight: 48, justifyContent: open ? "initial" : "center", px: 3, }}>
          <Link to="/admin/allUsers"><ListItemIcon sx={{minWidth: 0, mr: open ? 3 : "auto", justifyContent: "center",}}>
            <PersonAddIcon /><ListItemText primary="All Users" sx={{ opacity: open ? 1 : 0, px: open ? 2 : 0 }} />
            </ListItemIcon></Link>
          </ListItemButton>
          </ListItem>
          
          <ListItem key="Verified Users" disablePadding sx={{ display: "block", mx:4}}>
          <ListItemButton sx={{ minHeight: 48, justifyContent: open ? "initial" : "center", px: 3, }}>
          <Link to="/admin/verifiedUsers"><ListItemIcon sx={{minWidth: 0, mr: open ? 3 : "auto", justifyContent: "center",}}>
            <HowToRegIcon /><ListItemText primary="Verified User" sx={{ opacity: open ? 1: 0, px: open ? 2 : 0 }} />
            </ListItemIcon></Link>
          </ListItemButton>
          </ListItem>

          <ListItem key="Deleted Users" disablePadding sx={{ display: "block", mx:4}}>
          <ListItemButton sx={{ minHeight: 48, justifyContent: open ? "initial" : "center", px: 3, }}>
          <Link to="/admin/deletedUsers"><ListItemIcon sx={{minWidth: 0, mr: open ? 3 : "auto", justifyContent: "center",}}>
            <HowToRegIcon /><ListItemText primary="Deleted User" sx={{ opacity: open ? 1: 0, px: open ? 2 : 0 }} />
            </ListItemIcon></Link>
          </ListItemButton>
          </ListItem>

          <ListItem key="Logout" disablePadding sx={{ display: "block", mx:4}}>
          <ListItemButton sx={{ minHeight: 48, justifyContent: open ? "initial" : "center", px: 2.5, }}>
            <ListItemIcon sx={{minWidth: 0, mr: open ? 3 : "auto", justifyContent: "center",}}>
            <Button variant='contained' color='warning' size='small' onClick={handleLogout}><LogoutRoundedIcon /><ListItemText primary="Logout" sx={{ opacity: open ? 2 : 0, px: open ? 2 : 0 }} /></Button>
            </ListItemIcon>
          </ListItemButton>
          </ListItem>
          
           
        </List>
        <Divider />
        <List>
          {["All mail", "Trash", "Spam"].map((text, index) => (
            <ListItem key={text} disablePadding sx={{ display: "block" }}>
              <ListItemButton
                sx={{
                  minHeight: 48,
                  justifyContent: open ? "initial" : "center",
                  px: 2.5,
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: open ? 3 : "auto",
                    justifyContent: "center",
                  }}
                >
                  {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                </ListItemIcon>
                <ListItemText primary={text} sx={{ opacity: open ? 1 : 0 }} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
      {/* <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <DrawerHeader />
        <Typography paragraph>
          Lorem ipsum dolor sit amet, dummy text....
        </Typography>
      </Box> */}
    </Box>
  );
}

export default AdminSlidebar