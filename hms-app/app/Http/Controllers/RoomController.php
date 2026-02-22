<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use app\Http\Models\Rooms;

class RoomController extends Controller
{
    public function room(){
        $rooms = Rooms::all();
        return Inertia::render('Rooms',[
            'rooms'=>$rooms,
        ]);
    }
}
