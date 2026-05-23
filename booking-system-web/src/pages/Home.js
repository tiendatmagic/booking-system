import React, { useState } from 'react';
import { Container, Grid, Typography, Box } from '@mui/material';
import { useBooking } from '../context/BookingContext';
import RoomCard from '../components/RoomCard';
import Layout from '../components/Layout';
import BookingModal from '../components/BookingModal';

const Home = () => {
    const { rooms, setSelectedRoom } = useBooking();
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedRoomData, setSelectedRoomData] = useState(null);

    const handleOpenBooking = (room) => {
        setSelectedRoomData(room);
        setSelectedRoom(room);
        setModalOpen(true);
    };

    const handleCloseBooking = () => {
        setModalOpen(false);
        setSelectedRoomData(null);
    };

    return (
        <Layout>
            <Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
                <Box sx={{ mb: 6, textAlign: 'center' }}>
                    <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 800, color: 'primary.main', fontSize: { xs: '2rem', md: '3rem' } }}>
                        CHOOSE YOUR SPACE
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 700, mx: 'auto', px: 2 }}>
                        Find and book the most modern workspaces at our co-working space.
                    </Typography>
                </Box>
                <Grid container spacing={4}>
                    {rooms.map((room) => (
                        <Grid item key={room.id} xs={12} sm={6} md={4}>
                            <RoomCard room={room} onBook={() => handleOpenBooking(room)} />
                        </Grid>
                    ))}
                </Grid>
            </Container>

            <BookingModal 
                open={modalOpen} 
                onClose={handleCloseBooking} 
                room={selectedRoomData} 
            />
        </Layout>
    );
};

export default Home;
