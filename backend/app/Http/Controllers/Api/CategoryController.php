<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CategoryCourse;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    /**
     * Affiche une liste de toutes les catégories.
     */
    public function index()
    {
        // MODIFIÉ: Sélection explicite des champs _fr et _en pour le nom, slug et description
        $categories = CategoryCourse::withCount('courses')->get([
            'id', 
            'name_fr', 
            'name_en', 
            'slug_fr', 
            'slug_en',
            'description_fr', // Assurez-vous d'inclure si besoin dans le frontend
            'description_en'  // Assurez-vous d'inclure si besoin dans le frontend
        ]);

        return response()->json(['categories' => $categories]);
    }
}
