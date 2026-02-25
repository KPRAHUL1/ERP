import React, { useState, useEffect } from 'react';
import { ArrowLeft, Mail, Phone, MapPin, Calendar, User, Shield, Key } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { mockEmployees } from '../EmployeeDetails/mockemployee';

const EmployeeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);




  useEffect(() => {
    const fetchEmployee = () => {
      setLoading(true);
      setTimeout(() => {
        const foundEmployee = mockEmployees.find(emp => emp.id === id);
        setEmployee(foundEmployee);
        setLoading(false);
      }, 500);
    };

    if (id) {
      fetchEmployee();
    }
  }, [id]);

  const handleBack = () => {
    navigate(-1);
  };

  if (loading) {
    return (
      <div className="h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading employee details...</p>
        </div>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl text-gray-400 mb-4">🚫</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Employee Not Found</h2>
          <p className="text-gray-600 mb-6">The employee with ID "{id}" could not be found.</p>
          <button
            onClick={handleBack}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden">
      <div className="flex-shrink-0 bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors duration-200 shadow-sm"
            >
              <ArrowLeft size={16} />
              Back
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Employee Details</h1>
              <p className="text-gray-600 text-sm">ID: {employee.id}</p>
            </div>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            employee.status === 'Active' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {employee.status}
          </span>
        </div>
      </div>

      {/* Main Content - Fits in remaining screen space */}
      <div className="flex-1 overflow-hidden p-4">
        <div className="max-w-7xl mx-auto h-full">
          <div className="grid grid-cols-12 gap-4 h-full">
            
            {/* Left Column - Profile (3/12) */}
            <div className="col-span-3 h-full">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full p-4">
                <div className="flex flex-col items-center h-full">
                  <div className="relative mb-4">
                    <img
                      src={employee.image}
                      alt={employee.name}
                      className="w-24 h-24 rounded-full object-cover border-2 border-gray-100 shadow-sm"
                    />
                    <div className={`absolute -bottom-1 -right-1 rounded-full p-1 ${
                      employee.status === 'Active' ? 'bg-green-500' : 'bg-red-500'
                    }`}>
                      <User size={12} className="text-white" />
                    </div>
                  </div>
                  
                  <h2 className="text-lg font-bold text-gray-900 mb-1 text-center">{employee.name}</h2>
                  <p className="text-gray-600 mb-3 flex items-center gap-1 text-sm">
                    <Shield size={14} />
                    {employee.gender}
                  </p>
                  
                  <div className="space-y-2 flex-1 w-full">
                    {employee.positions.map((position, index) => (
                      <div
                        key={index}
                        className={`px-2 py-1 rounded text-xs font-medium ${position.color} bg-gray-50 border text-center`}
                      >
                        {position.title}
                      </div>
                    ))}
                  </div>

                  {/* QR Code at bottom */}
                  <div className="mt-4 bg-gradient-to-br from-gray-100 to-gray-200 p-3 rounded-lg border border-gray-200 w-full">
                    <div className="w-full bg-white rounded flex items-center justify-center border border-dashed border-gray-300 h-20">
                      <div className="text-center">
                        <div className="w-8 h-8 bg-gray-800 mx-auto mb-1 rounded flex items-center justify-center">
                          <div className="text-white text-xs">QR</div>
                        </div>
                        <p className="text-xs text-gray-500">{employee.id}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - All Details (9/12) */}
            <div className="col-span-9 h-full">
              <div className="grid grid-cols-2 gap-4 h-full">
                
                {/* Contact Information */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                  <div className="p-3 border-b border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <Mail className="text-blue-500" size={18} />
                      Contact Information
                    </h3>
                  </div>
                  <div className="p-3 space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Company Email</label>
                      <p className="text-sm text-gray-900 font-medium break-words">{employee.companyEmail}</p>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Personal Email</label>
                      <p className="text-sm text-gray-900 font-medium break-words">{employee.personalEmail}</p>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Mobile</label>
                      <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
                        <Phone size={14} className="text-green-500" />
                        {employee.mobile}
                      </p>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Blood Group</label>
                      <p className="text-sm text-gray-900 font-medium">{employee.bloodGroup}</p>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Address</label>
                      <p className="text-sm text-gray-900 font-medium flex items-start gap-2">
                        <MapPin size={14} className="text-red-500 mt-0.5 flex-shrink-0" />
                        <span className="leading-tight">{employee.address}</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Personal Information */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                  <div className="p-3 border-b border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <User className="text-purple-500" size={18} />
                      Personal Information
                    </h3>
                  </div>
                  <div className="p-3 space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Marital Status</label>
                      <p className="text-sm text-gray-900 font-medium">{employee.marritalStatus}</p>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Date of Birth</label>
                      <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
                        <Calendar size={14} className="text-blue-500" />
                        {employee.dateOfBirth}
                      </p>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Joining Date</label>
                      <p className="text-sm text-gray-900 font-medium flex items-center gap-2">
                        <Calendar size={14} className="text-green-500" />
                        {employee.joiningDate}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Account Information - Spans both columns */}
                <div className="col-span-2 bg-white rounded-lg shadow-sm border border-gray-200">
                  <div className="p-3 border-b border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <Key className="text-orange-500" size={18} />
                      Account Information
                    </h3>
                  </div>
                  <div className="p-3">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">User ID</label>
                        <p className="text-sm text-gray-900 font-medium">{employee.userId}</p>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Password</label>
                        <p className="text-sm text-gray-900 font-medium font-mono bg-gray-50 px-3 py-2 rounded border border-gray-200">
                          {employee.password}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetails;