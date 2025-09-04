import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

// Define a service using a base URL and expected endpoints
export const userAuthApi = createApi({
    reducerPath: "userAuthApi",
    baseQuery: fetchBaseQuery({ baseUrl: "http://127.0.0.1:8000/api/user/" }),
    endpoints: (builder) => ({
        registerUser: builder.mutation({
            query: (user) => {
                return {
                    url: "register/",
                    method: "POST",
                    body: user,
                    headers: {
                        "Content-type": "application/json",
                    },
                }
            },
        }),
        // http://127.0.0.1:8000/api/user/verifyOTP/
        verifyOTP: builder.mutation({
            query: (otp) => {
                return {
                    url: "verifyOTP/",
                    method: "POST",
                    body: otp,
                    headers: {
                        "Content-type": "application/json",
                    },
                }
            },
        }),
        loginUser: builder.mutation({
            query: (user) => {
                return {
                    url: "login/",
                    method: "POST",
                    body: user,
                    headers: {
                        "Content-type": "application/json",
                    },
                }
            },
        }),
        hostLogin: builder.mutation({
            query: (user) => {
                return {
                    url: "hostLogin/",
                    method: "POST",
                    body: user,
                    headers: {
                        "Content-type": "application/json",
                    },
                }
            },
        }),
        adminLogin: builder.mutation({
            query: (user) => {
                return {
                    url: "adminLogin/", 
                    method: "POST",
                    body: user,
                    headers: {
                        "Content-type": "application/json",
                    },
                }
            },
        }),
        profileDetails: builder.mutation({
            query: ({ data, access_token }) => {
            // query: ({ actualData }) => {
                return {
                    url: "profileDetails/",
                    method: "POST",
                    body: data,
                    headers: {
                        // "Content-type": "application/json",
                        // 'Content-type': 'multipart/form-data',
                        authorization: `Bearer ${access_token}`,
                    },
                }
            },
        }),
        getLoggedUser: builder.query({
            query: (access_token) => {
                return {
                    url: "profile/",
                    method: "GET",
                    headers: {
                        authorization: `Bearer ${access_token}`,
                    },
                }
            },
        }),
        getHostProfile: builder.query({ // pending
            query: (access_token) => {
                return {
                    url: "hostProfile/",
                    method: "GET",
                    headers: {
                        authorization: `Bearer ${access_token}`,
                    },
                }
            },
        }),
        getAdminProfile: builder.query({ // pending
            query: (access_token) => {
                return {
                    url: "adminProfile/",
                    method: "GET",
                    headers: {
                        authorization: `Bearer ${access_token}`,
                    },
                }
            },
        }),
        changeUserPassword: builder.mutation({
            query: ({ actualData, access_token }) => {
                return {
                    url: "changepassword/",
                    method: "POST",
                    body: actualData,
                    headers: {
                        authorization: `Bearer ${access_token}`,
                    },
                }
            },
        }),
        sendPasswordResetEmail: builder.mutation({
            query: (user) => {
                return {
                    url: "send-reset-password-email/",
                    method: "POST",
                    body: user,
                    headers: {
                        "Content-type": "application/json",
                    },
                }
            },
        }),
        resetPassword: builder.mutation({
            query: ({ actualData, id, token }) => {
                return {
                    url: `/reset-password/${id}/${token}/`,
                    method: "POST",
                    body: actualData,
                    headers: {
                        "Content-type": "application/json",
                    },
                }
            },
        }),
        ////////////////////////////////
        // These two should be shifted to ................
        getUserDetails: builder.query({
            query: ({ id, access_token}) => {
                return {
                    url: `userDetail/${id}`,
                    method: 'GET',
                    headers:{
                        "Content-Type": "application/json", 
                        authorization: `Bearer ${access_token}`,
                    }
                }
            }
        }),
        getAllUsers: builder.query({
            query:  (access_token)=> {
                return {
                    url: "apiadmin/account/user/",
                    method: "GET",
                    headers: {
                        authorization: `Bearer ${access_token}`,
                    },
                }
            },
        }),
        getAllProfile: builder.query({
            query:  (access_token) => {
                return {
                    url: "apiadmin/account/profiledetails/",
                    method: "GET",
                    headers: {
                        authorization: `Bearer ${access_token}`,
                    },
                }
            },
        }),
        notifyUser: builder.mutation({
            query: ({actualData, access_token})=> {
                return {
                    url: "notifyUser/",
                    method: "POST",
                    body: actualData,
                    headers: {
                        "Content-type": "application/json",
                        authorization: `Bearer ${access_token}`,
                    },
                }
            }
        })
    }),
})

export const {
    useRegisterUserMutation,
    useLoginUserMutation,
    useProfileDetailsMutation,
    useGetLoggedUserQuery,
    useChangeUserPasswordMutation,
    useSendPasswordResetEmailMutation,
    useResetPasswordMutation,
    useVerifyOTPMutation,
    useHostLoginMutation,
    useAdminLoginMutation,
    useGetAllUsersQuery,
    useGetAllProfileQuery,
    useNotifyUserMutation
} = userAuthApi
