<?php

namespace App\Services;

use App\Repositories\BookingRepository;
use Exception;

class BookingService
{
    protected $bookingRepository;

    public function __construct(BookingRepository $bookingRepository)
    {
        $this->bookingRepository = $bookingRepository;
    }

    public function getAllRoomsWithBookings($roomId)
    {
        return $this->bookingRepository->getByRoom($roomId);
    }

    public function createBooking(array $data)
    {
        if ($this->bookingRepository->checkOverlap($data['room_id'], $data['start_time'], $data['end_time'])) {
            throw new Exception('The room is already booked for this time slot.');
        }

        return $this->bookingRepository->create($data);
    }

    public function updateBooking($id, array $data)
    {
        // Phải kiểm tra trùng lịch nhưng bỏ qua chính nó (excludeId)
        if ($this->bookingRepository->checkOverlap($data['room_id'], $data['start_time'], $data['end_time'], $id)) {
            throw new Exception('The room is already booked for this time slot.');
        }

        return $this->bookingRepository->update($id, $data);
    }

    public function deleteBooking($id)
    {
        return $this->bookingRepository->delete($id);
    }
}
