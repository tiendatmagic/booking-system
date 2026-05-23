<?php

namespace App\Repositories;

use App\Models\Booking;

class BookingRepository
{
    public function find($id)
    {
        return Booking::findOrFail($id);
    }

    public function all()
    {
        return Booking::all();
    }

    public function getByRoom($roomId)
    {
        return Booking::where('room_id', $roomId)->orderBy('start_time')->get();
    }

    public function create(array $data)
    {
        return Booking::create($data);
    }

    public function update($id, array $data)
    {
        $booking = $this->find($id);
        $booking->update($data);
        return $booking;
    }

    public function delete($id)
    {
        return Booking::destroy($id);
    }

    /**
     * Thuật toán kiểm tra trùng lịch (Overlapping)
     * Logic: (StartA < EndB) AND (EndA > StartB)
     */
    public function checkOverlap($roomId, $startTime, $endTime, $excludeId = null)
    {
        $query = Booking::where('room_id', $roomId)
            ->where(function ($query) use ($startTime, $endTime) {
                $query->where('start_time', '<', $endTime)
                      ->where('end_time', '>', $startTime);
            });

        if ($excludeId) {
            $query->where('id', '!=', $excludeId);
        }

        return $query->exists();
    }
}
