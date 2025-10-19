import * as React from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import Navbar from './Navbar';
import { NavLink, Outlet, useLocation } from "react-router-dom";


const Layout = () => {
  const location = useLocation();

  // Map route paths to tab values
  const routeToValue = {
    '/deposit': '1',
    '/withdraw': '2',
    '/transactions': '3',
    '/checkbalance': '4'
  };

  // Set tab value based on current route
  const currentTab = routeToValue[location.pathname.toLowerCase()] || '1';

  return (
    <>
      <Navbar />
      <Box sx={{ width: '100%', typography: 'body1', mt: { xs: 3, sm: 5 } }}>
        <TabContext value={currentTab}>

          {/* Tabs Container */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              borderBottom: 1,
              borderColor: 'divider',
            }}
          >
            <TabList
              aria-label="bank operations tabs"
              sx={{
                display: 'flex',
                justifyContent: 'center',
                flexWrap: 'wrap',
                '& .MuiTab-root': {
                  textTransform: 'capitalize',
                  fontSize: { xs: 12, sm: 14, md: 16 },
                  width: { xs: 100, sm: 120, md: 200 },
                  py: { xs: 1, sm: 2 },
                  fontWeight: 700,
                  opacity: 0.6,
                  transition: 'all 0.3s',
                },
                '& .Mui-selected': {
                  opacity: 1,
                  borderBottom: '3px solid #1E3A8A',
                },
              }}
            >
              <Tab
                label="Deposit"
                value="1"
                component={NavLink}
                to="/deposit"
              />
              <Tab
                label="Withdraw"
                value="2"
                component={NavLink}
                to="/withdraw"
              />
              <Tab
                label="Transaction History"
                value="3"
                component={NavLink}
                to="/transactions"
              />
              <Tab
                label="Check Balance"
                value="4"
                component={NavLink}
                to="/checkbalance"
              />
            </TabList>
          </Box>

          {/* Outlet renders the selected section */}
          <Box sx={{ mt: 3 }}>
            <Outlet />
          </Box>

        </TabContext>
      </Box>
    </>
  );
};

export default Layout;
