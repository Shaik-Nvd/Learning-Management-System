import React from 'react';
import { styled, useTheme, Theme, CSSObject } from "@mui/material/styles";
import MuiDrawer from "@mui/material/Drawer";
import MuiAppBar, { AppBarProps as MuiAppBarProps } from "@mui/material/AppBar";
import { Box, Toolbar, List, CssBaseline, Typography, Divider, IconButton, ListItem, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { makeStyles } from '@mui/styles';
import { AccountCircle, PostAdd, Assignment, Assessment, Schedule, CheckCircle } from '@mui/icons-material';
import { NavLink } from 'react-router-dom';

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

const useStyles = makeStyles((theme) => ({
  drawer: {
    width: drawerWidth,
    flexShrink: 0,
  },
  drawerPaper: {
    width: drawerWidth,
    backgroundColor: '#f5f5f5',
  },
  drawerContainer: {
    overflow: 'auto',
  },
  listItem: {
    '&:hover': {
      backgroundColor: '#e0e0e0',
      color: '#fff',
    },
  },
  listItemText: {
    fontWeight: 'bold',
    color: '#333333',
  },
  listItemIcon: {
    color: '#666666',
  },
  activeListItem: {
    backgroundColor: '#3f51b5',
    color: '#fff',
    '&:hover': {
      backgroundColor: '#3f51b5',
    },
  },
  activeListItemText: {
    fontWeight: 'bold',
  },
}));

const Hostbar = () => {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const classes = useStyles();

  const markAttendance = (event) => {
    console.log('Attendance marked for:', event.target.innerText);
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
          <Typography variant="h6" noWrap component="div">
            Welcome to Host Dashboard
          </Typography>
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
        <List>
        <NavLink to = "/host/hostProfile"><ListItem button className={classes.listItem}>
            <ListItemIcon className={classes.listItemIcon}>
              <AccountCircle />
            </ListItemIcon>
            <ListItemText primary="Profile" className={classes.listItemText} />
          </ListItem></NavLink>
          <ListItem button className={`${classes.listItem} ${classes.activeListItem}`}>
            <ListItemIcon className={classes.listItemIcon}>
              <PostAdd />
            </ListItemIcon>
            <ListItemText primary="Learner Learnerships" className={`${classes.listItemText} ${classes.activeListItemText}`} />
          </ListItem>
          <NavLink to = "/host/applicationManagement"><ListItem button className={classes.listItem}>
            <ListItemIcon className={classes.listItemIcon}>
              <Assignment />
            </ListItemIcon>
            <ListItemText primary="Applicant Management" className={classes.listItemText} />
          </ListItem></NavLink>
          <ListItem button className={classes.listItem}>
            <ListItemIcon className={classes.listItemIcon}>
              <Assessment />
            </ListItemIcon>
            <ListItemText primary="Monitoring and Evaluation" className={classes.listItemText} />
          </ListItem>
          <NavLink to = "/host/attendance"><ListItem button className={classes.listItem}>
            <ListItemIcon className={classes.listItemIcon}>
              <Schedule />
            </ListItemIcon>
            <ListItemText primary="Attendance" className={classes.listItemText} />
          </ListItem></NavLink>
        </List>
        <Divider />
        <List>
        <NavLink to = "/host/attendanceMark"><ListItem button className={classes.listItem} onClick={markAttendance}>
            <ListItemIcon className={classes.listItemIcon}>
              <CheckCircle />
            </ListItemIcon>
            <ListItemText primary="Attendance Management" className={classes.listItemText} />
          </ListItem></NavLink>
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
};

export default Hostbar;
