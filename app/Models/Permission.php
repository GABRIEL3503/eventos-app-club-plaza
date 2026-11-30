<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Permission extends Model
{
    protected $fillable = ['name', 'label'];

    // Un permiso puede estar en muchos roles
    public function roles()
    {
        return $this->belongsToMany(Role::class);
    }
}