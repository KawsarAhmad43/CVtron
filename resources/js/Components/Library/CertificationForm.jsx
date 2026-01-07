import { useForm } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';

export default function CertificationForm({ item, onClose }) {
    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: item?.name || '',
        organization: item?.organization || '',
        issue_date: item?.issue_date || '',
        expiration_date: item?.expiration_date || '',
        credential_id: item?.credential_id || '',
        credential_url: item?.credential_url || '',
    });

    const submit = (e) => {
        e.preventDefault();
        if (item) {
            put(route('library.update', { type: 'certifications', id: item.id }), {
                onSuccess: () => { reset(); onClose(); }
            });
        } else {
            post(route('library.store', { type: 'certifications' }), {
                onSuccess: () => { reset(); onClose(); }
            });
        }
    };

    return (
        <form onSubmit={submit} className="p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">
                {item ? 'Edit Certification' : 'Add Certification'}
            </h2>

            <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                    <InputLabel value="Certification Name" />
                    <TextInput
                        value={data.name}
                        onChange={e => setData('name', e.target.value)}
                        className="mt-1 block w-full"
                        required
                    />
                    {errors.name && <div className="text-red-500 text-sm">{errors.name}</div>}
                </div>
                <div className="col-span-2">
                    <InputLabel value="Issuing Organization" />
                    <TextInput
                        value={data.organization}
                        onChange={e => setData('organization', e.target.value)}
                        className="mt-1 block w-full"
                        required
                    />
                </div>
                <div>
                    <InputLabel value="Issue Date" />
                    <TextInput
                        type="date"
                        value={data.issue_date}
                        onChange={e => setData('issue_date', e.target.value)}
                        className="mt-1 block w-full"
                    />
                </div>
                <div>
                    <InputLabel value="Expiration Date" />
                    <TextInput
                        type="date"
                        value={data.expiration_date}
                        onChange={e => setData('expiration_date', e.target.value)}
                        className="mt-1 block w-full"
                    />
                </div>
                <div>
                    <InputLabel value="Credential ID" />
                    <TextInput
                        value={data.credential_id}
                        onChange={e => setData('credential_id', e.target.value)}
                        className="mt-1 block w-full"
                    />
                </div>
                <div>
                    <InputLabel value="Credential URL" />
                    <TextInput
                        value={data.credential_url}
                        onChange={e => setData('credential_url', e.target.value)}
                        className="mt-1 block w-full"
                        placeholder="https://..."
                    />
                </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
                <SecondaryButton onClick={onClose} disabled={processing}>Cancel</SecondaryButton>
                <PrimaryButton disabled={processing}>{item ? 'Save Changes' : 'Add Certification'}</PrimaryButton>
            </div>
        </form>
    );
}