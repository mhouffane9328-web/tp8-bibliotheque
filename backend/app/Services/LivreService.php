<?php

namespace App\Services;

use App\DTOs\LivreData;
use App\Models\Livre;
use Illuminate\Database\Eloquent\Collection;

class LivreService
{
    public function getAll(): Collection
    {
        return Livre::query()->latest('id')->get();
    }

    public function getById(int $id): Livre
    {
        return Livre::query()->findOrFail($id);
    }

    public function create(LivreData $data): Livre
    {
        return Livre::query()->create($data->toArray());
    }

    public function update(int $id, LivreData $data): Livre
    {
        $livre = $this->getById($id);
        $livre->update($data->toArray());

        return $livre->fresh();
    }

    public function delete(int $id): void
    {
        $livre = $this->getById($id);
        $livre->delete();
    }
}