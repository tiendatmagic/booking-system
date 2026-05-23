<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\BookingRequest;
use App\Http\Resources\BookingResource;
use App\Services\BookingService;
use App\Models\Booking;
use Exception;
use Illuminate\Http\Request;

class BookingController extends Controller
{
    protected $bookingService;

    public function __construct(BookingService $bookingService)
    {
        $this->bookingService = $bookingService;
    }

    /**
     * List all bookings (for Admin)
     */
    public function index()
    {
        $bookings = Booking::with('room')->orderBy('start_time', 'desc')->get();
        return BookingResource::collection($bookings);
    }

    public function store(BookingRequest $request)
    {
        try {
            $booking = $this->bookingService->createBooking($request->validated());
            return new BookingResource($booking);
        } catch (Exception $e) {
            return response()->json(['message' => $e->getMessage()], 422);
        }
    }

    public function update(BookingRequest $request, $id)
    {
        try {
            $booking = $this->bookingService->updateBooking($id, $request->validated());
            return new BookingResource($booking);
        } catch (Exception $e) {
            return response()->json(['message' => $e->getMessage()], 422);
        }
    }

    public function destroy($id)
    {
        $this->bookingService->deleteBooking($id);
        return response()->json(['message' => 'Booking deleted successfully']);
    }
}
