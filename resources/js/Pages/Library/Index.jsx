import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage } from '@inertiajs/react';
import { useState } from 'react';
import CareerProfileList from '@/Components/Library/CareerProfileList';
import PersonalInfoList from '@/Components/Library/PersonalInfoList';
import EducationList from '@/Components/Library/EducationList';
import ExperienceList from '@/Components/Library/ExperienceList';
import ProjectList from '@/Components/Library/ProjectList';
import SkillCategoryList from '@/Components/Library/SkillCategoryList';
import AchievementList from '@/Components/Library/AchievementList';
import CertificationList from '@/Components/Library/CertificationList';
import HobbyList from '@/Components/Library/HobbyList';
import ReferenceList from '@/Components/Library/ReferenceList';

export default function Index({ auth }) {
    const { 
        career_profiles,
        personal_infos,
        educations, 
        experiences, 
        projects,
        skill_categories,
        achievements,
        certifications,
        hobbies,
        references,
        // destructure others 
    } = usePage().props;

    const [activeTab, setActiveTab] = useState('career_profiles');

    const tabs = [
        { id: 'career_profiles', label: 'Career Profiles' },
        { id: 'personal_infos', label: 'Personal Info' },
        { id: 'experience', label: 'Experience' },
        { id: 'education', label: 'Education' },
        { id: 'projects', label: 'Projects' },
        { id: 'skill_categories', label: 'Skills' },
        { id: 'achievements', label: 'Achievements' },
        { id: 'certifications', label: 'Certifications' },
        { id: 'hobbies', label: 'Hobbies' },
        { id: 'references', label: 'References' },
        // Add others
    ];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Content Library</h2>}
        >
            <Head title="Content Library" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg min-h-[600px] flex">
                        
                        {/* Sidebar Tabs */}
                        <div className="w-64 bg-gray-50 border-r border-gray-200 p-4">
                            <nav className="space-y-1">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                                            activeTab === tab.id
                                                ? 'bg-indigo-100 text-indigo-700'
                                                : 'text-gray-900 hover:bg-gray-100'
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </nav>
                        </div>

                        {/* Content Area */}
                        <div className="flex-1 p-8">
                            {activeTab === 'career_profiles' && <CareerProfileList data={career_profiles} />}
                            {activeTab === 'personal_infos' && <PersonalInfoList data={personal_infos} />}
                            {activeTab === 'experience' && <ExperienceList data={experiences} />}
                            {activeTab === 'education' && <EducationList data={educations} />}
                            {activeTab === 'projects' && <ProjectList data={projects} />}
                            {activeTab === 'skill_categories' && <SkillCategoryList data={skill_categories} />}
                            {activeTab === 'achievements' && <AchievementList data={achievements} />}
                            {activeTab === 'certifications' && <CertificationList data={certifications} />}
                            {activeTab === 'hobbies' && <HobbyList data={hobbies} />}
                            {activeTab === 'references' && <ReferenceList data={references} />}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
