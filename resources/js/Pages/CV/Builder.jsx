import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import Checkbox from '@/Components/Checkbox';
import Modal from '@/Components/Modal';
import PrimaryButton from '@/Components/PrimaryButton';
// Import forms
import EducationForm from '@/Components/Library/EducationForm';
import ExperienceForm from '@/Components/Library/ExperienceForm';
import ProjectForm from '@/Components/Library/ProjectForm';
import PersonalInfoForm from '@/Components/Library/PersonalInfoForm';
import CareerProfileForm from '@/Components/Library/CareerProfileForm';
import SkillCategoryForm from '@/Components/Library/SkillCategoryForm';
import AchievementForm from '@/Components/Library/AchievementForm';
import CertificationForm from '@/Components/Library/CertificationForm';
import HobbyForm from '@/Components/Library/HobbyForm';
import ReferenceForm from '@/Components/Library/ReferenceForm';

export default function Builder({ auth, cv, library }) {
    const [activeSection, setActiveSection] = useState(null);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [createType, setCreateType] = useState(null);

    const openCreateModal = (type, sectionType) => {
        setCreateType({ type, sectionType });
        setShowCreateModal(true);
    };

    const closeCreateModal = () => {
        setShowCreateModal(false);
        setCreateType(null);
    };

    // Helper function to format dates as Day/Month/Year
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    };

    // Helper function to format date range
    const formatDateRange = (startDate, endDate, isCurrent = false) => {
        const start = formatDate(startDate);
        const end = isCurrent ? 'Present' : formatDate(endDate);
        return end ? `${start} to ${end}` : start;
    };

    // Helper to check if an item is included in the current CV section
    const isIncluded = (sectionId, type, itemId) => {
        const section = cv.sections.find(s => s.id === sectionId);
        if (!section) return false;
        return section.contents.some(c => c.contentable_type === type && c.contentable_id === itemId);
    };

    const toggleVisibility = (sectionId, isVisible) => {
        const section = cv.sections.find(s => s.id === sectionId);
        router.post(route('cvs.sections.update', cv.id), {
            sections: [{
                id: sectionId,
                order: section.order,
                is_visible: isVisible,
                title: section.title,
            }]
        }, {
            preserveScroll: true,
        });
    };

    const moveSection = (sectionId, direction) => {
        const sections = [...cv.sections];
        const index = sections.findIndex(s => s.id === sectionId);
        if (direction === 'up' && index > 0) {
            [sections[index], sections[index-1]] = [sections[index-1], sections[index]];
        } else if (direction === 'down' && index < sections.length - 1) {
            [sections[index], sections[index+1]] = [sections[index+1], sections[index]];
        }
        const updatedSections = sections.map((s, i) => ({
            id: s.id,
            order: i,
            is_visible: s.is_visible,
            title: s.title,
        }));
        router.post(route('cvs.sections.update', cv.id), {
            sections: updatedSections
        }, {
            preserveScroll: true,
        });
    };

    // Mapping section types to library keys and models - now supports multiple types per section
    const sectionMap = {
        'personal_info': [{ key: 'personal_infos', model: 'App\\Models\\PersonalInfo' }],
        'career_profiles': [{ key: 'career_profiles', model: 'App\\Models\\CareerProfile' }],
        'education': [{ key: 'educations', model: 'App\\Models\\Education' }],
        'experience': [
            { key: 'experiences', model: 'App\\Models\\Experience' },
            { key: 'skill_categories', model: 'App\\Models\\SkillCategory' }
        ],
        'projects': [{ key: 'projects', model: 'App\\Models\\Project' }],
        'skills': [{ key: 'skill_categories', model: 'App\\Models\\SkillCategory' }],
        'achievements': [{ key: 'achievements', model: 'App\\Models\\Achievement' }],
        'certifications': [{ key: 'certifications', model: 'App\\Models\\Certification' }],
        'hobbies': [{ key: 'hobbies', model: 'App\\Models\\Hobby' }],
        'references': [{ key: 'references', model: 'App\\Models\\Reference' }],
        'skill_categories': [{ key: 'skill_categories', model: 'App\\Models\\SkillCategory' }],
        // Add others
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">Builder: {cv.title}</h2>
                    <a href={route('cvs.export', cv.id)} target="_blank" className="bg-indigo-600 text-white px-4 py-2 rounded shadow hover:bg-indigo-700">
                        Download PDF
                    </a>
                </div>
            }
        >
            <Head title={`Builder - ${cv.title}`} />

            <div className="flex h-[calc(100vh-65px)] overflow-hidden">
                {/* Left Sidebar: Controls */}
                <div className="w-96 bg-gray-50 border-r border-gray-200 overflow-y-auto p-4 shrink-0">
                    <h3 className="font-bold text-gray-700 mb-4 uppercase text-xs tracking-wider">Resume Sections</h3>

                    <div className="space-y-2">
                        {cv.sections.map(section => (
                            <div key={section.id} className="border border-gray-200 rounded bg-white">
                                <button
                                    onClick={() => setActiveSection(activeSection === section.id ? null : section.id)}
                                    className="w-full text-left px-4 py-3 font-medium text-gray-800 flex justify-between items-center hover:bg-gray-50"
                                >
                                    {section.title}
                                    <span className="text-gray-400 text-xs transform transition-transform duration-200" style={{ transform: activeSection === section.id ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                        ▼
                                    </span>
                                </button>

                                {activeSection === section.id && (
                                    <div className="p-4 border-t border-gray-100 bg-gray-50">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center space-x-2">
                                                <button 
                                                    onClick={() => moveSection(section.id, 'up')} 
                                                    className="text-gray-400 hover:text-gray-600 px-1"
                                                    disabled={cv.sections.findIndex(s => s.id === section.id) === 0}
                                                >
                                                    ↑
                                                </button>
                                                <button 
                                                    onClick={() => moveSection(section.id, 'down')} 
                                                    className="text-gray-400 hover:text-gray-600 px-1"
                                                    disabled={cv.sections.findIndex(s => s.id === section.id) === cv.sections.length - 1}
                                                >
                                                    ↓
                                                </button>
                                                <Checkbox
                                                    checked={section.is_visible}
                                                    onChange={(e) => toggleVisibility(section.id, e.target.checked)}
                                                />
                                                <span className="ml-2 text-sm text-gray-600">Show this section</span>
                                            </div>
                                        </div>

                                        {/* Content Picker */}
                                        {/* Determine content types for this section */}
                                        {sectionMap[section.section_type] ? (
                                            <div className="space-y-4">
                                                {sectionMap[section.section_type].map((typeConfig, typeIndex) => (
                                                    <div key={typeConfig.key} className="space-y-2">
                                                        <div className="flex justify-between items-center mb-2">
                                                            <span className="text-xs font-medium text-gray-600 capitalize">
                                                                {typeConfig.key.replace('_', ' ')}:
                                                            </span>
                                                            <PrimaryButton 
                                                                onClick={() => openCreateModal(typeConfig.key, section.section_type)}
                                                                className="text-xs px-2 py-1"
                                                            >
                                                                Create New
                                                            </PrimaryButton>
                                                        </div>
                                                        {library[typeConfig.key].map(item => (
                                                            <label key={item.id} className="flex items-start space-x-2 p-2 border rounded bg-white hover:border-indigo-300 cursor-pointer">
                                                                <Checkbox
                                                                    checked={isIncluded(section.id, typeConfig.model, item.id)}
                                                                    onChange={(e) => toggleContent(
                                                                        section.id,
                                                                        typeConfig.model,
                                                                        item.id,
                                                                        e.target.checked
                                                                    )}
                                                                />
                                                                <div className="text-sm">
                                                                    <div className="font-medium">{item.role || item.institution || item.name}</div>
                                                                    <div className="text-gray-500 text-xs">{item.company || item.degree || item.description?.substring(0, 30)}</div>
                                                                </div>
                                                            </label>
                                                        ))}
                                                        {library[typeConfig.key].length === 0 && (
                                                            <p className="text-xs text-gray-500 italic">No items found in library.</p>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-xs text-gray-500">Generic section content not yet supported.</p>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Area: Preview */}
                <div className="flex-1 bg-gray-200 p-8 overflow-y-auto flex justify-center">
                    <div className="bg-white shadow-lg w-[210mm] min-h-[297mm] p-[10mm] origin-top scale-90">
                        {/* Live Preview Content - Header with Personal Info */}
                        <div className="mb-6">
                            {/* Personal Info Header */}
                            {cv.sections
                                .filter(s => s.is_visible && s.section_type === 'personal_info')
                                .map(section => 
                                    section.contents.map(content => {
                                        const item = content.contentable;
                                        const prefs = item.display_preferences || {};
                                        return (
                                            <div key={content.id}>
                                                <div className="flex justify-between items-start mb-4">
                                                    <div className="flex-1">
                                                        {/* First line: Name only */}
                                                        <div className="mb-2">
                                                            {prefs.show_name !== false && item.name && (
                                                                <h1 className="text-3xl font-bold">{item.name}</h1>
                                                            )}
                                                        </div>
                                                        
                                                        {/* Second line: Contact info */}
                                                        <div className="text-sm">
                                                            {[
                                                                (prefs.show_phone !== false && item.phone) ? `Phone: ${item.phone}` : null,
                                                                (prefs.show_email !== false && item.email) ? `Email: ${item.email}` : null,
                                                                (prefs.show_address !== false && item.address) ? `Address: ${item.address}` : null,
                                                            ].filter(Boolean).join(' | ')}
                                                        </div>
                                                    </div>
                                                    
                                                    {/* Image on the right side */}
                                                    {prefs.show_image !== false && item.image_path && (
                                                        <div className="ml-4 flex-shrink-0">
                                                            <img 
                                                                src={`/storage/${item.image_path}`} 
                                                                alt="Profile" 
                                                                className="w-20 h-20 object-cover border border-gray-300"
                                                            />
                                                        </div>
                                                    )}
                                                </div>
                                                
                                                {/* Full width horizontal line */}
                                                <hr className="border-gray-800 w-full my-4" />
                                                
                                                {/* Summary in full width with justified text */}
                                                {item.summary && (
                                                    <div className="w-full">
                                                        <p className="text-sm text-gray-700 text-justify leading-relaxed">{item.summary}</p>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })
                                )
                            }
                            
                            {/* Fallback if no personal info */}
                            {cv.sections.filter(s => s.is_visible && s.section_type === 'personal_info').length === 0 && (
                                <div>
                                    <h1 className="text-3xl font-bold">{auth.user.name}</h1>
                                    <p className="text-sm mt-1">{auth.user.email}</p>
                                </div>
                            )}
                        </div>

                        {/* Other Sections */}
                        {cv.sections
                            .filter(s => s.is_visible && s.section_type !== 'personal_info')
                            .map(section => (
                            <div key={section.id} className="mb-6">
                                {section.contents.length > 0 && (
                                    <>
                                        <h3 className="font-bold uppercase text-sm border-b border-gray-300 mb-2 pb-1">{section.title}</h3>
                                        <div className="space-y-3">
                                            {/* Special handling for skills section - show skills grouped by category */}
                                            {(() => {
                                                if (section.section_type === 'skills') {
                                                    // Show each selected skill category with its skills
                                                    return section.contents.map(content => {
                                                        if (content.contentable_type === 'App\\Models\\SkillCategory') {
                                                            const category = content.contentable;
                                                            const skills = Array.isArray(category.skills) ? category.skills.filter(skill => skill && skill.trim()) : [];
                                                            return skills.length > 0 ? (
                                                                <div key={content.id} className="mb-3">
                                                                    <div className="font-bold text-sm mb-1">{category.name}</div>
                                                                    <div className="text-xs text-gray-700">
                                                                        {skills.join(', ')}
                                                                    </div>
                                                                </div>
                                                            ) : null;
                                                        }
                                                        return null;
                                                    }).filter(Boolean);
                                                } else {
                                                    // Normal rendering for other section types
                                                    return (
                                                        <>
                                                            {section.contents.map(content => {
                                                                const item = content.contentable;
                                                                
                                                                // Special rendering for education
                                                                if (section.section_type === 'education') {
                                                                    return (
                                                                        <div key={content.id}>
                                                                            <div className="flex justify-between font-bold text-sm">
                                                                                <span>{item.institution}</span>
                                                                                <span className="text-xs font-normal text-right">
                                                                                    {formatDateRange(item.start_date, item.end_date, item.is_current)}
                                                                                </span>
                                                                            </div>
                                                                            <div className="text-xs italic mb-1">{item.degree} in {item.field_of_study}</div>
                                                                            {item.result && (
                                                                                <div className="text-xs text-gray-600 mb-1">CGPA: {item.result}</div>
                                                                            )}
                                                                            {item.description && (
                                                                                <p className="text-xs whitespace-pre-line">{item.description}</p>
                                                                            )}
                                                                        </div>
                                                                    );
                                                                }
                                                                
                                                                // Special rendering for experience
                                                                if (section.section_type === 'experience') {
                                                                    return (
                                                                        <div key={content.id}>
                                                                            <div className="flex justify-between font-bold text-sm">
                                                                                <span>{item.role} at {item.company}</span>
                                                                                <span className="text-xs font-normal text-right">
                                                                                    {formatDateRange(item.start_date, item.end_date, item.is_current)}
                                                                                </span>
                                                                            </div>
                                                                            {item.location && (
                                                                                <div className="text-xs italic mb-1">{item.location}</div>
                                                                            )}
                                                                            {item.description && (
                                                                                <p className="text-xs mb-1 whitespace-pre-line">{item.description}</p>
                                                                            )}
                                                                            {item.contributions && Array.isArray(item.contributions) && item.contributions.length > 0 && (
                                                                                <ul className="text-xs mb-1 list-disc list-inside">
                                                                                    {item.contributions.map((contribution, index) => (
                                                                                        <li key={index}>{contribution}</li>
                                                                                    ))}
                                                                                </ul>
                                                                            )}
                                                                            {item.stacks && Array.isArray(item.stacks) && item.stacks.length > 0 && (
                                                                                <div className="text-xs text-gray-600">
                                                                                    <strong>Skills:</strong> {item.stacks.join(', ')}
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    );
                                                                }
                                                                
                                                                // Special rendering for projects
                                                                if (section.section_type === 'projects') {
                                                                    return (
                                                                        <div key={content.id}>
                                                                            <div className="flex justify-between font-bold text-sm">
                                                                                <span>{item.name}</span>
                                                                                <span className="text-xs font-normal text-right">
                                                                                    {formatDateRange(item.start_date, item.end_date)}
                                                                                </span>
                                                                            </div>
                                                                            {item.description && (
                                                                                <p className="text-xs mb-1 whitespace-pre-line">{item.description}</p>
                                                                            )}
                                                                            {item.tech_stack && Array.isArray(item.tech_stack) && item.tech_stack.length > 0 && (
                                                                                <div className="text-xs text-gray-600 mb-1">
                                                                                    <strong>Tech Stack:</strong> {item.tech_stack.join(', ')}
                                                                                </div>
                                                                            )}
                                                                            {(item.link || item.repo_link) && (
                                                                                <div className="text-xs text-blue-600">
                                                                                    {item.link && <a href={item.link} target="_blank" rel="noopener noreferrer" className="mr-2">Live Demo</a>}
                                                                                    {item.repo_link && <a href={item.repo_link} target="_blank" rel="noopener noreferrer">Repository</a>}
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    );
                                                                }

                                                                // Special rendering for career profiles
                                                                if (section.section_type === 'career_profiles') {
                                                                    return (
                                                                        <div key={content.id}>
                                                                            <div className="font-bold text-sm">{item.title}</div>
                                                                        </div>
                                                                    );
                                                                }

                                                                // Special rendering for achievements
                                                                if (section.section_type === 'achievements') {
                                                                    return (
                                                                        <div key={content.id}>
                                                                            <div className="flex justify-between font-bold text-sm">
                                                                                <span>{item.title}</span>
                                                                                <span className="text-xs font-normal text-right">
                                                                                    {item.date ? formatDate(item.date) : ''}
                                                                                </span>
                                                                            </div>
                                                                            {item.organization && (
                                                                                <div className="text-xs italic mb-1">{item.organization}</div>
                                                                            )}
                                                                            {item.description && (
                                                                                <p className="text-xs whitespace-pre-line">{item.description}</p>
                                                                            )}
                                                                        </div>
                                                                    );
                                                                }

                                                                // Special rendering for certifications
                                                                if (section.section_type === 'certifications') {
                                                                    return (
                                                                        <div key={content.id}>
                                                                            <div className="flex justify-between font-bold text-sm">
                                                                                <span>{item.name}</span>
                                                                                <span className="text-xs font-normal text-right">
                                                                                    {item.issue_date ? formatDate(item.issue_date) : ''}
                                                                                </span>
                                                                            </div>
                                                                            <div className="text-xs italic mb-1">{item.organization}</div>
                                                                            {(item.expiration_date || item.credential_id) && (
                                                                                <div className="text-xs text-gray-600">
                                                                                    {item.expiration_date && `Expires: ${formatDate(item.expiration_date)}`}
                                                                                    {item.credential_id && ` | ID: ${item.credential_id}`}
                                                                                </div>
                                                                            )}
                                                                            {item.credential_url && (
                                                                                <div className="text-xs text-blue-600">
                                                                                    <a href={item.credential_url} target="_blank" rel="noopener noreferrer">View Credential</a>
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    );
                                                                }

                                                                // Special rendering for hobbies
                                                                if (section.section_type === 'hobbies') {
                                                                    return (
                                                                        <div key={content.id}>
                                                                            <div className="font-bold text-sm">{item.name}</div>
                                                                            {item.description && (
                                                                                <p className="text-xs whitespace-pre-line mt-1">{item.description}</p>
                                                                            )}
                                                                        </div>
                                                                    );
                                                                }

                                                                // Special rendering for references
                                                                if (section.section_type === 'references') {
                                                                    return (
                                                                        <div key={content.id}>
                                                                            <div className="font-bold text-sm">{item.name}</div>
                                                                            <div className="text-xs italic">{item.role} at {item.company}</div>
                                                                            {(item.email || item.phone) && (
                                                                                <div className="text-xs text-gray-600 mt-1">
                                                                                    {item.email && `Email: ${item.email}`}
                                                                                    {item.phone && ` | Phone: ${item.phone}`}
                                                                                </div>
                                                                            )}
                                                                        </div>
                                                                    );
                                                                }
                                                                
                                                                // Default rendering for other types
                                                                return (
                                                                    <div key={content.id}>
                                                                        <div className="flex justify-between font-bold text-sm">
                                                                            <span>{item.role || item.institution || item.name}</span>
                                                                            <span className="text-xs font-normal text-right">
                                                                                {formatDateRange(item.start_date, item.end_date)}
                                                                            </span>
                                                                        </div>
                                                                        <div className="text-xs italic mb-1">{item.company || item.degree || item.location}</div>
                                                                        <p className="text-xs whitespace-pre-line">{item.description}</p>
                                                                    </div>
                                                                );
                                                            })}
                                                        </>
                                                    );
                                                }
                                            })()}
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Create Modal */}
                <Modal show={showCreateModal} onClose={closeCreateModal}>
                    <div className="p-6">
                        <h4 className="text-lg font-semibold mb-4">
                            Create New {createType?.type?.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </h4>
                        {createType?.type === 'educations' && <EducationForm item={null} onClose={closeCreateModal} />}
                        {createType?.type === 'experiences' && <ExperienceForm item={null} onClose={closeCreateModal} />}
                        {createType?.type === 'projects' && <ProjectForm item={null} onClose={closeCreateModal} />}
                        {createType?.type === 'personal_infos' && <PersonalInfoForm item={null} onClose={closeCreateModal} />}
                        {createType?.type === 'career_profiles' && <CareerProfileForm item={null} onClose={closeCreateModal} />}
                        {createType?.type === 'skill_categories' && <SkillCategoryForm item={null} onClose={closeCreateModal} />}
                        {createType?.type === 'achievements' && <AchievementForm item={null} onClose={closeCreateModal} />}
                        {createType?.type === 'certifications' && <CertificationForm item={null} onClose={closeCreateModal} />}
                        {createType?.type === 'hobbies' && <HobbyForm item={null} onClose={closeCreateModal} />}
                        {createType?.type === 'references' && <ReferenceForm item={null} onClose={closeCreateModal} />}
                        {/* Add other types */}
                    </div>
                </Modal>
            </div>
        </AuthenticatedLayout>
    );
}
