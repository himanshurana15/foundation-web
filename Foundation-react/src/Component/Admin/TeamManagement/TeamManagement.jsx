/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { PlusCircle, Edit, Trash2, Search } from 'lucide-react';
import TeamForm from './TeamForm';


const TeamsPage = () => {
    const [members, setMembers] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentMember, setCurrentMember] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');


    const API_URL = 'http://localhost:8081/api/teams';

    useEffect(() => {
        fetchMembers();
    }, []);

    const fetchMembers = async () => {
        try {
            const response = await axios.get(`${API_URL}/all`);
            setMembers(response.data);
        } catch (error) {
            toast.error("Could not fetch team members.");
        }
    };

    const openModal = (member = null) => {
        setCurrentMember(member);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentMember(null);
    };

    const handleSave = async (data, memberId) => {
        try {
            if (memberId) {
                await axios.post(`${API_URL}/update/${memberId}`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
                toast.success("Member updated successfully!");
            } else {
                await axios.post(API_URL, data, { headers: { 'Content-Type': 'multipart/form-data' } });
                toast.success("Member created successfully!");
            }
            fetchMembers();
            closeModal();
        } catch (error) {
            toast.error("Failed to save member.");
            console.error(error);
        }
    };

    const handleStatusToggle = async (member) => {
        const confirmationMessage = member.status === 'Active'
            ? 'Are you sure you want to inactivate this member?'
            : 'Are you sure you want to activate this member?';
        if (window.confirm(confirmationMessage)) {
            try {
                await axios.post(`${API_URL}/${member.memberId}/toggle-status`);
                toast.success("Member status updated successfully!");
                fetchMembers(); 
            } catch (error) {
                toast.error("Failed to update status.");
            }
        }
    };

    const filteredMembers = members.filter(member => {
        const matchesSearch = member.fullName.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All' || member.status === statusFilter;
        return matchesSearch && matchesStatus;
    });


    return (
        <>
            <ToastContainer />
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Team Management</h2>
                    <button onClick={() => openModal()} className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                        <PlusCircle className="w-5 h-5 mr-2" /> Add Member
                    </button>
                </div>
                <div className="mb-6 flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-grow">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                        <input
                            type="text"
                            placeholder="Search by name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-3 py-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none"
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none "
                    >
                        <option value="All">All Statuses</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                        <option value="Pending">Pending</option>
                    </select>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead><tr className="bg-gray-50 border-b"><th className="p-3">Member</th><th className="p-3">Gender</th><th className="p-3">Contact</th><th className="p-3">Age</th><th className="p-3">Status</th><th className="p-3">Actions</th></tr></thead>
                        <tbody>
                            {filteredMembers.map(member => (
                                <tr key={member.memberId} className="border-b">
                                    <td className="p-3">
                                        <div className="flex items-center space-x-3">
                                            <img src={`${API_URL}/image/${member.imagePath}`} alt={member.fullName} className="w-12 h-12 rounded-full object-cover" />
                                            <div>
                                                <div className="font-bold">{member.fullName}</div>
                                                <div className="text-gray-500">{member.designation}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-3">
                                        <div>{member.gender}</div>
                                    </td>
                                    <td className="p-3">
                                        <div>{member.email}</div>
                                        <div className="text-gray-500">{member.phoneNumber}</div>
                                    </td>
                                    <td className="p-3">
                                        <div>{member.age}</div>
                                    </td>
                                    <td className="p-3">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${member.status === 'Active' ? 'bg-green-100 text-green-800' :
                                            member.status === 'Inactive' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {member.status}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        <div className="flex space-x-2">
                                            <button onClick={() => openModal(member)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-full"><Edit className="w-4 h-4" /></button>
                                            <button onClick={() => handleStatusToggle(member)} className="p-2 text-red-600 hover:bg-red-100 rounded-full"><Trash2 className="w-4 h-4" /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {isModalOpen && <TeamForm member={currentMember} onSave={handleSave} onClose={closeModal} />}
            </div>
        </>
    );
};

export default TeamsPage;

