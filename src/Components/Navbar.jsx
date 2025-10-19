import * as React from "react";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Tooltip from "@mui/material/Tooltip";
import Logout from "@mui/icons-material/Logout";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Button, Dialog, DialogContent, DialogTitle, TextField } from "@mui/material";

const Navbar = () => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const menuOpen = Boolean(anchorEl);
  const handleMenuClick = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  // Dialog state (signup dialog)
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const handleDialogOpen = () => setDialogOpen(true);
  const handleDialogClose = () => setDialogOpen(false);

  // Signup state
  const [signupUsername, setSignupUsername] = React.useState("");
  const [signupDob, setSignupDob] = React.useState("");
  const [signupPassword, setSignupPassword] = React.useState("");
  const [signupCPassword, setSignupCPassword] = React.useState("");

  const submitForm = () => {
    if (!signupUsername.trim()) {
      return toast.error("Please enter a username");
    }
    if (signupPassword === signupCPassword) {
      if (typeof window !== "undefined") {
        localStorage.setItem("signupUsername", signupUsername);
        localStorage.setItem("signupDob", signupDob);
        localStorage.setItem("signupPassword", signupPassword);
      }

      setSignupUsername("");
      setSignupDob("");
      setSignupPassword("");
      setSignupCPassword("");

      toast.success("Registration successful!");
      handleDialogClose();
    } else {
      toast.error("Passwords do not match!");
    }
  };

  // Profile / password update
  const [profileOpen, setProfileOpen] = React.useState(false);
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmNewPassword, setConfirmNewPassword] = React.useState("");
  const [showPasswordUpdate, setShowPasswordUpdate] = React.useState(false);

  const usernameFromLocal = typeof window !== "undefined" ? localStorage.getItem("signupUsername") : null;
  const dob = typeof window !== "undefined" ? localStorage.getItem("signupDob") : null;

  return (
    <>
      {/* Navbar */}
      <div className="flex justify-between items-center px-4 sm:px-6 md:px-12 py-3 sm:py-4 md:py-2 bg-white shadow-md">
        {/* Logo */}
        <div>
          <img
            className="h-[40px] md:h-[60px] lg:h-[80px]"
            src="https://res.cloudinary.com/dynzcyksv/image/upload/v1760792402/FullLogo_apjvfp.jpg"
            alt="logo"
          />
        </div>

        {/* Account Menu */}
        <Box sx={{ display: "flex", alignItems: "center", textAlign: "center" }}>
          <Tooltip title="Account settings">
            <IconButton
              onClick={handleMenuClick}
              sx={{
                ml: { xs: 1, sm: 2 },
                px: { xs: 1, sm: 2 },
                minWidth: { xs: 80, sm: 120, md: 150 },
                minHeight: { xs: 40, sm: 60, md: 80 },
              }}
              aria-controls={menuOpen ? "account-menu" : undefined}
              aria-haspopup="true"
              aria-expanded={menuOpen ? "true" : undefined}
            >
              <Typography
                variant="body1"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: { xs: 0.5, sm: 1 },
                  fontWeight: 500,
                  fontSize: { xs: 13, sm: 15, md: 17 },
                  whiteSpace: "nowrap",
                  color: "#333",
                }}
              >
                Hi,&nbsp;
                <Box
                  component="span"
                  sx={{
                    color: "#1976d2",
                    fontWeight: 700,
                    fontSize: { xs: 14, sm: 16, md: 18 },
                    transition: "color 0.3s ease",
                    "&:hover": { color: "#0d47a1" },
                  }}
                >
                  {usernameFromLocal || "User"} &nbsp;
                </Box>
              </Typography>
              <Avatar
                sx={{
                  width: { xs: 30, sm: 35, md: 43 },
                  height: { xs: 30, sm: 35, md: 43 },
                  fontSize: { xs: 14, sm: 18, md: 24 },
                  bgcolor: "#1E3A8A",
                }}
              >
                {usernameFromLocal?.charAt(0)?.toUpperCase() || "U"}
              </Avatar>
            </IconButton>
          </Tooltip>
        </Box>

        <Menu
          anchorEl={anchorEl}
          id="account-menu"
          open={menuOpen}
          onClose={handleMenuClose}
          PaperProps={{
            elevation: 6,
            sx: {
              overflow: "visible",
              mt: 1.5,
              borderRadius: 3,
              boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
              "& .MuiAvatar-root": { width: 32, height: 32, ml: -0.5, mr: 1 },
              "&::before": { content: '""', display: "block", position: "absolute", top: 0, right: 14, width: 10, height: 10, bgcolor: "background.paper", transform: "translateY(-50%) rotate(45deg)", zIndex: 0 },
            },
          }}
          transformOrigin={{ horizontal: "right", vertical: "top" }}
          anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        >
          {usernameFromLocal ? (
            <MenuItem
              onClick={() => {
                handleMenuClose();
                setProfileOpen(true);
              }}
              sx={{fontSize: { xs: 10, sm: 14, md: 17 }}}
            >
              <Avatar sx={{ bgcolor: "#1976d2", mr: 1 }}>{usernameFromLocal[0].toUpperCase()}</Avatar>
              Profile
            </MenuItem>
          ) : (
            <MenuItem
              onClick={() => {
                handleMenuClose();
                handleDialogOpen();
              }}
            >
              <Avatar /> Login / Signup
            </MenuItem>
          )}
          {usernameFromLocal && (
            <MenuItem
              onClick={() => {
                handleMenuClose();
                if (typeof window !== "undefined") {
                  localStorage.removeItem("signupUsername");
                  localStorage.removeItem("signupDob");
                  localStorage.removeItem("signupPassword");
                }
                toast.info("Logged out successfully!");
              }}
              sx={{fontSize: { xs: 10, sm: 14, md: 17 }}}
            >
              <ListItemIcon>
                <Logout fontSize="small" />
              </ListItemIcon>
              Logout
            </MenuItem>
          )}
        </Menu>
      </div>

      {/* Profile Dialog */}
      <Dialog
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        fullWidth
        maxWidth="xs"
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: 4,
            p: { xs: 3, sm: 4 },
            display: "flex",
            flexDirection: "column",
            gap: 3,
            boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
          },
        }}
      >
        {usernameFromLocal && (
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1.5 }}>
            <Avatar sx={{ bgcolor: "#1976d2", width: 70, height: 70, fontSize: 28 }}>{usernameFromLocal[0].toUpperCase()}</Avatar>
            <Typography variant="h6" fontWeight="bold">
              {usernameFromLocal}
            </Typography>
            <Box sx={{ bgcolor: "#f5f5f5", px: 2, py: 0.5, borderRadius: 2 }}>
              <Typography variant="body2" color="text.secondary">
                DOB: {dob || "N/A"}
              </Typography>
            </Box>
          </Box>
        )}

        {!showPasswordUpdate ? (
          <Button
            variant="outlined"
            fullWidth
            sx={{
              mt: 2,
              py: 1,
              borderRadius: 2,
              borderColor: "#1976d2",
              color: "#1976d2",
              textTransform: "none",
              fontWeight: 500,
              fontSize: 14,
              "&:hover": { bgcolor: "#e3f2fd", borderColor: "#1976d2" },
            }}
            onClick={() => setShowPasswordUpdate(true)}
          >
            Update Password
          </Button>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            <TextField label="New Password" type="password" fullWidth value={newPassword} onChange={(e) => setNewPassword(e.target.value)} sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }} />
            <TextField label="Confirm Password" type="password" fullWidth value={confirmNewPassword} onChange={(e) => setConfirmNewPassword(e.target.value)} sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }} />
            <Button
              variant="contained"
              fullWidth
              sx={{ mt: 1, py: 1, borderRadius: 2, textTransform: "none", fontWeight: 500, fontSize: 14, bgcolor: "#1976d2", "&:hover": { bgcolor: "#1565c0" } }}
              onClick={() => {
                if (!newPassword.trim() || !confirmNewPassword.trim()) {
                  toast.error("Please fill both fields!");
                  return;
                }
                if (newPassword !== confirmNewPassword) {
                  toast.error("Passwords do not match!");
                  return;
                }
                if (typeof window !== "undefined") {
                  localStorage.setItem("signupPassword", newPassword);
                }
                setNewPassword("");
                setConfirmNewPassword("");
                setShowPasswordUpdate(false);
                toast.success("Password updated successfully!");
              }}
            >
              Save Password
            </Button>
          </Box>
        )}
      </Dialog>

      {/* Signup Dialog */}
      <Dialog
        open={dialogOpen}
        keepMounted
        onClose={handleDialogClose}
        fullWidth
        maxWidth="xs"
        sx={{
          "& .MuiDialog-paper": {
            width: { xs: "90vw", sm: "70vw", md: "60vw" },
            borderRadius: 4,
            p: { xs: 2, sm: 3 },
            minHeight: { xs: "450px", sm: "500px", md: "520px" },
            boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
            display: "flex",
            flexDirection: "column",
          },
        }}
      >
        <DialogTitle sx={{ textAlign: "center", fontWeight: 700, fontSize: 22, color: "#1E3A8A" }}>
          Create Account ✨
        </DialogTitle>

        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.2, mt: 1, px: 1 }}>
            <TextField label="username" type="text" value={signupUsername} onChange={(e) => setSignupUsername(e.target.value)} fullWidth sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }} />
            <TextField label="Date of Birth" type="date" value={signupDob} onChange={(e) => setSignupDob(e.target.value)} InputLabelProps={{ shrink: true }} fullWidth sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }} />
            <TextField label="Password" type="password" value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} fullWidth sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }} />
            <TextField label="Confirm Password" type="password" value={signupCPassword} onChange={(e) => setSignupCPassword(e.target.value)} fullWidth sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }} />
            <Button variant="contained" fullWidth onClick={submitForm} sx={{ bgcolor: "#1E3A8A", borderRadius: 2, textTransform: "none", py: 1.2, fontWeight: 600, fontSize: 16, "&:hover": { bgcolor: "#162c6a" } }}>
              Signup
            </Button>
            <Typography variant="body2" align="center" sx={{ mt: 1, color: "#666" }}>
              Already have an account?{" "}
              <span style={{ color: "#1E3A8A", fontWeight: 600, cursor: "pointer" }}>
                Login
              </span>
            </Typography>
          </Box>
        </DialogContent>
      </Dialog> 

    </>
  );
};

export default Navbar;