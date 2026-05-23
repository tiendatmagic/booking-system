import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Paper, Alert, Snackbar } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { useBooking } from '../context/BookingContext';
import dayjs from 'dayjs';

const BookingForm = ({ inModal = false }) => {
    const { selectedRoom, addBooking } = useBooking();
    const { register, handleSubmit, reset, watch, control, formState: { errors } } = useForm({
        defaultValues: {
            user_name: '',
            start_time: null,
            end_time: null
        }
    });
    
    const startTime = watch('start_time');
    const [submitting, setSubmitting] = useState(false);
    const [notification, setNotification] = useState({ open: false, message: '', severity: 'success' });

    if (!selectedRoom) return null;

    const onSubmit = async (data) => {
        setSubmitting(true);
        
        const formattedData = {
            ...data,
            room_id: selectedRoom.id,
            start_time: data.start_time ? dayjs(data.start_time).format('YYYY-MM-DD HH:mm:ss') : null,
            end_time: data.end_time ? dayjs(data.end_time).format('YYYY-MM-DD HH:mm:ss') : null
        };

        const result = await addBooking(formattedData);
        
        setSubmitting(false);
        if (result.success) {
            reset();
            setNotification({ open: true, message: 'Booking successful!', severity: 'success' });
        } else {
            setNotification({ open: true, message: result.message, severity: 'error' });
        }
    };

    const FormFields = (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <TextField
                fullWidth
                label="Customer Name"
                variant="outlined"
                {...register('user_name', { required: 'Customer name is required' })}
                error={!!errors.user_name}
                helperText={errors.user_name?.message}
            />
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: inModal ? 'column' : 'row' }, gap: 2 }}>
                <Controller
                    name="start_time"
                    control={control}
                    rules={{ 
                        required: 'Start time is required',
                        validate: value => !value || dayjs(value).isAfter(dayjs().subtract(1, 'minute')) || 'Start time cannot be in the past'
                    }}
                    render={({ field }) => (
                        <DateTimePicker
                            {...field}
                            label="Start Time"
                            disablePast // Ngăn chặn chọn ngày quá khứ trong giao diện
                            sx={{ width: '100%' }}
                            slotProps={{
                                textField: {
                                    fullWidth: true,
                                    error: !!errors.start_time,
                                    helperText: errors.start_time?.message,
                                },
                            }}
                        />
                    )}
                />
                <Controller
                    name="end_time"
                    control={control}
                    rules={{ 
                        required: 'End time is required',
                        validate: value => !startTime || dayjs(value).isAfter(dayjs(startTime)) || 'End time must be after start time'
                    }}
                    render={({ field }) => (
                        <DateTimePicker
                            {...field}
                            label="End Time"
                            disablePast
                            sx={{ width: '100%' }}
                            slotProps={{
                                textField: {
                                    fullWidth: true,
                                    error: !!errors.end_time,
                                    helperText: errors.end_time?.message,
                                },
                            }}
                        />
                    )}
                />
            </Box>
            <Button 
                fullWidth 
                variant="contained" 
                type="submit" 
                disabled={submitting}
                size="large"
                sx={{ height: '56px', fontWeight: 700, borderRadius: '10px', mt: 1 }}
            >
                {submitting ? 'SAVING...' : 'BOOK NOW'}
            </Button>
        </Box>
    );

    const Notification = (
        <Snackbar 
            open={notification.open} 
            autoHideDuration={6000} 
            onClose={() => setNotification({ ...notification, open: false })}
            anchorOrigin={{ vertical: 'bottom', horizontal: inModal ? 'center' : 'right' }}
        >
            <Alert severity={notification.severity} sx={{ width: '100%' }} variant="filled">
                {notification.message}
            </Alert>
        </Snackbar>
    );

    if (inModal) {
        return (
            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                {FormFields}
                {Notification}
            </Box>
        );
    }

    return (
        <Paper sx={{ p: 4, mb: 4, borderRadius: '10px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 4, fontWeight: 800, color: 'primary.main' }}>
                NEW BOOKING
            </Typography>
            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                {FormFields}
            </Box>
            {Notification}
        </Paper>
    );
};

export default BookingForm;
