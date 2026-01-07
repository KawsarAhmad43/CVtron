import { useState } from 'react';
import PrimaryButton from '@/Components/PrimaryButton';
import Modal from '@/Components/Modal';
import ProjectForm from './ProjectForm';
import { router } from '@inertiajs/react';

export default function ProjectList({ data }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    const openCreate = () => {
        setEditingItem(null);
        setIsModalOpen(true);
    };

    const openEdit = (item) => {
        setEditingItem(item);
        setIsModalOpen(true);
    };

    const deleteItem = (id) => {
        if (confirm('Are you sure you want to delete this item?')) {
            router.delete(route('library.destroy', { type: 'projects', id }));
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Projects</h3>
                <PrimaryButton onClick={openCreate}>Add Project</PrimaryButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.map(item => (
                    <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow relative group">
                        <div className="flex justify-between items-start">
                            <div>
                                <h4 className="font-bold text-gray-900 text-lg">{item.name}</h4>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {item.tech_stack && item.tech_stack.map((stack, i) => (
                                        <span key={i} className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded">
                                            {stack}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-gray-600 mt-2 text-sm line-clamp-2">{item.description}</p>
                                <div className="flex gap-4 mt-3 text-sm">
                                    {item.link && <a href={item.link} target="_blank" className="text-indigo-600 hover:underline">Live Preview</a>}
                                    {item.repo_link && <a href={item.repo_link} target="_blank" className="text-indigo-600 hover:underline">Repository</a>}
                                </div>
                            </div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex flex-col space-y-2">
                                <button onClick={() => openEdit(item)} className="text-indigo-600 hover:text-indigo-900 text-sm">Edit</button>
                                <button onClick={() => deleteItem(item.id)} className="text-red-600 hover:text-red-900 text-sm">Delete</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {data.length === 0 && (
                <p className="text-gray-500 italic text-center py-8">No projects added yet.</p>
            )}

            <Modal show={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <ProjectForm item={editingItem} onClose={() => setIsModalOpen(false)} />
            </Modal>
        </div>
    );
}
