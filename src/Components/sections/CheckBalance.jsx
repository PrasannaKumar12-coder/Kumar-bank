import React, { useEffect, useState } from "react";
import { Box, Paper, Typography, Fade, Button } from "@mui/material";
import { AccountBalanceWallet, Refresh } from "@mui/icons-material";

const CheckBalance = () => {
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);

  const calculateBalance = () => {
    const deposits = JSON.parse(localStorage.getItem("deposits")) || [];
    const withdrawals = JSON.parse(localStorage.getItem("withdraws")) || [];

    const totalDeposits = deposits.reduce(
      (acc, d) => acc + Number(d.depositAmount || 0),
      0
    );
    const totalWithdrawals = withdrawals.reduce(
      (acc, w) => acc + Number(w.amount || 0),
      0
    );

    return totalDeposits - totalWithdrawals;
  };

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setBalance(calculateBalance());
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setBalance(calculateBalance());
      setLoading(false);
    }, 500);
  };

  return (
    <Box
      sx={{
        maxWidth: { xs: "94vw", sm: "720px", md: "960px", lg: "1100px" },
        mx: "auto",
        mt: { xs: 4, sm: 6, md: 8 },
        px: { xs: 2, sm: 4, md: 4 },
      }}
    >
      <Fade in timeout={800}>
        <Paper
          elevation={8}
          sx={{
            p: { xs: 3, sm: 5, md: 6 },
            borderRadius: 4,
            textAlign: "center",
            background: "linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)",
            boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: { xs: 1.5, sm: 2.5 },
          }}
        >
          <AccountBalanceWallet
            sx={{
              fontSize: { xs: 36, sm: 48, md: 60 },
              color: "#1976d2",
              mb: { xs: 1, sm: 2 },
            }}
          />
          
          <Typography
                    variant="h3"
                    component="h1"
                    fontWeight="700"
                    gutterBottom
                    sx={{
                      background: "linear-gradient(45deg, #1976d2 30%, #21CBF3 90%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      fontWeight: "bold",
                      fontSize: { xs: "20px", sm: "24px", md: "30px", lg: "36px" }, // responsive font size
                    }}
                  >
                    Check Balance
                  </Typography>
          <Typography
            variant="h5"
            sx={{
              fontSize: { xs: "18px", sm: "20px", md: "24px", lg: "28px" },
              color: "#1976d2",
              fontWeight: "600",
            }}
          >
            {loading ? "Loading..." : `₹ ${balance.toLocaleString()}`}
          </Typography>

          <Button
            variant="contained"
            startIcon={<Refresh />}
            onClick={handleRefresh}
            disabled={loading}
            sx={{
              mt: { xs: 3, sm: 4 },
              px: { xs: 2, sm: 6 },
              py: { xs: 1.25, sm: 1.5 },
              borderRadius: 3,
              fontSize: { xs: "14px", sm: "16px", md: "18px" },
              background: "linear-gradient(45deg, #1976d2 30%, #21CBF3 90%)",
              boxShadow: "0 4px 15px rgba(25, 118, 210, 0.3)",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: "0 8px 25px rgba(25, 118, 210, 0.4)",
              },
              width: { xs: "100%", sm: "auto" }, // full width on mobile, auto on larger screens
            }}
          >
            Refresh Balance
          </Button>
        </Paper>
      </Fade>
    </Box>
  );
};

export default CheckBalance;