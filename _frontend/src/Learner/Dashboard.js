import { Button, CssBaseline, Grid, Link, Typography } from "@mui/material"
import { useDispatch } from "react-redux"
import { NavLink, useNavigate } from "react-router-dom"
import { unSetUserToken } from "../features/authSlice"
import { getToken, removeToken } from "../services/LocalStorageService"
import ChangePassword from "../pages/auth/ChangePassword"
import { useGetLoggedUserQuery } from "../services/userAuthApi"
import { useEffect, useState } from "react"
import { setUserInfo, unsetUserInfo } from "../features/userSlice"
import Sidebar from "../Learner/Sidebar"
import Popup from "../pages/auth/Popup"
import Welcome from "./Welcome"
const Dashboard = () => {
    const handleLogout = () => {
        dispatch(unsetUserInfo({ name: "", email: "" }))
        dispatch(unSetUserToken({ access_token: null }))
        removeToken()
        navigate("/login") 
    }
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { access_token } = getToken()
    const { data, isSuccess } = useGetLoggedUserQuery(access_token)

    const [userData, setUserData] = useState({
        email: "",
        name: "",
    })
    console.log(data)

    // Store User Data in Local State
    useEffect(() => {
        if (data && isSuccess) {
            setUserData({
                email: data.email,
                name: data.name,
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
                })
            )
        }
    }, [data, isSuccess, dispatch])

    return (
        <>
            <CssBaseline />
            <Grid container mt={8}>
                <Grid item sm={3}>
                    <Sidebar mt={4} />
                    <Grid item sm={2.3}>
                    <Popup mt={4} />
                    </Grid>
                </Grid>
                <Grid item sm={6}>
                    <Welcome/>
                    <ChangePassword />
                </Grid>
                <Grid
                    item
                    sm={3}
                    sx={{ backgroundColor: "gray", p: 5, color: "white" }}
                >
                    <h1>Learner's Dashboard</h1>
                    <Typography variant="h5">
                        Email: {userData.email}
                    </Typography>
                    <Typography variant="h6">Name: {userData.name}</Typography>
                    <Button
                        variant="contained"
                        color="warning"
                        size="large"
                        onClick={handleLogout}
                        sx={{ mt: 8 }}
                    >
                        Logout
                    </Button>
                    
                    <Button
                        variant="contained"
                        size="large"
                        sx={{ mt: 8 }}
                        component={NavLink}
                        to="/learner/profileDetails"
                    >
                        Profile
                    </Button>
                </Grid>
                
            </Grid>
        </>
    )
}

export default Dashboard
{/* <Link to='/profileDetails'>Profile</Link> */}