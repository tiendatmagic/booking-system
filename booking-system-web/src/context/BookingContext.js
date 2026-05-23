import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const BookingContext = createContext();

// Hardcoded rooms for demo stability
const DEFAULT_ROOMS = [
    { id: 1, name: 'Meeting Room A', capacity: 10 },
    { id: 2, name: 'Meeting Room B', capacity: 20 },
    { id: 3, name: 'Conference Hall', capacity: 50 },
    { id: 4, name: 'Private Pod 1', capacity: 2 },
    { id: 5, name: 'Private Pod 2', capacity: 2 }
];

export const BookingProvider = ({ children }) => {
    const [rooms, setRooms] = useState(DEFAULT_ROOMS);
    const [selectedRoom, setSelectedRoom] = useState(null);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchRooms = async () => {
        try {
            const response = await api.get('/api/rooms');
            if (response.data.data && response.data.data.length > 0) {
                setRooms(response.data.data);
            }
        } catch (error) {
            console.error('Error fetching rooms from API, using default rooms:', error);
        }
    };

    const fetchBookings = async (roomId) => {
        if (!roomId) return;
        setLoading(true);
        try {
            const response = await api.get(`/api/rooms/${roomId}/bookings`);
            setBookings(response.data.data);
        } catch (error) {
            console.error('Error fetching bookings:', error);
            setBookings([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRooms();
    }, []);

    useEffect(() => {
        if (selectedRoom) {
            fetchBookings(selectedRoom.id);
        }
    }, [selectedRoom]);

    const addBooking = async (bookingData) => {
        try {
            const response = await api.post('/api/bookings', bookingData);
            setBookings(prev => [...prev, response.data.data].sort((a, b) => new Date(a.start_time) - new Date(b.start_time)));
            return { success: true };
        } catch (error) {
            return { 
                success: false, 
                message: error.response?.data?.message || 'An error occurred while booking.' 
            };
        }
    };

    const deleteBooking = async (id) => {
        try {
            await api.delete(`/api/bookings/${id}`);
            setBookings(prev => prev.filter(b => b.id !== id));
            return { success: true };
        } catch (error) {
            return { success: false, message: 'Could not delete booking.' };
        }
    };

    return (
        <BookingContext.Provider value={{
            rooms,
            selectedRoom,
            setSelectedRoom,
            bookings,
            loading,
            addBooking,
            deleteBooking,
            refreshBookings: () => fetchBookings(selectedRoom?.id)
        }}>
            {children}
        </BookingContext.Provider>
    );
};

export const useBooking = () => useContext(BookingContext);
