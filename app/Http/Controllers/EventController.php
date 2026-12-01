<?php

namespace App\Http\Controllers;

use App\Http\Requests\EventRequest;
use App\Models\Category;
use App\Models\Event;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class EventController extends Controller
{
    // Listado público, paginado y con filtros desde el servidor
    public function index(Request $request)
    {
        $filters = $request->only(['search', 'category']);

        $events = Event::with('category')
            ->when($filters['search'] ?? null, function ($query, $search) {
                $query->where('title', 'like', "%{$search}%");
            })
            ->when($filters['category'] ?? null, function ($query, $category) {
                $query->whereHas('category', fn ($q) => $q->where('name', $category));
            })
            ->orderBy('date')
            ->paginate(9)
            ->withQueryString(); // mantiene los filtros al cambiar de página

        return Inertia::render('Events/Index', [
            'events' => $events,
            'categories' => Category::all(),
            'filters' => $filters,
        ]);
    }

    // Detalle público de un evento
    public function show(Request $request, Event $event)
    {
        $event->load(['category', 'user:id,name']);
        $user = $request->user();

        return Inertia::render('Events/Show', [
            'event' => $event,
            // Permisos para mostrar u ocultar botones en React
            'can' => [
                'update' => $user?->can('update', $event) ?? false,
                'delete' => $user?->can('delete', $event) ?? false,
            ],
        ]);
    }

    public function create()
    {
        Gate::authorize('create', Event::class);

        return Inertia::render('Events/Form', [
            'categories' => Category::orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function store(EventRequest $request)
    {
        Gate::authorize('create', Event::class);

        $data = $request->validated();
        // Guarda en storage/app/public/events
        $data['image'] = Storage::disk('public')->putFile('events', $request->file('image'));
        $data['user_id'] = $request->user()->id;

        Event::create($data);

        return redirect('/dashboard')->with('success', 'Evento creado correctamente.');
    }

    public function edit(Event $event)
    {
        Gate::authorize('update', $event);

        return Inertia::render('Events/Form', [
            'event' => $event,
            'categories' => Category::orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function update(EventRequest $request, Event $event)
    {
        Gate::authorize('update', $event);

        $data = $request->validated();

        if ($request->hasFile('image')) {
            $event->deleteStoredImage();
            $data['image'] = Storage::disk('public')->putFile('events', $request->file('image'));
        } else {
            unset($data['image']); // se mantiene la imagen actual
        }

        $event->update($data);

        return redirect('/dashboard')->with('success', 'Evento actualizado correctamente.');
    }

    public function destroy(Event $event)
    {
        Gate::authorize('delete', $event);

        $event->deleteStoredImage();
        $event->delete();

        return redirect('/dashboard')->with('success', 'Evento eliminado.');
    }
}
