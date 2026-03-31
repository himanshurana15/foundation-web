import React, { useState } from 'react'

const TeamForm = ({ member, onSave, onClose }) => {

    const [formData, setFormData] = useState({
        fullName: member?.fullName || '',
        designation: member?.designation || '',
        email: member?.email || '',
        phoneNumber: member?.phoneNumber || '',
        address: member?.address || '',
        age: member?.age || '',
        gender: member?.gender || 'Male',
        qualification: member?.qualification || '',
        experienceDetails: member?.experienceDetails || '',
        joiningDate: member?.joiningDate ? new Date(member.joiningDate).toISOString().split('T')[0] : '',
        status: member?.status || 'Active',
    });
    const [imageFile, setImageFile] = useState(null);

    const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    const handleFileChange = (e) => setImageFile(e.target.files[0]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = new FormData();
        for (const key in formData) {
            data.append(key, formData[key]);
        }
        if (imageFile) {
            data.append('imageFile', imageFile);
        }
        onSave(data, member?.memberId);
    };


    return (
        <div className="fixed inset-0 bg-cyan-900/20 backdrop-blur-md flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">

                    <div className="p-6 border-b">
                        <h2 className="text-2xl font-bold">{member ? 'Edit Team Member' : 'Add New Member'}</h2>
                    </div>

                    <div className="p-6 overflow-y-auto flex-grow">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full Name *" required className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none" />
                            <input name="designation" value={formData.designation} onChange={handleChange} placeholder="Designation *" required className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none" />
                            <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email *" required className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none" />
                            <input name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} placeholder="Phone Number" className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none" />
                            <input name="age" type="number" value={formData.age} onChange={handleChange} placeholder="Age" className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none" />
                            <select name="gender" value={formData.gender} onChange={handleChange} className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none">
                                <option>Male</option>
                                <option>Female</option>
                                <option>Other</option>
                            </select>
                            <input name="joiningDate" value={formData.joiningDate} onChange={handleChange} type="date" className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none" />
                            <div className="md:col-span-2 space-y-4">
                                <textarea name="address" value={formData.address} onChange={handleChange} placeholder="Address" className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none" />
                                <textarea name="qualification" value={formData.qualification} onChange={handleChange} placeholder="Qualifications" className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none" />
                                <textarea name="experienceDetails" value={formData.experienceDetails} onChange={handleChange} placeholder="Experience Details" className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none" />
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Profile Image</label>
                                    <input type="file" name="imageFile" onChange={handleFileChange} className="w-full p-3 border-2 border-dashed border-gray-300 rounded focus:border-green-400 focus:outline-none" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-100 px-6 py-3 flex justify-end space-x-3 border-t">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 rounded-md">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md">Save</button>
                    </div>
                </form>
            </div>
        </div>)
}

export default TeamForm