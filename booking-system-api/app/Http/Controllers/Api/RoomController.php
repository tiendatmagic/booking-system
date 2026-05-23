<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\RoomResource;
use App\Http\Resources\BookingResource;
use App\Repositories\RoomRepository;
use App\Services\BookingService;
use Illuminate\Http\Request;

class RoomController extends Controller
{
    protected $roomRepository;
    protected $bookingService;

    public function __construct(RoomRepository $roomRepository, BookingService $bookingService)
    {
        $this->roomRepository = $roomRepository;
        $this->bookingService = $bookingService;
    }

    public function index()
    {
        $rooms = $this->roomRepository->all();
        return RoomResource::collection($rooms);
    }

    public function bookings($id)
    {
        $bookings = $this->bookingService->getAllRoomsWithBookings($id);
        return BookingResource::collection($bookings);
    }
}
