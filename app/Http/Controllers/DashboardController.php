<?php

namespace App\Http\Controllers;

use App\Models\Event;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        $events = Event::with(['category', 'user:id,name'])
            // El admin ve todos; el organizador solo los suyos
            ->when(! $user->hasPermission('events.update.any'), function ($query) use ($user) {
                $query->where('user_id', $user->id);
            })
            ->orderBy('date')
            ->paginate(10)
            ->through(fn (Event $event) => [
                'id' => $event->id,
                'title' => $event->title,
                'date' => $event->date,
                'price' => $event->price,
                'image_url' => $event->image_url,
                'category' => $event->category?->name,
                'owner' => $event->user?->name,
                'can' => [
                    'update' => $user->can('update', $event),
                    'delete' => $user->can('delete', $event),
                ],
            ]);

        return Inertia::render('Dashboard', [
            'events' => $events,
            'isAdmin' => $user->hasRole('admin'),
        ]);
    }
}
