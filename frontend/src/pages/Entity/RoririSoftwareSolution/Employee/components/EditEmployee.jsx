import { Calendar, Edit, Mail, MapPin, Phone, Upload, User, X } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import Modal from '../../../../../components/ui/Model';
import Input from '../../../../../components/ui/Input';
import Select from '../../../../../components/ui/Select';
import Textarea from '../../../../../components/ui/Textarea';

const EditEmployeeModal = ({ isOpen, onClose, employee }) => {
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
    image: null
  });
  const [errors, setErrors] = useState({});
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    if (employee && isOpen) {
      setFormData({
        name: employee.name || '',
        dob: employee.dob || '',
        gender: employee.gender || '',
        phone: employee.phone || '',
        personalEmail: employee.personalEmail || employee.email || '',
        companyEmail: employee.companyEmail || '',
        role: employee.role || '',
        dateOfJoining: employee.dateOfJoining || '',
        address: employee.address || '',
        maritalStatus: employee.maritalStatus || '',
        image: null
      });
      
      if (employee.image) {
        setImagePreview(employee.image);
      }
    }
  }, [employee, isOpen]);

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
    { value: 'tester', label: 'Tester' },
    { value: 'strategy manager', label: 'Strategy Manager' }
  ];

  const maritalStatusOptions = [
    { value: 'single', label: 'Single' },
    { value: 'married', label: 'Married' },
    { value: 'others', label: 'Others' },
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

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        image: file
      }));
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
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
      console.log('Updated employee data:', { ...employee, ...formData });
      // call API to update employee
      onClose();
    }
  };

  const handleClose = () => {
    onClose();
    setErrors({});
    setImagePreview(null);
  };

  if (!employee) return null;

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-1">Edit Employee</h2>
          <p className="text-sm text-gray-600">Update employee information</p>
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
                  label="Name"
                  value={formData.name}
                  onChange={handleInputChange('name')}
                  placeholder="Enter full name"
                  required
                  error={errors.name}
                  icon={User}
                />
                <Input
                  label="DOB"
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
                  label="Phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange('phone')}
                  placeholder="Enter phone number"
                  required
                  error={errors.phone}
                  icon={Phone}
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Marital Status"
                  value={formData.maritalStatus}
                  onChange={handleInputChange('maritalStatus')}
                  options={maritalStatusOptions}
                  required
                  error={errors.maritalStatus}
                />
                <div></div>
              </div>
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

          <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-purple-500">
            <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
              <Upload className="w-5 h-5 mr-2 text-purple-500" />
              Profile Image
            </h3>
            
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                {imagePreview ? (
                  <img 
                    src={imagePreview} 
                    alt="Employee" 
                    className="w-20 h-20 rounded-lg object-cover border-2 border-gray-300"
                  />
                ) : (
                  <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                    <User className="w-8 h-8 text-gray-400" />
                  </div>
                )}
              </div>
              
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="block w-full text-sm text-gray-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-blue-50 file:text-blue-700
                    hover:file:bg-blue-100
                    file:cursor-pointer cursor-pointer"
                />
                <p className="text-xs text-gray-500 mt-1">Choose a new image to update profile picture</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4 p-6 border-t border-gray-100 bg-gray-50">
        <button
          type="button"
          onClick={handleClose}
          className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all duration-200 font-normal shadow-sm hover:shadow-md"
        >
          Close
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700  transition-all duration-200 font-normal shadow-sm hover:shadow-md flex items-center space-x-2"
        >
          <span>Update Employee</span>
        </button>
      </div>
    </Modal>
  );
};

export default EditEmployeeModal;