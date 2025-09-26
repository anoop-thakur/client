// src/pages/VerifyOtpPage.jsx
import React, { useState } from 'react';
import { TextField, Button, Container, Typography, Box } from '@mui/material';
import { useVerifyOtpMutation } from '../features/auth/authApi';
import { useNavigate } from 'react-router-dom';

const VerifyOtpPage = () => {
  const [otp, setOtp] = useState('');
  const [verifyOtp, { isLoading }] = useVerifyOtpMutation();
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  const handleVerify = async () => {
    try {
      await verifyOtp({ token, otp }).unwrap();
      localStorage.setItem('isVerified', 'true');
      alert('OTP Verified! Redirecting...');
      navigate('/home');
    } catch (err) {
      alert(err.data?.message || 'Invalid OTP');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box mt={5}>
        <Typography variant="h5" gutterBottom>
          Verify OTP
        </Typography>
        <TextField
          fullWidth
          label="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          margin="normal"
        />
        <Button
          fullWidth
          variant="contained"
          color="primary"
          onClick={handleVerify}
          disabled={isLoading}
        >
          Verify OTP
        </Button>
      </Box>
    </Container>
  );
};

export default VerifyOtpPage;
