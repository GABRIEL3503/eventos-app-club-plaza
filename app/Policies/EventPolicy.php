<?php

namespace App\Policies;

use App\Models\Event;
use App\Models\User;

class EventPolicy
{
    /**
     * Determina si el usuario puede ver el listado de eventos.
     */
    public function viewAny(User $user): bool
    {
        return true;
    }

    /**
     * Determina si el usuario puede ver un evento.
     */
    public function view(User $user, Event $event): bool
    {
        return true;
    }

    /**
     * Determina si el usuario puede crear eventos.
     */
    public function create(User $user): bool
    {
        return $user->hasPermission('events.create');
    }

    /**
     * Determina si puede editar un evento.
     */
    public function update(User $user, Event $event): bool
    {
        // El administrador puede editar cualquier evento.
        if ($user->hasPermission('events.update.any')) {
            return true;
        }

        // El organizador solamente puede editar sus eventos.
        return $user->hasPermission('events.update.own')
            && $event->user_id === $user->id;
    }

    /**
     * Determina si puede eliminar un evento.
     */
    public function delete(User $user, Event $event): bool
    {
        // El administrador puede eliminar cualquier evento.
        if ($user->hasPermission('events.delete.any')) {
            return true;
        }

        // El organizador solamente puede eliminar sus eventos.
        return $user->hasPermission('events.delete.own')
            && $event->user_id === $user->id;
    }

    /**
     * Determina si puede restaurar un evento.
     */
    public function restore(User $user, Event $event): bool
    {
        return false;
    }

    /**
     * Determina si puede eliminarlo permanentemente.
     */
    public function forceDelete(User $user, Event $event): bool
    {
        return false;
    }
}
