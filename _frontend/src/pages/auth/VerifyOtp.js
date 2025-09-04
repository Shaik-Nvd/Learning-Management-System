import React, {useState} from "react";
import CloseIcon from "@mui/icons-material/Close";
import registerbg from "../../assets/Registerotp.png"
import { NavLink } from "react-router-dom";
import {
    CircularProgress,
    Typography,
    TextField,
    Button,
    Box,
    Alert,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
  } from "@mui/material";

const VerifyOtp = ({cancelOTP}) => {
    const [otp_error, setOtpError] = useState(false);
    const [phone_otp, setPhoneOtp] = useState("");
    const [email_otp, setEmailOtp] = useState("");
    const handleOtp = (e) => {
        e.preventDefault()
    }



  return (
    <div class="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="exampleModalLabel">New message</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        <form>
          <div class="mb-3">
            <label for="recipient-name" class="col-form-label">Recipient:</label>
            <input type="text" class="form-control" id="recipient-name" />
          </div>
          <div class="mb-3">
            <label for="message-text" class="col-form-label">Message:</label>
            <textarea class="form-control" id="message-text"></textarea>
          </div>
        </form>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        <button type="button" class="btn btn-primary">Send message</button>
      </div>
    </div>
  </div>
</div>

  );
};

export default VerifyOtp;


// <div className="relative bg-black/70 w-[100vw] h-[100vh]  z-30 flex justify-center items-center animate-slowfade overflow-scroll my-auto">
    //   <div
    //     className=" relative rounded-xl py-20 px-5 sm:px-10 mt-[30rem] w-[360px] sm:w-fit bottom-40"
    //     style={{
    //       backgroundImage: `url(${registerbg})`,
    //       backgroundSize: "cover",
    //       backgroundColor: "blur",
    //     }}
    //   >
    //     <button
    //       className="absolute right-0 top-0 hover:border border-brown hover:bg-white rounded-full m-2 transition"
    //       onClick={cancelOTP}
    //     >
    //       <CloseIcon className="text-4xl text-brown text-center  " />
    //     </button>
    //     <h1 className="font-roboto text-white text-4xl my-5 text-center">
    //       Register
    //     </h1>

    //     {/* Otp field */}
    //     {/* <div className={`${isOpen ? "block" : "hidden"}`}> */}
    //     <div id="otpField" style={{ display: "none" }}>
    //       <Box
    //         component="form"
    //         noValidate
    //         sx={{ mt: 1 }}
    //         id="otp-form"
    //         onSubmit={handleOtp}
    //       >
    //         <TextField
    //           className="border-brown"
    //           margin="normal"
    //           required
    //           fullWidth
    //           id="phone_otp"
    //           name="phone_otp"
    //           type="phone_otp"
    //           label="Type OTP code here..."
    //           onChange={(phone_otp) => {
    //             setPhoneOtp(phone_otp);
    //           }}
    //         />
    //         {otp_error && (
    //           <p className="text-red">This field cannot be empty</p>
    //         )}

    //         <TextField
    //           className="border-brown"
    //           margin="normal"
    //           required
    //           fullWidth
    //           id="email_otp"
    //           name="email_otp"
    //           type="email_otp"
    //           label="Type OTP code here..."
    //           onChange={(email_otp) => {
    //             setEmailOtp(email_otp);
    //           }}
    //         />
    //         {otp_error && (
    //           <p className="text-red">This field cannot be empty</p>
    //         )}

    //         <Box textAlign="center">
    //           <div className="flex">
    //             <NavLink
    //               className="rounded text-bold"
    //               sx={{ mt: 3, mb: 2, px: 5 }}
    //               // style={{ backgroundColor: "#876156" }}
    //             >
    //               Resend
    //             </NavLink>
    //             <Button
    //               type="submit"
    //               variant="contained"
    //               sx={{ mt: 3, mb: 2, px: 5, mx: 5 }}
    //               style={{ backgroundColor: "#876156" }}
    //               // onClick={handleOtp}
    //               // onSubmit={!code_number && <p className="text-red">This field cannot be empty</p>}
    //             >
    //               Login
    //             </Button>
    //           </div>
    //         </Box>
    //       </Box>
    //     </div>
    //   </div>
    // </div>