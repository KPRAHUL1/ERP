import React, { useMemo, useState } from "react";
import DropDown from "../../../../../components/ui/DropDown";
import EmployeeTable from "./EmployeeTable";
import { mockEmployees } from "./employee";
import Pagination from "../../../../../components/ui/Pagination";

const EmployeeList = () => {
  const [statusFilter, setStatusFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  const statusOptions = ["Active", "Inactive"];
  const sortOptions = ["Ascending", "Descending"];

  const filteredAndSortedEmployees = useMemo(() => {
    let filtered = mockEmployees;

    if (statusFilter) {
      filtered = filtered.filter(emp => emp.status === statusFilter);
    }

    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(emp => 
        emp.name.toLowerCase().includes(searchLower) ||
        emp.id.toLowerCase().includes(searchLower) ||
        emp.email.toLowerCase().includes(searchLower) ||
        emp.phone.includes(searchTerm)
      );
    }

    if (sortOrder) {
      filtered = [...filtered].sort((a, b) => {
        if (sortOrder === "Ascending") {
          return a.name.localeCompare(b.name);
        } else {
          return b.name.localeCompare(a.name);
        }
      });
    }

    return filtered;
  }, [statusFilter, sortOrder, searchTerm]);

  const paginatedEmployees = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredAndSortedEmployees.slice(startIndex, endIndex);
  }, [filteredAndSortedEmployees, currentPage, itemsPerPage]);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter, sortOrder, searchTerm]);



  return (
    <section className="bg-gray-50 min-h-screen p-6">
      <div className="max-w-6xl mx-auto">

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                <svg className="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
                </svg>
                Filter By Status
              </h2>
              <DropDown
                label="Select Status"
                options={statusOptions}
                value={statusFilter}
                onChange={(option) => setStatusFilter(option)}
              />
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                <svg className="w-5 h-5 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                </svg>
                Sort By
              </h2>
              <DropDown
                label="Select Sort Order"
                options={sortOptions}
                value={sortOrder}
                onChange={(option) => setSortOrder(option)}
              />
            </div>

            <div className="space-y-2">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                <svg className="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Search
              </h2>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search Employees</label>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search by name, ID, email, or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
                <svg className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>

          {(statusFilter || sortOrder || searchTerm) && (
            <div className="mt-6 pt-4 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Active Filters:</h3>
              <div className="flex flex-wrap gap-2">
                {statusFilter && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                    Status: {statusFilter}
                    <button 
                      onClick={() => setStatusFilter("")}
                      className="ml-2 hover:text-blue-600"
                    >
                      ×
                    </button>
                  </span>
                )}
                {sortOrder && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800">
                    Sort: {sortOrder}
                    <button 
                      onClick={() => setSortOrder("")}
                      className="ml-2 hover:text-green-600"
                    >
                      ×
                    </button>
                  </span>
                )}
                {searchTerm && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-800">
                    Search: "{searchTerm}"
                    <button 
                      onClick={() => setSearchTerm("")}
                      className="ml-2 hover:text-purple-600"
                    >
                      ×
                    </button>
                  </span>
                )}
                <button 
                  onClick={() => {
                    setStatusFilter("");
                    setSortOrder("");
                    setSearchTerm("");
                  }}
                  className="text-sm text-gray-500 hover:text-gray-700 underline"
                >
                  Clear all
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Total employees: <span className="font-semibold text-gray-900">{filteredAndSortedEmployees.length}</span>
            </div>
            <div className="text-sm text-gray-600">
              Page {currentPage} of {Math.ceil(filteredAndSortedEmployees.length / itemsPerPage)}
            </div>
          </div>
        </div>

        <EmployeeTable 
          employees={paginatedEmployees}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
        />
        {filteredAndSortedEmployees.length > 0 && (
          <div className="mt-6">
            <Pagination
              totalItems={filteredAndSortedEmployees.length}
              itemsPerPage={itemsPerPage}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-4"
            />
          </div>
        )}
      </div>
    </section>
  );
};
export default EmployeeList;