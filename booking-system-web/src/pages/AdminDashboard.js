import React, { useEffect, useState } from 'react';
import { 
    Container, Typography, Box, Paper, Grid, 
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
    IconButton, Chip, Avatar, CircularProgress, List, ListItem, 
    ListItemButton, ListItemIcon, ListItemText, Divider, Button,
    Dialog, DialogTitle, DialogContent, DialogActions, TextField,
    useMediaQuery, useTheme, Card, CardContent
} from '@mui/material';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import Layout from '../components/Layout';
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import PersonIcon from '@mui/icons-material/Person';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import api from '../api/axios';
import { useBooking } from '../context/BookingContext';
import dayjs from 'dayjs';

const AdminDashboard = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const isTablet = useMediaQuery(theme.breakpoints.down('md'));
    
    const { rooms } = useBooking();
    const [selectedRoomId, setSelectedRoomId] = useState(null);
    const [roomBookings, setRoomBookings] = useState([]);
    const [loading, setLoading] = useState(false);
    
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [editingBooking, setEditingBooking] = useState(null);
    const [editForm, setEditForm] = useState({
        user_name: '',
        start_time: null,
        end_time: null
    });

    useEffect(() => {
        if (rooms.length > 0 && !selectedRoomId) {
            setSelectedRoomId(rooms[0].id);
        }
    }, [rooms]);

    useEffect(() => {
        if (selectedRoomId) {
            fetchRoomBookings(selectedRoomId);
        }
    }, [selectedRoomId]);

    const fetchRoomBookings = async (roomId) => {
        setLoading(true);
        try {
            const response = await api.get(`/api/rooms/${roomId}/bookings`);
            setRoomBookings(response.data.data);
        } catch (error) {
            console.error('Error fetching bookings:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this booking?')) {
            try {
                await api.delete(`/api/bookings/${id}`);
                setRoomBookings(prev => prev.filter(b => b.id !== id));
            } catch (error) {
                alert('Error deleting booking');
            }
        }
    };

    const handleOpenEdit = (booking) => {
        setEditingBooking(booking);
        setEditForm({
            user_name: booking.user_name,
            start_time: dayjs(booking.start_time),
            end_time: dayjs(booking.end_time)
        });
        setEditModalOpen(true);
    };

    const handleUpdate = async () => {
        try {
            const response = await api.put(`/api/bookings/${editingBooking.id}`, {
                room_id: selectedRoomId,
                user_name: editForm.user_name,
                start_time: editForm.start_time.format('YYYY-MM-DD HH:mm:ss'),
                end_time: editForm.end_time.format('YYYY-MM-DD HH:mm:ss')
            });
            
            setRoomBookings(prev => prev.map(b => b.id === editingBooking.id ? response.data.data : b));
            setEditModalOpen(false);
        } catch (error) {
            alert(error.response?.data?.message || 'Error updating booking');
        }
    };

    const selectedRoom = rooms.find(r => r.id === selectedRoomId);

    return (
        <Layout>
            {/* Ép Box cha cấp cao nhất không được cuộn ngang */}
            <Box sx={{ 
                width: '100%', 
                maxWidth: '100vw', 
                overflowX: 'hidden', 
                bgcolor: 'background.default',
                minHeight: '100vh',
                pt: { xs: 2, md: 4 },
                pb: 8
            }}>
                <Container maxWidth="xl" sx={{ px: { xs: 1.5, sm: 2, md: 3 } }}>
                    <Typography variant={isMobile ? "h5" : "h4"} gutterBottom sx={{ fontWeight: 800, mb: { xs: 2, md: 4 }, px: 0.5 }}>
                        ADMIN MANAGEMENT
                    </Typography>

                    {/* Sử dụng Flexbox thay vì Grid để tránh Negative Margin trên Mobile */}
                    <Box sx={{ 
                        display: 'flex', 
                        flexDirection: isTablet ? 'column' : 'row',
                        gap: 3,
                        width: '100%'
                    }}>
                        
                        {/* ROOM LIST COLUMN */}
                        <Box sx={{ width: isTablet ? '100%' : '280px', flexShrink: 0 }}>
                            <Paper sx={{ 
                                borderRadius: '10px', 
                                overflow: 'hidden', 
                                display: 'flex', 
                                flexDirection: 'column',
                                boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                                width: '100%'
                            }}>
                                {!isTablet && (
                                    <Box sx={{ p: 2, bgcolor: 'primary.main', color: 'white' }}>
                                        <Typography variant="h6" sx={{ fontWeight: 700 }}>Rooms</Typography>
                                    </Box>
                                )}
                                
                                <Box sx={{ 
                                    display: 'flex', 
                                    flexDirection: isTablet ? 'row' : 'column',
                                    overflowX: isTablet ? 'auto' : 'visible',
                                    width: '100%',
                                    // Ẩn scrollbar để đẹp hơn
                                    '&::-webkit-scrollbar': { display: 'none' },
                                    msOverflowStyle: 'none',
                                    scrollbarWidth: 'none'
                                }}>
                                    <List sx={{ 
                                        display: isTablet ? 'flex' : 'block',
                                        py: 0, 
                                        width: isTablet ? 'auto' : '100%',
                                    }}>
                                        {rooms.map((room) => (
                                            <ListItem key={room.id} disablePadding sx={{ width: isTablet ? 'auto' : '100%', minWidth: isTablet ? 150 : 'auto' }}>
                                                <ListItemButton 
                                                    selected={selectedRoomId === room.id}
                                                    onClick={() => setSelectedRoomId(room.id)}
                                                    sx={{ 
                                                        py: 1.5,
                                                        px: 2,
                                                        borderLeft: !isTablet && selectedRoomId === room.id ? '4px solid' : 'none',
                                                        borderBottom: isTablet && selectedRoomId === room.id ? '4px solid' : 'none',
                                                        borderColor: 'primary.main',
                                                        bgcolor: selectedRoomId === room.id ? 'rgba(79, 70, 229, 0.08)' : 'transparent',
                                                        whiteSpace: 'nowrap'
                                                    }}
                                                >
                                                    <ListItemText 
                                                        primary={room.name} 
                                                        primaryTypographyProps={{ 
                                                            fontWeight: selectedRoomId === room.id ? 700 : 500,
                                                            fontSize: '0.875rem'
                                                        }}
                                                    />
                                                </ListItemButton>
                                            </ListItem>
                                        ))}
                                    </List>
                                </Box>
                            </Paper>
                        </Box>

                        {/* BOOKINGS CONTENT COLUMN */}
                        <Box sx={{ flexGrow: 1, width: '100%', maxWidth: '100%', overflow: 'hidden' }}>
                            <Paper sx={{ 
                                p: { xs: 2, md: 3 }, 
                                borderRadius: '10px', 
                                width: '100%',
                                boxSizing: 'border-box',
                                boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
                            }}>
                                {selectedRoom ? (
                                    <>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                                            <Typography variant="h6" sx={{ fontWeight: 800 }}>
                                                {selectedRoom.name}
                                            </Typography>
                                            <Chip label={`${roomBookings.length} Bookings`} color="primary" size="small" />
                                        </Box>

                                        {loading ? (
                                            <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}><CircularProgress /></Box>
                                        ) : (
                                            <>
                                                {/* DESKTOP TABLE VIEW */}
                                                {!isMobile && (
                                                    <TableContainer sx={{ border: '1px solid #f1f5f9', borderRadius: '8px', width: '100%' }}>
                                                        <Table size="small">
                                                            <TableHead sx={{ bgcolor: '#f8fafc' }}>
                                                                <TableRow>
                                                                    <TableCell sx={{ fontWeight: 700 }}>CUSTOMER</TableCell>
                                                                    <TableCell sx={{ fontWeight: 700 }}>START TIME</TableCell>
                                                                    <TableCell sx={{ fontWeight: 700 }}>END TIME</TableCell>
                                                                    <TableCell align="right" sx={{ fontWeight: 700 }}>ACTION</TableCell>
                                                                </TableRow>
                                                            </TableHead>
                                                            <TableBody>
                                                                {roomBookings.map((booking) => (
                                                                    <TableRow key={booking.id} hover>
                                                                        <TableCell sx={{ fontWeight: 600 }}>{booking.user_name}</TableCell>
                                                                        <TableCell>{dayjs(booking.start_time).format('DD/MM/YYYY HH:mm')}</TableCell>
                                                                        <TableCell>{dayjs(booking.end_time).format('DD/MM/YYYY HH:mm')}</TableCell>
                                                                        <TableCell align="right">
                                                                            <IconButton color="primary" size="small" onClick={() => handleOpenEdit(booking)}><EditIcon fontSize="small" /></IconButton>
                                                                            <IconButton color="error" size="small" onClick={() => handleDelete(booking.id)}><DeleteIcon fontSize="small" /></IconButton>
                                                                        </TableCell>
                                                                    </TableRow>
                                                                ))}
                                                            </TableBody>
                                                        </Table>
                                                    </TableContainer>
                                                )}

                                                {/* MOBILE CARD VIEW */}
                                                {isMobile && (
                                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%' }}>
                                                        {roomBookings.map((booking) => (
                                                            <Card key={booking.id} variant="outlined" sx={{ borderRadius: '10px', borderColor: '#e2e8f0', width: '100%' }}>
                                                                <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                                                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                                                        <Avatar sx={{ width: 24, height: 24, mr: 1, bgcolor: 'primary.light', fontSize: '0.7rem' }}>
                                                                            <PersonIcon sx={{ fontSize: 16 }} />
                                                                        </Avatar>
                                                                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{booking.user_name}</Typography>
                                                                    </Box>
                                                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mb: 2 }}>
                                                                        <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
                                                                            <AccessTimeIcon sx={{ fontSize: 14, mr: 1 }} />
                                                                            <Typography variant="caption">Start: {dayjs(booking.start_time).format('DD/MM HH:mm')}</Typography>
                                                                        </Box>
                                                                        <Box sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary' }}>
                                                                            <AccessTimeIcon sx={{ fontSize: 14, mr: 1 }} />
                                                                            <Typography variant="caption">End: {dayjs(booking.end_time).format('DD/MM HH:mm')}</Typography>
                                                                        </Box>
                                                                    </Box>
                                                                    <Divider sx={{ mb: 1.5 }} />
                                                                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
                                                                        <Button size="small" startIcon={<EditIcon />} onClick={() => handleOpenEdit(booking)}>Edit</Button>
                                                                        <Button size="small" color="error" startIcon={<DeleteIcon />} onClick={() => handleDelete(booking.id)}>Delete</Button>
                                                                    </Box>
                                                                </CardContent>
                                                            </Card>
                                                        ))}
                                                    </Box>
                                                )}

                                                {roomBookings.length === 0 && (
                                                    <Box sx={{ textAlign: 'center', py: 4 }}><Typography color="text.secondary">No bookings.</Typography></Box>
                                                )}
                                            </>
                                        )}
                                    </>
                                ) : (
                                    <Box sx={{ textAlign: 'center', py: 10 }}><Typography color="text.secondary">Select a room to manage.</Typography></Box>
                                )}
                            </Paper>
                        </Box>
                    </Box>
                </Container>
            </Box>

            {/* Modal Sửa */}
            <Dialog open={editModalOpen} onClose={() => setEditModalOpen(false)} maxWidth="sm" fullWidth fullScreen={isMobile}>
                <DialogTitle sx={{ fontWeight: 800 }}>Edit Booking</DialogTitle>
                <DialogContent dividers>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 1 }}>
                        <TextField fullWidth label="Customer Name" value={editForm.user_name} onChange={(e) => setEditForm({ ...editForm, user_name: e.target.value })} />
                        <DateTimePicker label="Start Time" value={editForm.start_time} onChange={(val) => setEditForm({ ...editForm, start_time: val })} />
                        <DateTimePicker label="End Time" value={editForm.end_time} onChange={(val) => setEditForm({ ...editForm, end_time: val })} />
                    </Box>
                </DialogContent>
                <DialogActions sx={{ p: 2 }}>
                    <Button onClick={() => setEditModalOpen(false)}>Cancel</Button>
                    <Button onClick={handleUpdate} variant="contained">Save Changes</Button>
                </DialogActions>
            </Dialog>
        </Layout>
    );
};

export default AdminDashboard;
