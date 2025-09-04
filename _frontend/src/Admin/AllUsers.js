import React, { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
    useGetAllUsersQuery,
    useGetLoggedUserQuery,
} from "../services/userAuthApi"
import { getToken } from "../services/LocalStorageService"
import {
    List,
    Grid,
    ListItem,
    Divider,
    ListItemText,
    ListItemAvatar,
    Avatar,
    Typography,
    Skeleton,
    Stack,
} from "@mui/material"
import { setUserInfo } from "../features/userSlice"
import { useDispatch } from "react-redux"
import { useUserContext } from "../context/adminContext"

const AllUsers = () => {
    const { isLoading, isError, users } = useUserContext()
    console.log(isLoading)
    console.log(isError)
    console.log(users)
    // console.log( activeUsers, verifiedUsers)
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { access_token } = getToken()

    if (isLoading) {
        ;<Stack spacing={1}>
            <h1 mt={10}>Loading</h1>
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
            <Grid container>
                <Grid
                    item
                    sm={7}
                    mx={4}
                    sx={{ backgroundColor: "", p: 5, color: "white" }}
                >
                    <h1> All Users:</h1>
                    {users.map((curElem) => {
                        return (
                            <List
                                sx={{
                                    width: "100%",
                                    maxWidth: 360,
                                    bgcolor: "background.paper",
                                }}
                            >
                                <Link to={`/admin/selectedProfile/${curElem.id}`}>
                                    <ListItem
                                        key={curElem.id}
                                        alignItems="flex-start"
                                    >
                                        <ListItemAvatar>
                                            <Avatar
                                                alt="  Sharp"
                                                src={curElem.image}
                                            />
                                        </ListItemAvatar>
                                        <ListItemText
                                            primary={curElem.name}
                                            //  primary="{item.name}"
                                            secondary={
                                                <React.Fragment>
                                                    <Typography
                                                        sx={{
                                                            display: "inline",
                                                        }}
                                                        component="span"
                                                        variant="body2"
                                                        color="text.primary"
                                                    >
                                                        {curElem.email}
                                                    </Typography>
                                                    <Typography
                                                        sx={{
                                                            display: "inline",
                                                        }}
                                                        component="span"
                                                        variant="body2"
                                                        color="text.primary"
                                                    >
                                                        {curElem.name}
                                                    </Typography>
                                                    {/* {curElem.name} */}
                                                    {/* {" — I'll be in your neighborhood doing errands this…"}  */}
                                                </React.Fragment>
                                            }
                                        />
                                    </ListItem>
                                </Link>
                            </List>
                        )
                    })}
                </Grid>
            </Grid>
        </>
    )
}

export default AllUsers
