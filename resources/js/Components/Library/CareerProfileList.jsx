import { useState } from 'react';
import PrimaryButton from '@/Components/PrimaryButton';
import Modal from '@/Components/Modal';
import CareerProfileForm from './CareerProfileForm';
import { router } from '@inertiajs/react';

export default function CareerProfileList({ data }) {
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
        if (confirm('Are you sure you want to delete this career profile?')) {
            router.delete(route('library.destroy', { type: 'career_profiles', id }));
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Career Profiles</h3>
                <PrimaryButton onClick={openCreate}>Add Career Profile</PrimaryButton>
            </div>

            <div className="space-y-4">
                {data.map(item => (
                    <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow relative group">
                        <div className="flex justify-between">
                            <div>
                                <h4 className="font-bold text-gray-900">{item.title}</h4>
                                {item.slug && <p className="text-gray-600">Slug: {item.slug}</p>}
                            </div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
                                <button onClick={() => openEdit(item)} className="text-indigo-600 hover:text-indigo-900">Edit</button>
                                <button onClick={() => deleteItem(item.id)} className="text-red-600 hover:text-red-900">Delete</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <Modal show={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <div className="p-6">
                    <h4 className="text-lg font-semibold mb-4">
                        {editingItem ? 'Edit Career Profile' : 'Create Career Profile'}
                    </h4>
                    <CareerProfileForm
                        item={editingItem}
                        onClose={() => setIsModalOpen(false)}
                    />
                </div>
            </Modal>
        </div>
    );
}