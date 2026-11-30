<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Role extends Model
{
    protected $fillable = ['name', 'label'];

    // Un rol lo tienen muchos usuarios
    public function users()
    {
        return $this->belongsToMany(User::class);
    }

    // Un rol tiene muchos permisos
    public function permissions()
    {
        return $this->belongsToMany(Permission::class);
    }
}