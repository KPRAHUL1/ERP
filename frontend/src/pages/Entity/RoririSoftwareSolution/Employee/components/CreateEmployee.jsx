import React, { useState } from 'react';
import { X, User, Calendar, Phone, Mail, MapPin } from 'lucide-react';
import Select from '../../../../../components/ui/Select';
import Textarea from '../../../../../components/ui/Textarea';
import Modal from '../../../../../components/ui/Model';
import Input from '../../../../../components/ui/Input';

const CreateEmployeeModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    gender: '',
    phone: '',
    personalEmail: '',
    companyEmail: '',
    role: '',
    dateOfJoining: '',
    address: '',
    maritalStatus: '',
    bloodGroup: ''
  });
  const [errors, setErrors] = useState({});

  const genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' }
  ];

  const roleOptions = [
    { value: 'developer', label: 'Developer' },
    { value: 'designer', label: 'Designer' },
    { value: 'manager', label: 'Manager' },
    { value: 'analyst', label: 'Analyst' },
    { value: 'tester', label: 'Tester' }
  ];

  const maritalStatusOptions = [
    { value: 'single', label: 'Single' },
    { value: 'married', label: 'Married' },
    { value: 'divorced', label: 'Divorced' },
    { value: 'widowed', label: 'Widowed' }
  ];

  const handleInputChange = (field) => (e) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.dob) newErrors.dob = 'Date of birth is required';
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.personalEmail.trim()) newErrors.personalEmail = 'Personal email is required';
    if (!formData.role) newErrors.role = 'Role is required';
    if (!formData.dateOfJoining) newErrors.dateOfJoining = 'Date of joining is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.maritalStatus) newErrors.maritalStatus = 'Marital status is required';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.personalEmail && !emailRegex.test(formData.personalEmail)) {
      newErrors.personalEmail = 'Please enter a valid email';
    }
    if (formData.companyEmail && !emailRegex.test(formData.companyEmail)) {
      newErrors.companyEmail = 'Please enter a valid email';
    }
  
    const phoneRegex = /^[0-9]{10,}$/;
    if (formData.phone && !phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      console.log('Form submitted:', formData);
      onClose();
      setFormData({
        name: '',
        dob: '',
        gender: '',
        phone: '',
        personalEmail: '',
        companyEmail: '',
        role: '',
        dateOfJoining: '',
        address: '',
        maritalStatus: '',
        bloodGroup: ''
      });
    }
  };

  const handleClose = () => {
    onClose();
    setErrors({});
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-1">Add New Employee</h2>
          <p className="text-sm text-gray-600">Fill in the details to add a new employee</p>
        </div>
        <button
          onClick={handleClose}
          className="p-3 hover:bg-white hover:shadow-lg rounded-full transition-all duration-200 group"
        >
          <X size={22} className="text-gray-500 group-hover:text-gray-700" />
        </button>
      </div>

      <div className="p-6 bg-white overflow-y-auto max-h-[60vh]">
        <div className="space-y-6">
          <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500">
            <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
              <User className="w-5 h-5 mr-2 text-blue-500" />
              Personal Information
            </h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  value={formData.name}
                  onChange={handleInputChange('name')}
                  placeholder="Enter full name"
                  required
                  error={errors.name}
                  icon={User}
                />
                <Input
                  label="Date of Birth"
                  type="date"
                  value={formData.dob}
                  onChange={handleInputChange('dob')}
                  required
                  error={errors.dob}
                  icon={Calendar}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Gender"
                  value={formData.gender}
                  onChange={handleInputChange('gender')}
                  options={genderOptions}
                  required
                  error={errors.gender}
                />
                <Input
                  label="Phone Number"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange('phone')}
                  placeholder="Enter phone number"
                  required
                  error={errors.phone}
                  icon={Phone}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Marital Status"
                  value={formData.maritalStatus}
                  onChange={handleInputChange('maritalStatus')}
                  options={maritalStatusOptions}
                  required
                  error={errors.maritalStatus}
                />
                <Input
                  label="Blood Group"
                  value={formData.bloodGroup}
                  onChange={handleInputChange('bloodGroup')}
                  placeholder="Enter blood group"
                  error={errors.bloodGroup}
                />
              </div>

              <Textarea
                label="Address"
                value={formData.address}
                onChange={handleInputChange('address')}
                placeholder="Enter complete address..."
                required
                error={errors.address}
                rows={3}
                icon={MapPin}
              />
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-green-500">
            <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
              <Mail className="w-5 h-5 mr-2 text-green-500" />
              Professional Information
            </h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Personal Email"
                  type="email"
                  value={formData.personalEmail}
                  onChange={handleInputChange('personalEmail')}
                  placeholder="personal@example.com"
                  required
                  error={errors.personalEmail}
                  icon={Mail}
                />
                <Input
                  label="Company Email"
                  type="email"
                  value={formData.companyEmail}
                  onChange={handleInputChange('companyEmail')}
                  placeholder="employee@company.com"
                  error={errors.companyEmail}
                  icon={Mail}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Role"
                  value={formData.role}
                  onChange={handleInputChange('role')}
                  options={roleOptions}
                  required
                  error={errors.role}
                />
                <Input
                  label="Date of Joining"
                  type="date"
                  value={formData.dateOfJoining}
                  onChange={handleInputChange('dateOfJoining')}
                  required
                  error={errors.dateOfJoining}
                  icon={Calendar}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-end gap-4 p-6 border-t border-gray-100 bg-gray-50">
        <button
          type="button"
          onClick={handleClose}
          className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all duration-200 font-medium shadow-sm hover:shadow-md"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium shadow-sm hover:shadow-md flex items-center space-x-2"
        >
          <span>Save Employee</span>
        </button>
      </div>
    </Modal>
  );
};


export default CreateEmployeeModal;