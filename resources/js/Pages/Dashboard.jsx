import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react'; // Link + useForm
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import TextInput from '@/Components/TextInput';
import InputLabel from '@/Components/InputLabel';
import Modal from '@/Components/Modal';
import { useState } from 'react';

export default function Dashboard({ auth, profiles }) {
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [isCvModalOpen, setIsCvModalOpen] = useState(false);
    const [selectedProfileId, setSelectedProfileId] = useState(null);

    // Profile Form
    const { data: profileData, setData: setProfileData, post: postProfile, reset: resetProfile, processing: profileProcessing, errors: profileErrors } = useForm({
        title: '',
        slug: '' // optional
    });

    const submitProfile = (e) => {
        e.preventDefault();
        postProfile(route('profiles.store'), {
            onSuccess: () => {
                setIsProfileModalOpen(false);
                resetProfile();
            }
        });
    };

    // CV Form
    const { data: cvData, setData: setCvData, post: postCv, reset: resetCv, processing: cvProcessing, errors: cvErrors } = useForm({
        title: '',
        template_name: 'subtle',
        career_profile_id: '',
    });

    const openCvModal = (profileId) => {
        setSelectedProfileId(profileId);
        setCvData('career_profile_id', profileId);
        setIsCvModalOpen(true);
    };

    const submitCv = (e) => {
        e.preventDefault();
        postCv(route('cvs.store'), {
            onSuccess: () => {
                setIsCvModalOpen(false);
                resetCv();
            }
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">

                    {/* Actions Bar */}
                    <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow">
                        <h3 className="text-lg font-medium text-gray-900">Career Profiles</h3>
                        <PrimaryButton onClick={() => setIsProfileModalOpen(true)}>Create New Profile</PrimaryButton>
                    </div>

                    {/* Profiles List */}
                    {profiles.map(profile => (
                        <div key={profile.id} className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="flex justify-between items-center mb-4 border-b pb-2">
                                <h4 className="text-xl font-bold text-gray-800">{profile.title}</h4>
                                <button onClick={() => openCvModal(profile.id)} className="text-sm bg-indigo-50 text-indigo-700 px-3 py-1 rounded hover:bg-indigo-100 font-medium">
                                    + Create CV for {profile.title}
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {profile.cvs.map(cv => (
                                    <div key={cv.id} className="border border-gray-200 rounded p-4 hover:border-indigo-300 transition-colors">
                                        <div className="flex justify-between items-start">
                                            <h5 className="font-semibold text-gray-900 truncate">{cv.title}</h5>
                                            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded uppercase">{cv.template_name}</span>
                                        </div>
                                        <div className="mt-4 flex space-x-2">
                                            <Link href={route('cvs.builder', cv.id)} className="text-sm text-white bg-indigo-600 px-3 py-1.5 rounded hover:bg-indigo-700">
                                                Edit
                                            </Link>
                                            <a href={route('cvs.export', cv.id)} target="_blank" className="text-sm text-gray-700 bg-gray-100 px-3 py-1.5 rounded hover:bg-gray-200">
                                                PDF
                                            </a>
                                        </div>
                                    </div>
                                ))}
                                {profile.cvs.length === 0 && (
                                    <p className="text-gray-500 text-sm italic col-span-3">No CVs created yet.</p>
                                )}
                            </div>
                        </div>
                    ))}

                    <div className="bg-white p-6 rounded-lg shadow flex justify-center items-center h-32 border-2 border-dashed border-gray-300">
                        <Link href={route('library.index')} className="text-indigo-600 font-medium hover:underline text-lg">
                            Manage Content Library &rarr;
                        </Link>
                    </div>
                </div>
            </div>

            {/* Create Profile Modal */}
            <Modal show={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)}>
                <form onSubmit={submitProfile} className="p-6">
                    <h2 className="text-lg font-medium text-gray-900 mb-4">New Career Profile</h2>
                    <div>
                        <InputLabel value="Profile Title (e.g. Fullstack Engineer)" />
                        <TextInput
                            value={profileData.title}
                            onChange={e => setProfileData('title', e.target.value)}
                            className="mt-1 block w-full"
                            required
                        />
                        {profileErrors.title && <div className="text-red-500 text-sm">{profileErrors.title}</div>}
                    </div>
                    <div className="mt-6 flex justify-end gap-2">
                        <SecondaryButton onClick={() => setIsProfileModalOpen(false)}>Cancel</SecondaryButton>
                        <PrimaryButton disabled={profileProcessing}>Create Profile</PrimaryButton>
                    </div>
                </form>
            </Modal>

            {/* Create CV Modal */}
            <Modal show={isCvModalOpen} onClose={() => setIsCvModalOpen(false)}>
                <form onSubmit={submitCv} className="p-6">
                    <h2 className="text-lg font-medium text-gray-900 mb-4">Create New CV</h2>
                    <div className="space-y-4">
                        <div>
                            <InputLabel value="CV Title (e.g. 2025 Standard)" />
                            <TextInput
                                value={cvData.title}
                                onChange={e => setCvData('title', e.target.value)}
                                className="mt-1 block w-full"
                                required
                            />
                            {cvErrors.title && <div className="text-red-500 text-sm">{cvErrors.title}</div>}
                        </div>
                        <div>
                            <InputLabel value="Template" />
                            <select
                                value={cvData.template_name}
                                onChange={e => setCvData('template_name', e.target.value)}
                                className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                            >
                                <option value="subtle">Subtle (Clean)</option>
                                <option value="modern">Modern (Bold)</option>
                                <option value="academic">Academic (Dense)</option>
                            </select>
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end gap-2">
                        <SecondaryButton onClick={() => setIsCvModalOpen(false)}>Cancel</SecondaryButton>
                        <PrimaryButton disabled={cvProcessing}>Create & Open Builder</PrimaryButton>
                    </div>
                </form>
            </Modal>

        </AuthenticatedLayout>
    );
}
