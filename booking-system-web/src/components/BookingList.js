import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton, Typography, Box, CircularProgress, Chip, Avatar } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import PersonIcon from '@mui/icons-material/Person';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { useBooking } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';

dayjs.extend(isBetween);

const BookingList = () => {
    const { bookings, loading, deleteBooking } = useBooking();
    const { isAdmin } = useAuth();

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (bookings.length === 0) {
        return (
            <Paper sx={{ p: 8, textAlign: 'center', borderRadius: 4, bgcolor: 'rgba(0,0,0,0.02)', border: '1px dashed', borderColor: 'divider' }}>
                <AccessTimeIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
                <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 700 }}>
                    NO BOOKINGS YET
                </Typography>
                <Typography variant="body2" color="text.disabled">
                    This room is currently available.
                </Typography>
            </Paper>
        );
    }

    return (
        <TableContainer component={Paper} sx={{ borderRadius: '10px', boxShadow: 'none', border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
            <Table>
                <TableHead sx={{ bgcolor: 'rgba(0,0,0,0.02)' }}>
                    <TableRow>
                        <TableCell sx={{ fontWeight: 700 }}>CUSTOMER</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>START TIME</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>END TIME</TableCell>
                        <TableCell sx={{ fontWeight: 700 }}>STATUS</TableCell>
                        {isAdmin && <TableCell align="right" sx={{ fontWeight: 700 }}>ACTION</TableCell>}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {bookings.map((booking) => {
                        const now = dayjs();
                        const start = dayjs(booking.start_time);
                        const end = dayjs(booking.end_time);
                        
                        const isCurrent = now.isBetween(start, end);
                        const isPast = now.isAfter(end);
                        const isFuture = now.isBefore(start);

                        return (
                            <TableRow key={booking.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        <Avatar sx={{ mr: 2, width: 32, height: 32, bgcolor: 'primary.light' }}>
                                            <PersonIcon sx={{ fontSize: 20 }} />
                                        </Avatar>
                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                            {booking.user_name}
                                        </Typography>
                                    </Box>
                                </TableCell>
                                <TableCell>{start.format('DD/MM/YYYY HH:mm')}</TableCell>
                                <TableCell>{end.format('DD/MM/YYYY HH:mm')}</TableCell>
                                <TableCell>
                                    {isCurrent && (
                                        <Chip label="In Progress" size="small" color="success" />
                                    )}
                                    {isPast && (
                                        <Chip label="Completed" size="small" color="default" variant="outlined" />
                                    )}
                                    {isFuture && (
                                        <Chip label="Upcoming" size="small" color="primary" variant="outlined" />
                                    )}
                                </TableCell>
                                {isAdmin && (
                                    <TableCell align="right">
                                        <IconButton 
                                            color="error" 
                                            onClick={() => {
                                                if (window.confirm('Are you sure you want to delete this booking?')) {
                                                    deleteBooking(booking.id);
                                                }
                                            }}
                                            size="small"
                                        >
                                            <DeleteIcon fontSize="small" />
                                        </IconButton>
                                    </TableCell>
                                )}
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default BookingList;
