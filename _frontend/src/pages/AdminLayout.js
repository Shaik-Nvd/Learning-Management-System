import { CssBaseline } from "@mui/material";
import { Outlet } from "react-router-dom";
 
import Footer from "../components/Footer"
import AdminSlidebar from "../Admin/AdminSlidebar"

const AdminLayout = () => {
  return <>
    <CssBaseline />
    <AdminSlidebar/>
    <Outlet />
    {/* <Footer/> */}
  </>;
};

export default AdminLayout;
