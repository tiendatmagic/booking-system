import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Box, Button, Breadcrumbs, Link } from '@mui/material';
import Layout from '../components/Layout';
import BookingForm from '../components/BookingForm';
import BookingList from '../components/BookingList';
import { useBooking } from '../context/BookingContext';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const RoomDetail = () => {
    const { id } = useParams();
    const { rooms, setSelectedRoom, selectedRoom } = useBooking();
    const navigate = useNavigate();

    useEffect(() => {
        const room = rooms.find(r => r.id === parseInt(id));
        if (room) {
            setSelectedRoom(room);
        }
    }, [id, rooms, setSelectedRoom]);

    return (
        <Layout>
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Box sx={{ mb: 4 }}>
                    <Button 
                        startIcon={<ArrowBackIcon />} 
                        onClick={() => navigate('/')}
                        sx={{ mb: 2 }}
                    >
                        Quay lại danh sách
                    </Button>
                    <Typography variant="h4" sx={{ fontWeight: 800 }}>
                        {selectedRoom?.name}
                    </Typography>
                    <Typography color="text.secondary">
                        Xem lịch đặt chỗ và đăng ký sử dụng phòng.
                    </Typography>
                </Box>

                <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
                    <BookingForm />
                    <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', mt: 4 }}>
                        <Typography variant="h5" sx={{ fontWeight: 700 }}>Danh sách đặt chỗ</Typography>
                    </Box>
                    <BookingList />
                </Box>
            </Container>
        </Layout>
    );
};

export default RoomDetail;
