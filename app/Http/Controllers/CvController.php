<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Cv;
use App\Models\CvSection;
use App\Models\CvContent;
use Inertia\Inertia;

class CvController extends Controller
{
    public function index()
    {
        return Inertia::render('CV/Index', [
            'cvs' => Cv::whereHas('careerProfile', function ($q) {
                $q->where('user_id', auth()->id());
            })->with('careerProfile')->get()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'career_profile_id' => 'required|exists:career_profiles,id',
            'title' => 'required|string',
            'template_name' => 'required|string',
        ]);

        $cv = Cv::create($validated);

        // Initialize Default Sections
        $defaultSections = ['Personal Info', 'Career Profiles', 'Education', 'Experience', 'Projects', 'Skills', 'Achievements', 'Certifications', 'Hobbies', 'References'];
        foreach ($defaultSections as $index => $section) {
            $cv->sections()->create([
                'title' => $section,
                'section_type' => \Illuminate\Support\Str::slug($section, '_'),
                'order' => $index,
                'is_visible' => true,
            ]);
        }

        return redirect()->route('cvs.builder', $cv);
    }

    public function builder(Cv $cv)
    {
        $cv->load(['sections.contents.contentable', 'careerProfile']);
        $user = auth()->user();
        
        // Load User Library for the Picker
        $library = [
            'personal_infos' => $user->personalInfos,
            'career_profiles' => $user->careerProfiles,
            'educations' => $user->educations,
            'experiences' => $user->experiences,
            'projects' => $user->projects,
            'achievements' => $user->achievements,
            'certifications' => $user->certifications,
            'hobbies' => $user->hobbies,
            'references' => $user->references,
            'skill_categories' => $user->skillCategories,
        ];

        return Inertia::render('CV/Builder', [
            'cv' => $cv,
            'library' => $library,
        ]);
    }

    public function updateSections(Request $request, Cv $cv)
    {
        // Expecting array of sections with order and visibility
        $sections = $request->input('sections'); // [{id, order, is_visible, title}]
        if ($sections) {
            foreach ($sections as $s) {
                CvSection::where('id', $s['id'])->where('cv_id', $cv->id)->update([
                    'order' => $s['order'],
                    'is_visible' => $s['is_visible'],
                    'title' => $s['title'] ?? null, // Allow renaming titles
                ]);
            }
        }
        return back();
    }

    public function updateContent(Request $request, Cv $cv)
    {
        // Logic to add/remove content to a section
        // Action: 'add' or 'remove'
        // section_id, contentable_type, contentable_id
        
        $action = $request->input('action');
        $sectionId = $request->input('section_id');

        $section = $cv->sections()->findOrFail($sectionId);

        if ($action === 'add') {
             $section->contents()->create([
                'contentable_type' => $request->input('contentable_type'),
                'contentable_id' => $request->input('contentable_id'),
                'order' => 99, // default to end
             ]);
        } elseif ($action === 'remove') {
             // We remove the CvContent record
             $contentId = $request->input('cv_content_id');
             if($contentId) {
                 CvContent::where('id', $contentId)->where('cv_section_id', $section->id)->delete();
             }
        }

        return back();
    }
}
