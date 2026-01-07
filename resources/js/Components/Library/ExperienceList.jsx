import { useState } from 'react';
import PrimaryButton from '@/Components/PrimaryButton';
import Modal from '@/Components/Modal';
import ExperienceForm from './ExperienceForm';
import { router } from '@inertiajs/react'; // Correct import for router

export default function ExperienceList({ data }) {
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
            router.delete(route('library.destroy', { type: 'experiences', id }));
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Experience History</h3>
                <PrimaryButton onClick={openCreate}>Add Experience</PrimaryButton>
            </div>

            <div className="space-y-4">
                {data.map(item => (
                    <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow relative group">
                        <div className="flex justify-between">
                            <div>
                                <h4 className="font-bold text-gray-900">{item.role}</h4>
                                <p className="text-gray-600">{item.company} &bull; {item.location}</p>
                                <p className="text-sm text-gray-500 mt-1">
                                    {item.start_date} - {item.is_current ? 'Present' : item.end_date}
                                </p>
                            </div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
                                <button onClick={() => openEdit(item)} className="text-indigo-600 hover:text-indigo-900">Edit</button>
                                <button onClick={() => deleteItem(item.id)} className="text-red-600 hover:text-red-900">Delete</button>
                            </div>
                        </div>
                    </div>
                ))}
                {data.length === 0 && (
                    <p className="text-gray-500 italic text-center py-8">No experience added yet.</p>
                )}
            </div>

            <Modal show={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <ExperienceForm item={editingItem} onClose={() => setIsModalOpen(false)} />
            </Modal>
        </div>
    );
}
