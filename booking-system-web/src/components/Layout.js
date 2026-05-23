import React from 'react';
import { Box, Drawer, AppBar, Toolbar, Typography, List, ListItem, ListItemButton, ListItemText, ListItemIcon, Divider, useMediaQuery, useTheme, Button, Avatar, Chip } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import LogoutIcon from '@mui/icons-material/Logout';
import LoginIcon from '@mui/icons-material/Login';
import PersonIcon from '@mui/icons-material/Person';
import MenuIcon from '@mui/icons-material/Menu';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const drawerWidth = 280;

const Layout = ({ children }) => {
    const { user, logout, isAdmin } = useAuth();
    const theme = useTheme();
    const navigate = useNavigate();
    const location = useLocation();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [mobileOpen, setMobileOpen] = React.useState(false);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const menuItems = [
        { text: 'Home', icon: <HomeIcon />, path: '/' },
        { text: 'Admin', icon: <AdminPanelSettingsIcon />, path: '/admin', adminOnly: true },
    ];

    const drawer = (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Toolbar sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography variant="h6" color="primary" sx={{ fontWeight: 800, letterSpacing: 1 }}>
                    CO-SPACE
                </Typography>
            </Toolbar>
            <Divider />
            <Box sx={{ p: 3, textAlign: 'center' }}>
                <Avatar sx={{ width: 64, height: 64, mx: 'auto', mb: 2, bgcolor: user ? 'primary.main' : 'grey.400', boxShadow: 3 }}>
                    <PersonIcon sx={{ fontSize: 40 }} />
                </Avatar>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    {user ? user.name : 'Guest User'}
                </Typography>
                {user && (
                    <Chip 
                        label={isAdmin ? 'Administrator' : 'Member'} 
                        size="small" 
                        color={isAdmin ? 'secondary' : 'primary'}
                        sx={{ mt: 1, fontWeight: 600 }}
                    />
                )}
            </Box>
            <Divider />
            <List sx={{ px: 2, py: 2, flexGrow: 1 }}>
                {menuItems.map((item) => (
                    (!item.adminOnly || isAdmin) && (
                        <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
                            <ListItemButton 
                                selected={location.pathname === item.path}
                                onClick={() => {
                                    navigate(item.path);
                                    if (isMobile) setMobileOpen(false);
                                }}
                                sx={{ 
                                    borderRadius: '10px',
                                    '&.Mui-selected': {
                                        backgroundColor: 'primary.main',
                                        color: 'white',
                                        '& .MuiListItemIcon-root': { color: 'white' },
                                        '&:hover': { backgroundColor: 'primary.dark' }
                                    }
                                }}
                            >
                                <ListItemIcon sx={{ minWidth: 40 }}>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText primary={item.text} primaryTypographyProps={{ fontWeight: 600 }} />
                            </ListItemButton>
                        </ListItem>
                    )
                ))}
            </List>
            <Box sx={{ p: 2 }}>
                {user ? (
                    <Button 
                        fullWidth 
                        variant="contained" 
                        color="error" 
                        startIcon={<LogoutIcon />}
                        onClick={handleLogout}
                        sx={{ borderRadius: '10px', py: 1.5, fontWeight: 700 }}
                    >
                        Logout
                    </Button>
                ) : (
                    <Button 
                        fullWidth 
                        variant="contained" 
                        color="primary" 
                        startIcon={<LoginIcon />}
                        onClick={() => navigate('/login')}
                        sx={{ borderRadius: '10px', py: 1.5, fontWeight: 700 }}
                    >
                        Login Now
                    </Button>
                )}
            </Box>
        </Box>
    );

    return (
        <Box sx={{ display: 'flex' }}>
            <AppBar
                position="fixed"
                sx={{
                    width: { md: `calc(100% - ${drawerWidth}px)` },
                    ml: { md: `${drawerWidth}px` },
                    bgcolor: 'background.paper',
                    color: 'text.primary',
                    boxShadow: 'none',
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    display: { md: 'none' } // Show only on mobile
                }}
            >
                <Toolbar>
                    <Button onClick={handleDrawerToggle} sx={{ mr: 2, minWidth: 'auto', p: 1 }}>
                        <MenuIcon />
                    </Button>
                    <Typography variant="h6" noWrap sx={{ fontWeight: 700 }}>
                        CO-SPACE
                    </Typography>
                </Toolbar>
            </AppBar>
            <Box
                component="nav"
                sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
            >
                <Drawer
                    variant="temporary"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{ keepMounted: true }}
                    sx={{
                        display: { xs: 'block', md: 'none' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, border: 'none' },
                    }}
                >
                    {drawer}
                </Drawer>
                <Drawer
                    variant="permanent"
                    sx={{
                        display: { xs: 'none', md: 'block' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: '1px solid', borderColor: 'divider' },
                    }}
                    open
                >
                    {drawer}
                </Drawer>
            </Box>
            <Box
                component="main"
                sx={{ 
                    flexGrow: 1, 
                    p: 0, 
                    width: { md: `calc(100% - ${drawerWidth}px)` }, 
                    mt: { xs: '64px', md: 0 }, 
                    minHeight: '100vh', 
                    bgcolor: 'background.default' 
                }}
            >
                {children}
            </Box>
        </Box>
    );
};

export default Layout;
