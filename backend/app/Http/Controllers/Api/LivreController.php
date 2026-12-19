<?php

namespace App\Http\Controllers\Api;

use App\DTOs\LivreData;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreLivreRequest;
use App\Http\Requests\UpdateLivreRequest;
use App\Http\Resources\LivreResource;
use App\Services\LivreService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;

class LivreController extends Controller
{
    public function __construct(
        private readonly LivreService $livreService,
    ) {}

    public function index(): AnonymousResourceCollection
    {
        return LivreResource::collection($this->livreService->getAll());
    }

    public function show(int $id): LivreResource
    {
        return new LivreResource($this->livreService->getById($id));
    }

    public function store(StoreLivreRequest $request): JsonResponse
    {
        $livre = $this->livreService->create(
            LivreData::fromArray($request->validated())
        );

        return (new LivreResource($livre))
            ->response()
            ->setStatusCode(Response::HTTP_CREATED);
    }

    public function update(UpdateLivreRequest $request, int $id): LivreResource
    {
        $current = $this->livreService->getById($id);

        $merged = [
            'titre' => $request->validated('titre', $current->titre),
            'auteur' => $request->validated('auteur', $current->auteur),
            'prix' => $request->validated('prix', $current->prix),
            'quantite' => $request->validated('quantite', $current->quantite),
        ];

        $livre = $this->livreService->update(
            $id,
            LivreData::fromArray($merged)
        );

        return new LivreResource($livre);
    }

    public function destroy(int $id): Response
    {
        $this->livreService->delete($id);

        return response()->noContent();
    }
}