import { useState } from 'react';
import PrimaryButton from '@/Components/PrimaryButton';
import Modal from '@/Components/Modal';
import PersonalInfoForm from './PersonalInfoForm';
import { router } from '@inertiajs/react';

export default function PersonalInfoList({ data }) {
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
        if (confirm('Are you sure you want to delete this personal info?')) {
            router.delete(route('library.destroy', { type: 'personal_infos', id }));
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Personal Information</h3>
                <PrimaryButton onClick={openCreate}>Add Personal Info</PrimaryButton>
            </div>

            <div className="space-y-4">
                {data.map(item => (
                    <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow relative group">
                        <div className="flex justify-between">
                            <div>
                                <h4 className="font-bold text-gray-900">{item.name}</h4>
                                <p className="text-gray-600">{item.email}</p>
                                {item.phone && <p className="text-gray-600">{item.phone}</p>}
                                {item.address && <p className="text-gray-600">{item.address}</p>}
                                {item.summary && <p className="text-sm text-gray-500 mt-2 line-clamp-2">{item.summary}</p>}
                                {item.image_path && (
                                    <img 
                                        src={`/storage/${item.image_path}`} 
                                        alt="Profile" 
                                        className="w-16 h-16 rounded-full mt-2 object-cover"
                                    />
                                )}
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
                        {editingItem ? 'Edit Personal Info' : 'Create Personal Info'}
                    </h4>
                    <PersonalInfoForm
                        item={editingItem}
                        onClose={() => setIsModalOpen(false)}
                    />
                </div>
            </Modal>
        </div>
    );
}