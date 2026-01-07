import { useForm } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';

export default function EducationForm({ item, onClose }) {
    const { data, setData, post, put, processing, errors, reset } = useForm({
        institution: item?.institution || '',
        degree: item?.degree || '',
        field_of_study: item?.field_of_study || '',
        start_date: item?.start_date || '',
        end_date: item?.end_date || '',
        result: item?.result || '',
    });

    const submit = (e) => {
        e.preventDefault();
        if (item) {
            put(route('library.update', { type: 'educations', id: item.id }), {
                onSuccess: () => { reset(); onClose(); }
            });
        } else {
            post(route('library.store', { type: 'educations' }), {
                onSuccess: () => { reset(); onClose(); }
            });
        }
    };

    return (
        <form onSubmit={submit} className="p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">
                {item ? 'Edit Education' : 'Add Education'}
            </h2>

            <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                    <InputLabel value="Institution" />
                    <TextInput
                        value={data.institution}
                        onChange={e => setData('institution', e.target.value)}
                        className="mt-1 block w-full"
                        required
                    />
                    {errors.institution && <div className="text-red-500 text-sm">{errors.institution}</div>}
                </div>
                <div>
                    <InputLabel value="Degree" />
                    <TextInput
                        value={data.degree}
                        onChange={e => setData('degree', e.target.value)}
                        className="mt-1 block w-full"
                        required
                    />
                </div>
                <div>
                    <InputLabel value="Field of Study" />
                    <TextInput
                        value={data.field_of_study}
                        onChange={e => setData('field_of_study', e.target.value)}
                        className="mt-1 block w-full"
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
                    />
                </div>
                <div>
                    <InputLabel value="Result (Optional)" />
                    <TextInput
                        value={data.result}
                        onChange={e => setData('result', e.target.value)}
                        className="mt-1 block w-full"
                        placeholder="GPA 3.8/4.0"
                    />
                </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
                <SecondaryButton onClick={onClose} disabled={processing}>Cancel</SecondaryButton>
                <PrimaryButton disabled={processing}>{item ? 'Save Changes' : 'Add Education'}</PrimaryButton>
            </div>
        </form>
    );
}
