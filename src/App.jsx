import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from './Components/Layout';
import React, { Suspense, lazy } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Deposit = lazy(() => import('./Components/sections/Deposit'));
const Withdraw = lazy(() => import('./Components/sections/Withdraw'));
const Transactions = lazy(() => import('./Components/sections/Transactions'));
const CheckBalance = lazy(() => import('./Components/sections/CheckBalance'));

function App() {
  return (
    <>
      <BrowserRouter>
        <Suspense fallback={<div className="text-center mt-20">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Navigate to="/deposit" replace />} />
              <Route path="deposit" element={<Deposit />} />
              <Route path="withdraw" element={<Withdraw />} />
              <Route path="transactions" element={<Transactions />} />
              <Route path="checkbalance" element={<CheckBalance />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>

       <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </>
  );
}

export default App;
