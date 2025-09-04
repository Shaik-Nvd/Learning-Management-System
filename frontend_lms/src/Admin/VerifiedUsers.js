import React from "react"
import { useUserContext } from "../context/adminContext"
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
import { Link } from "react-router-dom"

const VerifiedUsers = () => {
    const { isLoading, isError, verifiedUsers } = useUserContext()
    // var url = `/admin/selectedProfile/${curElem.id}`
    // console.log("Verified", verifiedUsers)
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
                    {verifiedUsers.map((curElem) => {
                        return ( 
                            <List
                                sx={{
                                    width: "100%",
                                    maxWidth: 360,
                                    bgcolor: "background.paper",
                                }}
                            >
                                {/* <Link to="/admin/selectedProfile/${curElem.id}"> */}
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

export default VerifiedUsers
