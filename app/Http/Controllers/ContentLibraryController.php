<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ContentLibraryController extends Controller
{
    private function getModelClass($type)
    {
        return match ($type) {
            'career_profiles' => \App\Models\CareerProfile::class,
            'personal_infos' => \App\Models\PersonalInfo::class,
            'educations' => \App\Models\Education::class,
            'experiences' => \App\Models\Experience::class,
            'projects' => \App\Models\Project::class,
            'achievements' => \App\Models\Achievement::class,
            'certifications' => \App\Models\Certification::class,
            'trainings' => \App\Models\Training::class,
            'hobbies' => \App\Models\Hobby::class,
            'references' => \App\Models\Reference::class,
            'skill_categories' => \App\Models\SkillCategory::class,
            default => null,
        };
    }

    private function getRelationshipMethod($type)
    {
        return match ($type) {
            'career_profiles' => 'careerProfiles',
            'personal_infos' => 'personalInfos',
            'educations' => 'educations',
            'experiences' => 'experiences',
            'projects' => 'projects',
            'achievements' => 'achievements',
            'certifications' => 'certifications',
            'trainings' => 'trainings',
            'hobbies' => 'hobbies',
            'references' => 'references',
            'skill_categories' => 'skillCategories',
            default => null,
        };
    }

    public function index()
    {
        $user = auth()->user();
        return \Inertia\Inertia::render('Library/Index', [
            'career_profiles' => $user->careerProfiles,
            'personal_infos' => $user->personalInfos,
            'educations' => $user->educations,
            'experiences' => $user->experiences,
            'projects' => $user->projects,
            'achievements' => $user->achievements,
            'certifications' => $user->certifications,
            'hobbies' => $user->hobbies,
            'references' => $user->references,
            'skill_categories' => $user->skillCategories,
        ]);
    }

    public function store(Request $request, $type)
    {
        $modelClass = $this->getModelClass($type);
        if (!$modelClass) abort(404);

        $user = auth()->user();
        $relationshipMethod = $this->getRelationshipMethod($type);
        
        if ($type === 'personal_infos') {
            $validated = $request->validate([
                'name' => 'nullable|string',
                'email' => 'nullable|email',
                'phone' => 'nullable|string',
                'address' => 'nullable|string',
                'summary' => 'nullable|string',
                'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
                'social_links' => 'nullable|array',
                'display_preferences' => 'nullable|array',
            ]);

            if ($request->hasFile('image')) {
                $imagePath = $request->file('image')->store('personal-info-images', 'public');
                $validated['image_path'] = $imagePath;
            }

            $user->{$relationshipMethod}()->create($validated);
        } else {
            $user->{$relationshipMethod}()->create($request->all());
        }

        return back()->with('success', 'Item added to library.');
    }

    public function update(Request $request, $type, $id)
    {
        $modelClass = $this->getModelClass($type);
        if (!$modelClass) abort(404);

        $item = $modelClass::where('user_id', auth()->id())->findOrFail($id);

        if ($type === 'personal_infos') {
            $validated = $request->validate([
                'name' => 'nullable|string',
                'email' => 'nullable|email',
                'phone' => 'nullable|string',
                'address' => 'nullable|string',
                'summary' => 'nullable|string',
                'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
                'social_links' => 'nullable|array',
                'display_preferences' => 'nullable|array',
            ]);

            if ($request->hasFile('image')) {
                // Delete old image if exists
                if ($item->image_path) {
                    \Storage::disk('public')->delete($item->image_path);
                }
                $imagePath = $request->file('image')->store('personal-info-images', 'public');
                $validated['image_path'] = $imagePath;
            }

            $item->update($validated);
        } else {
            $item->update($request->all());
        }

        return back()->with('success', 'Item updated.');
    }

    public function destroy($type, $id)
    {
        $modelClass = $this->getModelClass($type);
        if (!$modelClass) abort(404);

        $item = $modelClass::where('user_id', auth()->id())->findOrFail($id);
        $item->delete();

        return back()->with('success', 'Item removed from library.');
    }
}
