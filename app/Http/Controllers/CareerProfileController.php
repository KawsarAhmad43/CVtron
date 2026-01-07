<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\CareerProfile;
use Inertia\Inertia;

class CareerProfileController extends Controller
{
    public function index()
    {
        return Inertia::render('Profiles/Index', [
            'profiles' => auth()->user()->careerProfiles
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
        ]);

        auth()->user()->careerProfiles()->create($validated);
        return back();
    }

    public function destroy(CareerProfile $careerProfile)
    {
        // Authorization via policy or check user_id
        if ($careerProfile->user_id !== auth()->id()) abort(403);
        $careerProfile->delete();
        return back();
    }
}
