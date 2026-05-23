import React from 'react';
import { Card, CardContent, CardMedia, Typography, Button, CardActions, Box, Chip } from '@mui/material';
import GroupsIcon from '@mui/icons-material/Groups';

const RoomCard = ({ room, onBook }) => {
    
    const getImage = (name) => {
        if (name.includes('Conference')) return '/images/conference.png';
        if (name.includes('Private')) return '/images/pod.png';
        return '/images/room_a.png';
    };

    return (
        <Card sx={{ 
            height: '100%', 
            display: 'flex', 
            flexDirection: 'column',
            transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
            '&:hover': {
                transform: 'translateY(-8px)',
                boxShadow: '0 12px 24px -10px rgba(0,0,0,0.2)',
            },
            borderRadius: '10px',
            overflow: 'hidden',
            border: '1px solid',
            borderColor: 'divider'
        }}>
            <CardMedia
                component="img"
                height="200"
                image={getImage(room.name)}
                alt={room.name}
            />
            <CardContent sx={{ flexGrow: 1, p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Typography gutterBottom variant="h6" component="div" sx={{ fontWeight: 700, mb: 0 }}>
                        {room.name}
                    </Typography>
                    <Chip 
                        icon={<GroupsIcon sx={{ fontSize: '1rem !important' }} />} 
                        label={`Capacity: ${room.capacity}`} 
                        size="small" 
                        color="primary" 
                        variant="outlined" 
                        sx={{ fontWeight: 600, px: 1 }}
                    />
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    Professional workspace with modern equipment, high-speed wifi, and a quiet environment, ideal for team meetings and productivity.
                </Typography>
            </CardContent>
            <CardActions sx={{ p: 3, pt: 0 }}>
                <Button 
                    fullWidth 
                    variant="contained" 
                    size="large"
                    onClick={onBook}
                    sx={{ 
                        borderRadius: '10px', 
                        py: 1.5, 
                        fontWeight: 700,
                        boxShadow: '0 4px 14px 0 rgba(0,118,255,0.39)',
                        '&:hover': {
                            boxShadow: '0 6px 20px rgba(0,118,255,0.23)',
                        }
                    }}
                >
                    BOOK NOW
                </Button>
            </CardActions>
        </Card>
    );
};

export default RoomCard;
