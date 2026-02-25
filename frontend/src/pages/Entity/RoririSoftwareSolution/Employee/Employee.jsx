import React, { useState } from 'react';
import { Plus, Users } from 'lucide-react';

import PageHeader from '../../../../components/ui/PageHeader';
import EmployeeList from './components/EmployeeList';
import CreateEmployeeModal from './components/CreateEmployee';

const Employee = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <section>
        <div className="flex justify-between items-center mb-6 p-6">
          <PageHeader title="Employee" size='large' />
          <button
            onClick={handleAddClick}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 cursor-pointer text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={20} />
            Add Employee
          </button>
        </div>

        <div>
          <EmployeeList />
        </div>
        <CreateEmployeeModal 
          isOpen={isModalOpen} 
          onClose={handleCloseModal}
        />
      </section>
    </>
  );
};

export default Employee;