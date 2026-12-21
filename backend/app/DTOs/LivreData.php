<?php

namespace App\DTOs;

readonly class LivreData
{
    public function __construct(
        public string $titre,
        public string $auteur,
        public float $prix,
        public int $quantite,
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            titre: (string) $data['titre'],
            auteur: (string) $data['auteur'],
            prix: (float) $data['prix'],
            quantite: (int) $data['quantite'],
        );
    }

    public function toArray(): array
    {
        return [
            'titre' => $this->titre,
            'auteur' => $this->auteur,
            'prix' => $this->prix,
            'quantite' => $this->quantite,
        ];
    }
}