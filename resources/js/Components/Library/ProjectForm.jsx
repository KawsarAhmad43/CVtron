import { useForm } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';

export default function ProjectForm({ item, onClose }) {
    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: item?.name || '',
        description: item?.description || '',
        link: item?.link || '',
        repo_link: item?.repo_link || '',
        tech_stack: item?.tech_stack ? item.tech_stack.join(', ') : '',
    });

    const submit = (e) => {
        e.preventDefault();

        // Transform the tech_stack string back to an array
        const payload = {
            ...data,
            tech_stack: data.tech_stack.split(',').map(s => s.trim()).filter(Boolean)
        };

        if (item) {
            // We use the useForm 'put' but need to pass data manually? 
            // Inertia useForm put(url, options) uses the internal data.
            // We need to use transform() if we want to modify data before submit 
            // OR simpler: use the setData then post in useEffect? No.

            // Allow me to use the Inertia router direct method to avoid useForm rigidness here
            // OR just update the data state to array? No, input expects string.

            // Standard Pattern:
            item._method = 'PUT'; // spoofing not needed for put helper
            put(route('library.update', { type: 'projects', id: item.id }), {
                onSuccess: () => { reset(); onClose(); },
                // Transformation not directly supported in helper options easily without transform hook
                // Let's rely on backend to handle string or array?
                // No, better to handle in onBefore?
                // Let's use the transform callback
            });
        }
    };

    // Actually, Inertia useForm has a transform method!
    /*
    const { transform } = useForm(...)
    transform((data) => ({
        ...data,
        tech_stack: data.tech_stack.split(',').map(s => s.trim()).filter(Boolean),
    }))
    */

    // Let's re-declare with the transform pattern
    // However, I cannot re-declare inside the component easily in this text block.
    // I will use a refactored version below.
    return (
        <ProjectFormContent item={item} onClose={onClose} />
    );
}

function ProjectFormContent({ item, onClose }) {
    const { data, setData, post, put, processing, errors, reset, transform } = useForm({
        name: item?.name || '',
        description: item?.description || '',
        link: item?.link || '',
        repo_link: item?.repo_link || '',
        tech_stack: item?.tech_stack ? item.tech_stack.join(', ') : '',
    });

    transform((data) => ({
        ...data,
        tech_stack: data.tech_stack.split(',').map(s => s.trim()).filter(Boolean),
    }));

    const submit = (e) => {
        e.preventDefault();
        if (item) {
            put(route('library.update', { type: 'projects', id: item.id }), {
                onSuccess: () => { reset(); onClose(); }
            });
        } else {
            post(route('library.store', { type: 'projects' }), {
                onSuccess: () => { reset(); onClose(); }
            });
        }
    };

    return (
        <form onSubmit={submit} className="p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">
                {item ? 'Edit Project' : 'Add Project'}
            </h2>

            <div className="grid grid-cols-1 gap-4">
                <div>
                    <InputLabel value="Project Name" />
                    <TextInput
                        value={data.name}
                        onChange={e => setData('name', e.target.value)}
                        className="mt-1 block w-full"
                        required
                    />
                    {errors.name && <div className="text-red-500 text-sm">{errors.name}</div>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <InputLabel value="Live Link" />
                        <TextInput
                            value={data.link}
                            onChange={e => setData('link', e.target.value)}
                            className="mt-1 block w-full"
                        />
                    </div>
                    <div>
                        <InputLabel value="Repo Link" />
                        <TextInput
                            value={data.repo_link}
                            onChange={e => setData('repo_link', e.target.value)}
                            className="mt-1 block w-full"
                        />
                    </div>
                </div>

                <div>
                    <InputLabel value="Tech Stack (comma separated)" />
                    <TextInput
                        value={data.tech_stack}
                        onChange={e => setData('tech_stack', e.target.value)}
                        className="mt-1 block w-full"
                        placeholder="Laravel, React, Tailwind"
                    />
                </div>

                <div>
                    <InputLabel value="Description" />
                    <textarea
                        value={data.description}
                        onChange={e => setData('description', e.target.value)}
                        className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                        rows="3"
                    ></textarea>
                </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
                <SecondaryButton onClick={onClose} disabled={processing}>Cancel</SecondaryButton>
                <PrimaryButton disabled={processing}>{item ? 'Save Changes' : 'Add Project'}</PrimaryButton>
            </div>
        </form>
    )
}
