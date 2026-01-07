import { useForm } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import Textarea from '@/Components/Textarea';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';

export default function AchievementForm({ item, onClose }) {
    const { data, setData, post, put, processing, errors, reset } = useForm({
        title: item?.title || '',
        organization: item?.organization || '',
        date: item?.date || '',
        description: item?.description || '',
    });

    const submit = (e) => {
        e.preventDefault();
        if (item) {
            put(route('library.update', { type: 'achievements', id: item.id }), {
                onSuccess: () => { reset(); onClose(); }
            });
        } else {
            post(route('library.store', { type: 'achievements' }), {
                onSuccess: () => { reset(); onClose(); }
            });
        }
    };

    return (
        <form onSubmit={submit} className="p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">
                {item ? 'Edit Achievement' : 'Add Achievement'}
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
                    <InputLabel value="Organization" />
                    <TextInput
                        value={data.organization}
                        onChange={e => setData('organization', e.target.value)}
                        className="mt-1 block w-full"
                    />
                </div>
                <div>
                    <InputLabel value="Date" />
                    <TextInput
                        type="date"
                        value={data.date}
                        onChange={e => setData('date', e.target.value)}
                        className="mt-1 block w-full"
                    />
                </div>
                <div>
                    <InputLabel value="Description" />
                    <Textarea
                        value={data.description}
                        onChange={e => setData('description', e.target.value)}
                        className="mt-1 block w-full"
                        rows={3}
                    />
                </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
                <SecondaryButton onClick={onClose} disabled={processing}>Cancel</SecondaryButton>
                <PrimaryButton disabled={processing}>{item ? 'Save Changes' : 'Add Achievement'}</PrimaryButton>
            </div>
        </form>
    );
}