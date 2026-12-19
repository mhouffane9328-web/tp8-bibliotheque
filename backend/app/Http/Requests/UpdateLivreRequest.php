<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateLivreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $isPut = $this->isMethod('put');
        $presence = $isPut ? ['required'] : ['sometimes', 'required'];

        return [
            'titre' => [...$presence, 'string', 'max:255'],
            'auteur' => [...$presence, 'string', 'max:255'],
            'prix' => [...$presence, 'numeric', 'min:0'],
            'quantite' => [...$presence, 'integer', 'min:0'],
        ];
    }
}