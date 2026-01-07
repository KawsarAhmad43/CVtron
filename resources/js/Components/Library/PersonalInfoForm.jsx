import { useForm } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import Textarea from '@/Components/Textarea';
import Checkbox from '@/Components/Checkbox';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';

export default function PersonalInfoForm({ item, onClose }) {
    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: item?.name || '',
        email: item?.email || '',
        phone: item?.phone || '',
        address: item?.address || '',
        summary: item?.summary || '',
        image: null, // For file upload
        social_links: item?.social_links || {},
        display_preferences: item?.display_preferences || {
            show_name: true,
            show_image: true,
            show_address: true,
            show_phone: true,
            show_email: true,
            show_social_links: true,
        },
    });

    const submit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', data.name);
        formData.append('email', data.email);
        formData.append('phone', data.phone);
        formData.append('address', data.address);
        formData.append('summary', data.summary);
        if (data.image) {
            formData.append('image', data.image);
        }
        formData.append('social_links', JSON.stringify(data.social_links));
        formData.append('display_preferences', JSON.stringify(data.display_preferences));

        if (item) {
            formData.append('_method', 'PUT');
            post(route('library.update', { type: 'personal_infos', id: item.id }), {
                data: formData,
                onSuccess: () => { reset(); onClose(); }
            });
        } else {
            post(route('library.store', { type: 'personal_infos' }), {
                data: formData,
                onSuccess: () => { reset(); onClose(); }
            });
        }
    };

    return (
        <form onSubmit={submit} className="p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">
                {item ? 'Edit Personal Info' : 'Add Personal Info'}
            </h2>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <InputLabel value="Name" />
                    <TextInput
                        value={data.name}
                        onChange={e => setData('name', e.target.value)}
                        className="mt-1 block w-full"
                    />
                    {errors.name && <div className="text-red-500 text-sm">{errors.name}</div>}
                </div>
                <div>
                    <InputLabel value="Email" />
                    <TextInput
                        value={data.email}
                        onChange={e => setData('email', e.target.value)}
                        className="mt-1 block w-full"
                        type="email"
                    />
                    {errors.email && <div className="text-red-500 text-sm">{errors.email}</div>}
                </div>
                <div>
                    <InputLabel value="Phone" />
                    <TextInput
                        value={data.phone}
                        onChange={e => setData('phone', e.target.value)}
                        className="mt-1 block w-full"
                    />
                    {errors.phone && <div className="text-red-500 text-sm">{errors.phone}</div>}
                </div>
                <div>
                    <InputLabel value="Address" />
                    <TextInput
                        value={data.address}
                        onChange={e => setData('address', e.target.value)}
                        className="mt-1 block w-full"
                    />
                    {errors.address && <div className="text-red-500 text-sm">{errors.address}</div>}
                </div>
                <div className="col-span-2">
                    <InputLabel value="Summary" />
                    <Textarea
                        value={data.summary}
                        onChange={e => setData('summary', e.target.value)}
                        className="mt-1 block w-full"
                        rows={4}
                    />
                    {errors.summary && <div className="text-red-500 text-sm">{errors.summary}</div>}
                </div>
                <div className="col-span-2">
                    <InputLabel value="Profile Image" />
                    <input
                        type="file"
                        accept="image/*"
                        onChange={e => setData('image', e.target.files[0])}
                        className="mt-1 block w-full"
                    />
                    {errors.image && <div className="text-red-500 text-sm">{errors.image}</div>}
                </div>
            </div>

            <div className="mt-6">
                <h4 className="text-md font-medium text-gray-900 mb-3">Display Preferences</h4>
                <div className="grid grid-cols-2 gap-4">
                    <label className="flex items-center">
                        <Checkbox
                            checked={data.display_preferences.show_name}
                            onChange={e => setData('display_preferences', { ...data.display_preferences, show_name: e.target.checked })}
                        />
                        <span className="ml-2 text-sm">Show Name</span>
                    </label>
                    <label className="flex items-center">
                        <Checkbox
                            checked={data.display_preferences.show_image}
                            onChange={e => setData('display_preferences', { ...data.display_preferences, show_image: e.target.checked })}
                        />
                        <span className="ml-2 text-sm">Show Image</span>
                    </label>
                    <label className="flex items-center">
                        <Checkbox
                            checked={data.display_preferences.show_address}
                            onChange={e => setData('display_preferences', { ...data.display_preferences, show_address: e.target.checked })}
                        />
                        <span className="ml-2 text-sm">Show Address</span>
                    </label>
                    <label className="flex items-center">
                        <Checkbox
                            checked={data.display_preferences.show_phone}
                            onChange={e => setData('display_preferences', { ...data.display_preferences, show_phone: e.target.checked })}
                        />
                        <span className="ml-2 text-sm">Show Phone</span>
                    </label>
                    <label className="flex items-center">
                        <Checkbox
                            checked={data.display_preferences.show_email}
                            onChange={e => setData('display_preferences', { ...data.display_preferences, show_email: e.target.checked })}
                        />
                        <span className="ml-2 text-sm">Show Email</span>
                    </label>
                    <label className="flex items-center">
                        <Checkbox
                            checked={data.display_preferences.show_social_links}
                            onChange={e => setData('display_preferences', { ...data.display_preferences, show_social_links: e.target.checked })}
                        />
                        <span className="ml-2 text-sm">Show Social Links</span>
                    </label>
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