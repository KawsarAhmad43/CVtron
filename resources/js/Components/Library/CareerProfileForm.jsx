import { useForm } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';

export default function CareerProfileForm({ item, onClose }) {
    const { data, setData, post, put, processing, errors, reset } = useForm({
        title: item?.title || '',
        slug: item?.slug || '',
    });

    const submit = (e) => {
        e.preventDefault();
        if (item) {
            put(route('library.update', { type: 'career_profiles', id: item.id }), {
                onSuccess: () => { reset(); onClose(); }
            });
        } else {
            post(route('library.store', { type: 'career_profiles' }), {
                onSuccess: () => { reset(); onClose(); }
            });
        }
    };

    return (
        <form onSubmit={submit} className="p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">
                {item ? 'Edit Career Profile' : 'Add Career Profile'}
            </h2>

            <div className="space-y-4">
                <div>
                    <InputLabel value="Title" />
                    <TextInput
                        value={data.title}
                        onChange={e => setData('title', e.target.value)}
                        className="mt-1 block w-full"
                        required
                    />
                    {errors.title && <div className="text-red-500 text-sm">{errors.title}</div>}
                </div>
                <div>
                    <InputLabel value="Slug (optional)" />
                    <TextInput
                        value={data.slug}
                        onChange={e => setData('slug', e.target.value)}
                        className="mt-1 block w-full"
                    />
                    {errors.slug && <div className="text-red-500 text-sm">{errors.slug}</div>}
                </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
                <SecondaryButton type="button" onClick={onClose}>
                    Cancel
                </SecondaryButton>
                <PrimaryButton type="submit" disabled={processing}>
                    {processing ? 'Saving...' : (item ? 'Update' : 'Create')}
                </PrimaryButton>
            </div>
        </form>
    );
}