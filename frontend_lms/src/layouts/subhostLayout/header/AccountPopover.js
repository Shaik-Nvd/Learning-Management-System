/* eslint-disable */
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'

// @mui
import { alpha } from '@mui/material/styles';
import { Box, Divider, Typography, Stack, MenuItem, Avatar, IconButton, Popover } from '@mui/material';
// mocks_
import { useDispatch } from 'react-redux'
import account from '../../../_mock/account';
import { setUserInfo, unsetUserInfo } from '../../../features/userSlice'
import { unSetUserToken } from '../../../features/authSlice'
import { getToken, removeToken } from '../../../services/LocalStorageService'
import { useGetLoggedUserQuery } from '../../../services/userAuthApi'
import currentServer from '../../../_mock/server'

// ----------------------------------------------------------------------

const MENU_OPTIONS = [
  {
    label: 'Home',
    icon: 'eva:home-fill',
  },
  {
    label: 'Profile',
    icon: 'eva:person-fill',
  },
  {
    label: 'Settings',
    icon: 'eva:settings-2-fill',
  },
];

// ----------------------------------------------------------------------

export default function AccountPopover() {
  const [open, setOpen] = useState(null);
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const {accessToken} = getToken()
  const { data, isSuccess } = useGetLoggedUserQuery(accessToken)
  const [userData, setUserData] = useState({
    email: "",
    name: "", 
    phone: "",
    image: "",
})
// Store User Data in Local State
useEffect(() => {
  if (data && isSuccess) {
      setUserData({
          email: data.email,
          name: data.name,
          phone: data.phone,
          image: data.image,
      })
  }
}, [data, isSuccess])

// Store User Data in Redux Store
useEffect(() => {
  if (data && isSuccess) {
      dispatch(
          setUserInfo({
              email: data.email,
              name: data.name,
              phone: data.phone,
              image: data.image,
          })
      )
  }
}, [data, isSuccess, dispatch])
  const handleOpen = (event) => {
    setOpen(event.currentTarget);
  };

  const navigateProfile = () => {
    navigate("/subhost/subhostProfile")
    setOpen(null);
  };

  const handleClose = () => {
    setOpen(null);
  };

  const handleSetting = () => {
    navigate("/subhost/setting")
    setOpen(null);
  };
  const handleLogout = () => {
    dispatch(unsetUserInfo({ name: "", email: "", phone: "", image: "", }))
    dispatch(unSetUserToken({ accessToken: null }))
    removeToken()
    navigate("/") 
  }

  return (
    <>
      <IconButton
        onClick={handleOpen}
        sx={{
          p: 0,
          ...(open && {
            '&:before': {
              zIndex: 1,
              content: "''",
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              position: 'absolute',
              bgcolor: (theme) => alpha(theme.palette.grey[900], 0.8),
            },
          }),
        }}
      >
        {/* <Avatar src={`${currentServer}/${userData.image}`} alt="photoURL" /> */}
        <Avatar src={`${userData.image}`} alt="photoURL" />
      </IconButton>

      <Popover
        open={Boolean(open)}
        anchorEl={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{
          sx: {
            p: 0,
            mt: 1.5,
            ml: 0.75,
            width: 180,
            '& .MuiMenuItem-root': {
              typography: 'body2',
              borderRadius: 0.75,
            },
          },
        }}
      >
        <Box sx={{ my: 1.5, px: 2.5 }}>
          <Typography variant="subtitle2" noWrap>
          {userData.name}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }} noWrap>
          {userData.email}
            {/* {account.email} */}
          </Typography>
        </Box>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <Stack sx={{ p: 1 }}>
          {/* {MENU_OPTIONS.map((option) => (
            <MenuItem key={option.label} onClick={handleClose}>
              {option.label}
            </MenuItem>
          ))} */}
          <MenuItem key={1} onClick={handleClose}>
              Home
            </MenuItem>
            <MenuItem key={2} onClick={navigateProfile}>
              Profile
            </MenuItem>
            <MenuItem key={3} onClick={handleSetting}>
              Settings
            </MenuItem>
        </Stack>

        <Divider sx={{ borderStyle: 'dashed' }} />

        <MenuItem onClick={handleLogout} sx={{ m: 1 }}>
          Logout
        </MenuItem>
      </Popover>
    </>
  );
}
