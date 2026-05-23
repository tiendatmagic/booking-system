import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, IconButton, Typography, Box, useMediaQuery, useTheme } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import BookingForm from './BookingForm';
import BookingList from './BookingList';

const BookingModal = ({ open, onClose, room }) => {
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

    if (!room) return null;

    return (
        <Dialog 
            open={open} 
            onClose={onClose}
            fullScreen={fullScreen}
            maxWidth="md"
            fullWidth
            PaperProps={{
                sx: { borderRadius: fullScreen ? 0 : '10px' }
            }}
        >
            <DialogTitle sx={{ m: 0, p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: 'background.paper' }}>
                <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main' }}>
                    Book Room: {room.name}
                </Typography>
                <IconButton onClick={onClose} size="small">
                    <CloseIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent dividers sx={{ p: { xs: 2, md: 3 }, bgcolor: 'background.default' }}>
                <Box sx={{ mb: 4 }}>
                    <BookingForm inModal={true} />
                </Box>
                <Box sx={{ mt: 2 }}>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, px: 1 }}>
                        Current Bookings
                    </Typography>
                    <BookingList />
                </Box>
            </DialogContent>
            <DialogActions sx={{ p: 2, bgcolor: 'background.paper' }}>
                <Button onClick={onClose} variant="outlined" color="primary">Close</Button>
            </DialogActions>
        </Dialog>
    );
};

export default BookingModal;
