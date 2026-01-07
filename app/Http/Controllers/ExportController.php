<?php

namespace App\Http\Controllers;

use App\Models\Cv;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;

class ExportController extends Controller
{
    public function export(Cv $cv)
    {
        // Load only visible sections and their content
        $cv->load(['careerProfile.user', 'sections' => function ($q) {
            $q->where('is_visible', true)->orderBy('order');
        }, 'sections.contents' => function ($q) {
            $q->orderBy('order');
        }, 'sections.contents.contentable']);

        $data = [
            'cv' => $cv,
            'user' => $cv->careerProfile->user,
        ];

        // Default to 'subtle' template if not found
        $template = $cv->template_name ?: 'subtle';
        
        $pdf = Pdf::loadView("cv.templates.{$template}", $data);
        
        return $pdf->stream("{$cv->title}.pdf");
    }
}
