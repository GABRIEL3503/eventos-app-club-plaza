<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Event;
use Inertia\Inertia;

class EventController extends Controller
{
    public function index()
    {
        return Inertia::render('Events/Index', [
            'events' => Event::with('category')->orderBy('date')->get(),
            'categories' => Category::all(),
        ]);
    }
}