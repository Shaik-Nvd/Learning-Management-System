import PropTypes from 'prop-types';
import { Outlet } from 'react-router-dom'


import Box from '@mui/material/Box';

// import { usePathname } from 'src/routes/hooks';
import { usePathname } from '../../routes/hooks';

import Footer from './footer';
import Header from './header';

// ----------------------------------------------------------------------

// export default function MainLayout({ children }) {
export default function MainLayout( ) {
  const pathname = usePathname();

  const homePage = pathname === '/';

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: 1 }}>
      <Header />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ...(!homePage && {
            pt: { xs: 8, md: 10 },
          }),
        }}
      >
        {/* {children} */}
        <Outlet />
      </Box>
      {/* <Outlet /> */}

      <Footer />
    </Box>
  );
}

MainLayout.propTypes = {
  children: PropTypes.node,
};
