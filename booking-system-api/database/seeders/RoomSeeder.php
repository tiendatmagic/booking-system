<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class RoomSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        \App\Models\Room::create(['name' => 'Meeting Room A', 'capacity' => 10]);
        \App\Models\Room::create(['name' => 'Meeting Room B', 'capacity' => 20]);
        \App\Models\Room::create(['name' => 'Conference Hall', 'capacity' => 50]);
        \App\Models\Room::create(['name' => 'Private Pod 1', 'capacity' => 2]);
        \App\Models\Room::create(['name' => 'Private Pod 2', 'capacity' => 2]);
    }
}
