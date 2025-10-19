import React, { useEffect, useState } from "react";
import {
  Paper,
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
  useMediaQuery,
  Grid,
  Stack,
  Divider,
  Card,
  CardContent,
  Chip,
  Button,
  Collapse,
  Tooltip,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

/**
 * Transactions component
 *
 * - Desktop (md and up): shows a polished table (unchanged layout).
 * - Mobile / Tablet (below md): shows compact professional cards with:
 *   - Visible row: colored type chip, prominent amount, date
 *   - Secondary row: account holder + method (truncated with tooltip)
 *   - "Details" toggle to reveal Remarks and Tx # (keeps UI minimal but full data accessible)
 *   - Subtle left color accent to indicate Deposit (green) or Withdraw (red)
 *
 * This keeps the default display minimal and professional while retaining all features.
 */
const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md")); // desktop/tablet-large
  const [openDetails, setOpenDetails] = useState({}); // track expanded cards

  useEffect(() => {
    const deposits = JSON.parse(localStorage.getItem("deposits")) || [];
    const withdrawals = JSON.parse(localStorage.getItem("withdraws")) || [];

    const allTransactions = [
      ...deposits.map((d) => ({ ...d, type: "Deposit" })),
      ...withdrawals.map((w) => ({ ...w, type: "Withdraw" })),
    ];

    // Sort newest to oldest by date (if date exists)
    allTransactions.sort((a, b) => {
      const da = a.date ? new Date(a.date).getTime() : 0;
      const db = b.date ? new Date(b.date).getTime() : 0;
      return db - da;
    });

    setTransactions(allTransactions);
  }, []);

  const toggle = (i) => setOpenDetails((s) => ({ ...s, [i]: !s[i] }));

  if (!transactions.length) {
    return (
      <Box sx={{ maxWidth: 900, mx: "auto", mt: 6, px: 2 }}>
        <Alert severity="info" sx={{ fontSize: { xs: 13, sm: 14 } }}>
          No transactions found. Make a deposit or withdrawal first.
        </Alert>
      </Box>
    );
  }

  // Helper to format amount cleanly
  const fmtAmount = (amt) => {
    if (amt === undefined || amt === null || amt === "") return "-";
    const n = Number(amt);
    if (Number.isNaN(n)) return amt;
    return `₹ ${n.toLocaleString()}`;
  };

  // Helper to format short text with tooltip
  const Trunc = ({ text, max = 30 }) => {
    if (!text) return <Typography component="span">-</Typography>;
    if (text.length <= max) return <Typography component="span">{text}</Typography>;
    return (
      <Tooltip title={text}>
        <Typography component="span">
          {text.slice(0, max).trim()}…
        </Typography>
      </Tooltip>
    );
  };

  return (
    <Box sx={{ maxWidth: 1100, mx: "auto", mt: 6, px: { xs: 2, sm: 4 } }}>
      <Box textAlign="center" mb={4}>
        <Typography
          variant="h3"
          component="h1"
          fontWeight={800}
          gutterBottom
          sx={{
            background: "linear-gradient(45deg, #1976d2 30%, #21CBF3 90%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontSize: { xs: "20px", sm: "24px", md: "30px" },
          }}
        >
          Transaction History
        </Typography>
      </Box>

      {isDesktop ? (
        // Desktop / large screens: table (keeps your desktop layout but polished spacing)
        <TableContainer
          component={Paper}
          sx={{
            borderRadius: 3,
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
            overflowX: "auto",
          }}
        >
          <Table sx={{ minWidth: 900 }} aria-label="transaction table">
            <TableHead
              sx={{
                backgroundColor: "#0d47a1",
                "& th": { color: "#fff", fontWeight: 700 },
              }}
            >
              <TableRow>
                {[
                  "#",
                  "Type",
                  "Account Holder",
                  "Amount",
                  "Method",
                  "Remarks / Note",
                  "Date",
                ].map((h, i) => (
                  <TableCell
                    key={i}
                    sx={{
                      fontSize: { xs: "11px", sm: "13px", md: "14px" },
                      whiteSpace: "nowrap",
                      px: 2,
                      py: 1.5,
                    }}
                  >
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {transactions.map((tx, idx) => (
                <TableRow
                  key={idx}
                  sx={{
                    "&:nth-of-type(even)": { backgroundColor: "#fafafa" },
                    "&:hover": { backgroundColor: "#f1f8ff" },
                  }}
                >
                  <TableCell sx={{ px: 2, py: 1.25 }}>{idx + 1}</TableCell>

                  <TableCell
                    sx={{
                      color: tx.type === "Deposit" ? "green" : "red",
                      px: 2,
                      py: 1.25,
                      fontWeight: 700,
                    }}
                  >
                    {tx.type}
                  </TableCell>

                  <TableCell sx={{ px: 2, py: 1.25, maxWidth: 260 }}>
                    <Typography noWrap sx={{ fontWeight: 600 }}>
                      {tx.accountHolderName || tx.accountHolder || "-"}
                    </Typography>
                  </TableCell>

                  <TableCell sx={{ px: 2, py: 1.25, fontWeight: 700 }}>
                    {fmtAmount(tx.amount || tx.depositAmount)}
                  </TableCell>

                  <TableCell sx={{ px: 2, py: 1.25, maxWidth: 180 }}>
                    <Typography noWrap color="text.secondary">
                      {tx.withdrawMethod || tx.paymentMethod || "-"}
                    </Typography>
                  </TableCell>

                  <TableCell sx={{ px: 2, py: 1.25, maxWidth: 320 }}>
                    <Typography noWrap color="text.secondary">
                      {tx.remarks || tx.note || "-"}
                    </Typography>
                  </TableCell>

                  <TableCell sx={{ px: 2, py: 1.25, whiteSpace: "nowrap" }}>
                    {tx.date || "-"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        // Mobile & Tablet: professional compact cards
        <Stack spacing={3}>
          {transactions.map((tx, idx) => {
            const accent = tx.type === "Deposit" ? "success.main" : "error.main";
            return (
              <Card
                key={idx}
                elevation={2}
                sx={{
                  display: "flex",
                  borderRadius: 2,
                  overflow: "hidden",
                  boxShadow: "0 6px 18px rgba(15,23,42,0.06)",
                }}
              >
                {/* colored accent */}
                <Box
                  sx={{
                    width: 6,
                    background: accent,
                    borderTopLeftRadius: 8,
                    borderBottomLeftRadius: 8,
                  }}
                />
                <CardContent sx={{ flex: 1, p: { xs: 1.25, sm: 1.5 } }}>
                  <Grid container alignItems="center" spacing={4}>
                    {/* Primary row: Type chip + Account holder (short) */}
                    <Grid item xs={8} sm={8}>
                      <Box display="flex" alignItems="center" gap={1}>
                        <Chip
                          label={tx.type}
                          size="small"
                          sx={{
                            bgcolor: tx.type === "Deposit" ? "rgba(76,175,80,0.12)" : "rgba(244,67,54,0.08)",
                            color: accent,
                            fontWeight: 700,
                            height: 28,
                          }}
                        />
                        <Typography sx={{ fontWeight: 700, fontSize: 14, ml: 0.5 }}>
                          <Trunc text={tx.accountHolderName || tx.accountHolder || "-"} max={26} />
                        </Typography>
                      </Box>
                    </Grid>

                    {/* Primary right: Amount (prominent) and date */}
                    <Grid item xs={4} sm={4} textAlign="right">
                      <Typography sx={{ fontWeight: 800, color: accent }}>
                        {fmtAmount(tx.amount || tx.depositAmount)}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                        {tx.date || "-"}
                      </Typography>
                    </Grid>

                    {/* Secondary row: Method (truncated) */}
                    <Grid item xs={10} sm={11} sx={{ mt: 1 }}>
                      <Typography variant="caption" color="text.secondary">
                        Method
                      </Typography>
                      <Typography sx={{ mt: 0.5, fontSize: 13 }}>
                        <Trunc text={tx.withdrawMethod || tx.paymentMethod || "-"} max={40} />
                      </Typography>
                    </Grid>

                    {/* Toggle details button */}
                    <Grid item xs={2} sm={1} sx={{ mt: 1 }} textAlign="right">
                      <Button
                        size="small"
                        endIcon={<ExpandMoreIcon sx={{ transform: openDetails[idx] ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 150ms" }} />}
                        onClick={() => toggle(idx)}
                        sx={{ minWidth: 36, color: "text.secondary" }}
                      />
                    </Grid>

                    {/* Collapsible details */}
                    <Grid item xs={12}>
                      <Collapse in={!!openDetails[idx]} timeout="auto" unmountOnExit>
                        <Divider sx={{ my: 1 }} />
                        <Grid container spacing={1}>
                          <Grid item xs={12}>
                            <Typography variant="caption" color="text.secondary">
                              Remarks / Note
                            </Typography>
                            <Typography sx={{ mt: 0.5 }}>{tx.remarks || tx.note || "-"}</Typography>
                          </Grid>

                          <Grid item xs={6}>
                            <Typography variant="caption" color="text.secondary">
                              Tx #
                            </Typography>
                            <Typography sx={{ mt: 0.5 }}>#{idx + 1}</Typography>
                          </Grid>

                          <Grid item xs={6} textAlign="right">
                            <Typography variant="caption" color="text.secondary">
                              Full Date
                            </Typography>
                            <Typography sx={{ mt: 0.5 }}>{tx.date || "-"}</Typography>
                          </Grid>
                        </Grid>
                      </Collapse>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      )}
    </Box>
  );
};

export default Transactions;