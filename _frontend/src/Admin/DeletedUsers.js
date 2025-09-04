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
    Button,
} from "@mui/material"
import { Link, NavLink } from "react-router-dom"

const DeletedUsers = () => {
    const { isLoading, isError, deletedUsers } = useUserContext()
    console.log("deleted", DeletedUsers)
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

                    <List
                        sx={{
                            width: "100%",
                            maxWidth: 360,
                            bgcolor: "background.paper",
                        }}
                    >
                        {deletedUsers.map((curElem) => { //for curElem in deletedUsers
                            return (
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
                                        {/* <Button
                                            variant="contained"
                                            component={NavLink}
                                            to={`/admin/selectedProfile/${curElem.id}`}
                                            color="warning"
                                            size="large"
                                            sx={{ mt: 8 }}
                                        >
                                            Verify
                                        </Button> */}
                                    </ListItem>
                                </Link>
                            )
                        })}
                    </List>
                </Grid>
            </Grid>
        </>
    )
}

export default DeletedUsers;
