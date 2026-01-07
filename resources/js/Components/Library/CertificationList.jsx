import { useState } from 'react';
import PrimaryButton from '@/Components/PrimaryButton';
import Modal from '@/Components/Modal';
import CertificationForm from './CertificationForm';
import { router } from '@inertiajs/react';

export default function CertificationList({ data }) {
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
        if (confirm('Are you sure you want to delete this certification?')) {
            router.delete(route('library.destroy', { type: 'certifications', id }));
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Certifications</h3>
                <PrimaryButton onClick={openCreate}>Add Certification</PrimaryButton>
            </div>

            <div className="space-y-4">
                {data.map(item => (
                    <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow relative group">
                        <div className="flex justify-between">
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900 mb-2">{item.name}</h4>
                                <div className="text-sm text-gray-600 mb-1">{item.organization}</div>
                                {item.issue_date && (
                                    <div className="text-sm text-gray-500 mb-1">
                                        Issued: {new Date(item.issue_date).toLocaleDateString()}
                                        {item.expiration_date && ` - Expires: ${new Date(item.expiration_date).toLocaleDateString()}`}
                                    </div>
                                )}
                                {item.credential_id && (
                                    <div className="text-sm text-gray-500 mb-1">Credential ID: {item.credential_id}</div>
                                )}
                                {item.credential_url && (
                                    <div className="text-sm text-blue-600">
                                        <a href={item.credential_url} target="_blank" rel="noopener noreferrer">View Credential</a>
                                    </div>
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
                <CertificationForm
                    item={editingItem}
                    onClose={() => setIsModalOpen(false)}
                />
            </Modal>
        </div>
    );
}