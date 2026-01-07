import { useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { useState, useEffect } from 'react';

export default function SkillCategoryForm({ item, onClose }) {
    const [skills, setSkills] = useState(item?.skills || []);
    const [newSkill, setNewSkill] = useState('');

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: item?.name || '',
        skills: item?.skills || [],
        order: item?.order || 0,
    });

    useEffect(() => {
        setSkills(item?.skills || []);
        reset({
            name: item?.name || '',
            skills: item?.skills || [],
            order: item?.order || 0,
        });
    }, [item, reset]);

    useEffect(() => {
        setData('skills', skills);
    }, [skills, setData]);

    const submit = (e) => {
        e.preventDefault();

        const formData = {
            ...data,
            skills: skills,
        };

        if (item) {
            put(route('library.update', { type: 'skill_categories', id: item.id }), {
                data: formData,
                onSuccess: onClose,
            });
        } else {
            post(route('library.store', { type: 'skill_categories' }), {
                data: formData,
                onSuccess: onClose,
            });
        }
    };

    const addSkill = () => {
        if (newSkill.trim() && !skills.includes(newSkill.trim())) {
            setSkills([...skills, newSkill.trim()]);
            setNewSkill('');
        }
    };

    const removeSkill = (skillToRemove) => {
        setSkills(skills.filter(skill => skill !== skillToRemove));
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addSkill();
        }
    };

    return (
        <form onSubmit={submit} className="space-y-6">
            <div>
                <InputLabel htmlFor="name" value="Category Name" />
                <TextInput
                    id="name"
                    type="text"
                    className="mt-1 block w-full"
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                    required
                />
                <InputError message={errors.name} className="mt-2" />
            </div>

            <div>
                <InputLabel value="Skills" />
                <div className="mt-1 flex space-x-2">
                    <TextInput
                        type="text"
                        className="flex-1"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Add a skill..."
                    />
                    <PrimaryButton type="button" onClick={addSkill}>Add</PrimaryButton>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                        <span
                            key={index}
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800"
                        >
                            {skill}
                            <button
                                type="button"
                                onClick={() => removeSkill(skill)}
                                className="ml-1 inline-flex items-center p-0.5 rounded-full text-indigo-400 hover:bg-indigo-200 hover:text-indigo-500"
                            >
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </span>
                    ))}
                </div>
                <InputError message={errors.skills} className="mt-2" />
            </div>

            <div>
                <InputLabel htmlFor="order" value="Display Order" />
                <TextInput
                    id="order"
                    type="number"
                    className="mt-1 block w-full"
                    value={data.order}
                    onChange={(e) => setData('order', parseInt(e.target.value) || 0)}
                />
                <InputError message={errors.order} className="mt-2" />
            </div>

            <div className="flex justify-end space-x-3">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50"
                >
                    Cancel
                </button>
                <PrimaryButton disabled={processing}>
                    {processing ? 'Saving...' : (item ? 'Update' : 'Create')}
                </PrimaryButton>
            </div>
        </form>
    );
}