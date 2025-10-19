import React, { useState } from "react";
import { toast,ToastContainer  } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import {
  TextField,
  MenuItem,
  Button,
  CircularProgress,
  Paper,
  Box,
  Typography,
  Alert,
  Fade
} from "@mui/material";
import { AccountBalance, Numbers, AttachMoney, Payment, Notes, CalendarToday } from "@mui/icons-material";
import { useDispatch } from "react-redux";

const Withdraw = () => {
  const [formData, setFormData] = useState({
    accountHolder: "",
    amount: "",
    withdrawMethod: "",
    remarks: "",
    date: new Date().toISOString().split('T')[0]
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const withdrawMethods = [
    { value: "Cash", icon: "💵" },
    { value: "Bank", icon: "🏦" },
    { value: "UPI", icon: "📱" },
    { value: "Cheque", icon: "✍️" }
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const dispatch=useDispatch()
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    setTimeout(() => {
      // const withdrawals = JSON.parse(localStorage.getItem("withdrawals")) || [];
      // withdrawals.push({ ...formData, id: Date.now() });
      // localStorage.setItem("withdrawals", JSON.stringify(withdrawals));

      dispatch({
        type:"withdraw",
        payload:{
          accountHolderName:formData.accountHolder,
          amount:formData.amount,
          withdrawMethod:formData.withdrawMethod,
          date:formData.date,
          remarks:formData.remarks
        }
      })

      setLoading(false);
      setSuccess(true);
      toast.success("Withdraw completed");
      setFormData({
        accountHolder: "",
        accountNumber: "",
        amount: "",
        withdrawMethod: "",
        remarks: "",
        date: new Date().toISOString().split('T')[0]
      });

      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  const inputFields = [
    { name: "accountHolder", label: "Account Holder Name", type: "text" },
    { name: "amount", label: "Amount", type: "number" },
    { name: "withdrawMethod", label: "Withdraw Method", type: "select" },
    { name: "date", label: "Date", type: "date" },
    { name: "remarks", label: "Remarks / Note", type: "multiline" }
  ];

  return (
    <Box className="max-w-4xl mx-auto mt-8 px-4">
      <Fade in timeout={800}>
        <Paper
          elevation={8}
          sx={{
            p: { xs: 3, sm: 6 },
            borderRadius: 4,
            background: "linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.2)"
          }}
        >
          {/* Heading */}
          <Box textAlign="center" mb={4}>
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
                fontSize: { xs: "20px", sm: "24px", md: "30px", lg: "36px" }
              }}
            >
              Withdraw Money
            </Typography>
            <Typography
              variant="subtitle1"
              color="text.secondary"
              sx={{
                fontSize: { xs: "12px", sm: "14px", md: "16px", lg: "18px" }
              }}
            >
              Secure and fast money withdrawal from your account
            </Typography>
          </Box>

          
          {/* Form */}
          <form onSubmit={handleSubmit}>
            <Box
              sx={{
                display: "grid",
                gap: 3,
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", lg: "1fr 1fr" }
              }}
            >
              {inputFields.map((field) => (
                <Box key={field.name} sx={{ position: "relative" }}>
                  <TextField
                    label={field.label}
                    name={field.name}
                    type={field.type}
                    value={formData[field.name]}
                    onChange={handleChange}
                    fullWidth
                    required={field.type !== "multiline"}
                    multiline={field.type === "multiline"}
                    rows={field.type === "multiline" ? 3 : 1}
                    select={field.type === "select"}
                    InputLabelProps={field.type === "date" ? { shrink: true } : {}}
                    sx={{
                      "& .MuiInputBase-input": {
                        fontSize: { xs: "12px", sm: "14px", md: "16px" }
                      },
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        transition: "all 0.3s ease",
                        "&:hover": { transform: "translateY(-1px)" },
                        "&.Mui-focused": { transform: "translateY(-1px)" }
                      }
                    }}
                  >
                    {field.type === "select" &&
                      withdrawMethods.map((method) => (
                        <MenuItem key={method.value} value={method.value}>
                         {method.icon} &nbsp; {method.value}
                        </MenuItem>
                      ))
                    }
                  </TextField>
                </Box>
              ))}
            </Box>

            {/* Submit Button */}
            <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={loading}
                startIcon={loading ? <CircularProgress size={20} sx={{ color: "white" }} /> : <AttachMoney />}
                sx={{
                  px: 6,
                  py: 1.5,
                  borderRadius: 3,
                 fontSize: { xs: "12px", sm: "14px", md: "15px", lg: "17px" },
                  fontWeight: "600",
                  background: "linear-gradient(45deg, #1976d2 30%, #21CBF3 90%)",
                  boxShadow: "0 4px 15px rgba(25, 118, 210, 0.3)",
                  transition: "all 0.3s ease",
                  "&:hover": { transform: "translateY(-2px)", boxShadow: "0 8px 25px rgba(25, 118, 210, 0.4)" },
                  "&:disabled": { transform: "none", boxShadow: "none" }
                }}
              >
                {loading ? "Processing..." : "Submit Withdrawal"}
              </Button>
            </Box>
          </form>
        </Paper>
      </Fade>
      <ToastContainer />
      
    </Box>
  );
};

export default Withdraw;
