import { useForm } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import { useState } from 'react';

export default function ExperienceForm({ item, onClose }) {
    const { data, setData, post, put, processing, errors, reset } = useForm({
        company: item?.company || '',
        role: item?.role || '',
        location: item?.location || '',
        start_date: item?.start_date || '',
        end_date: item?.end_date || '',
        is_current: item?.is_current || false,
        description: item?.description || '',
    });

    const submit = (e) => {
        e.preventDefault();
        if (item) {
            put(route('library.update', { type: 'experiences', id: item.id }), {
                onSuccess: () => { reset(); onClose(); }
            });
        } else {
            post(route('library.store', { type: 'experiences' }), {
                onSuccess: () => { reset(); onClose(); }
            });
        }
    };

    return (
        <form onSubmit={submit} className="p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">
                {item ? 'Edit Experience' : 'Add Experience'}
            </h2>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <InputLabel value="Company" />
                    <TextInput
                        value={data.company}
                        onChange={e => setData('company', e.target.value)}
                        className="mt-1 block w-full"
                        required
                    />
                    {errors.company && <div className="text-red-500 text-sm">{errors.company}</div>}
                </div>
                <div>
                    <InputLabel value="Role" />
                    <TextInput
                        value={data.role}
                        onChange={e => setData('role', e.target.value)}
                        className="mt-1 block w-full"
                        required
                    />
                </div>
                <div>
                    <InputLabel value="Start Date" />
                    <TextInput
                        type="date"
                        value={data.start_date}
                        onChange={e => setData('start_date', e.target.value)}
                        className="mt-1 block w-full"
                    />
                </div>
                <div>
                    <InputLabel value="End Date" />
                    <TextInput
                        type="date"
                        value={data.end_date}
                        onChange={e => setData('end_date', e.target.value)}
                        className="mt-1 block w-full"
                        disabled={data.is_current}
                    />
                </div>
            </div>

            <div className="mt-4">
                <label className="flex items-center">
                    <input
                        type="checkbox"
                        checked={data.is_current}
                        onChange={e => setData('is_current', e.target.checked)}
                        className="rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500"
                    />
                    <span className="ml-2 text-sm text-gray-600">Currently working here</span>
                </label>
            </div>

            <div className="mt-4">
                <InputLabel value="Description" />
                <textarea
                    value={data.description}
                    onChange={e => setData('description', e.target.value)}
                    className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                    rows="3"
                ></textarea>
            </div>

            <div className="mt-6 flex justify-end gap-2">
                <SecondaryButton onClick={onClose} disabled={processing}>Cancel</SecondaryButton>
                <PrimaryButton disabled={processing}>{item ? 'Save Changes' : 'Add Experience'}</PrimaryButton>
            </div>
        </form>
    );
}
