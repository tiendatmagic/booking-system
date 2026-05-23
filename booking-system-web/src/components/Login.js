import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Paper, Container, Link, Alert, Divider } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import InfoIcon from '@mui/icons-material/Info';

const Login = () => {
    // Điền sẵn tài khoản admin để tiện việc test
    const [loginValue, setLoginValue] = useState('admin');
    const [password, setPassword] = useState('admin');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const result = await login(loginValue, password);
        if (result.success) {
            navigate('/');
        } else {
            setError(result.message);
        }
    };

    return (
        <Container maxWidth="xs">
            <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Paper sx={{ p: 4, width: '100%', borderRadius: '10px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }}>
                    <Typography component="h1" variant="h5" align="center" gutterBottom sx={{ fontWeight: 800, color: 'primary.main' }}>
                        LOGIN
                    </Typography>
                    
                    {/* Admin Credentials Hint */}
                    <Alert icon={<InfoIcon fontSize="inherit" />} severity="info" sx={{ mb: 3, borderRadius: 2 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            Admin Access (Pre-filled):
                        </Typography>
                        <Typography variant="body2">
                            Username: <strong>admin</strong> | Pass: <strong>admin</strong>
                        </Typography>
                    </Alert>

                    {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
                    
                    <Box component="form" onSubmit={handleSubmit}>
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            label="Email or Username"
                            autoFocus
                            value={loginValue}
                            onChange={(e) => setLoginValue(e.target.value)}
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            label="Password"
                            type="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            sx={{ mt: 3, mb: 2, height: 50, borderRadius: '10px', fontWeight: 700 }}
                        >
                            Login
                        </Button>
                        
                        <Divider sx={{ my: 2 }}>OR</Divider>
                        
                        <Box sx={{ textAlign: 'center' }}>
                            <Link component={RouterLink} to="/register" variant="body2" sx={{ fontWeight: 600 }}>
                                {"Don't have an account? Register now"}
                            </Link>
                        </Box>
                        <Box sx={{ textAlign: 'center', mt: 1 }}>
                            <Link component={RouterLink} to="/" variant="body2" color="text.secondary">
                                {"Continue as Guest"}
                            </Link>
                        </Box>
                    </Box>
                </Paper>
            </Box>
        </Container>
    );
};

export default Login;
