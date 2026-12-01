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
        // Capturamos los filtros enviados desde React
        $filters = $request->only([
            'search',
            'category_id',
            'min_price',
            'max_price',
            'date_from',
            'date_to',
        ]);

        // Consulta dinámica con Eloquent + relaciones
        $events = Event::with(['category', 'user'])
            // 1. Filtro por texto (título o ubicación)
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->input('search');
                $query->where(function ($q) use ($search) {
                    $q->where('title', 'like', "%{$search}%")
                      ->orWhere('location', 'like', "%{$search}%");
                });
            })
            // 2. Filtro por categoría (relación category_id)
            ->when($request->filled('category_id'), function ($query) use ($request) {
                $query->where('category_id', $request->input('category_id'));
            })
            // 3. Filtro por precio mínimo
            ->when($request->filled('min_price'), function ($query) use ($request) {
                $query->where('price', '>=', $request->input('min_price'));
            })
            // 4. Filtro por precio máximo
            ->when($request->filled('max_price'), function ($query) use ($request) {
                $query->where('price', '<=', $request->input('max_price'));
            })
            // 5. Filtro por fecha desde
            ->when($request->filled('date_from'), function ($query) use ($request) {
                $query->whereDate('date', '>=', $request->input('date_from'));
            })
            // 6. Filtro por fecha hasta
            ->when($request->filled('date_to'), function ($query) use ($request) {
                $query->whereDate('date', '<=', $request->input('date_to'));
            })
            ->orderBy('date', 'asc')
            ->paginate(9)
            ->withQueryString(); // Mantiene los filtros en la URL al cambiar de página

        return Inertia::render('Events/Index', [
            'events' => $events,
            'categories' => Category::orderBy('name')->get(),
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
