import React from 'react'
import PageHeader from '../../../../components/ui/PageHeader'
import { Plus } from 'lucide-react'

const AllEnquiry = () => {

    const handleAddClick = () => {
        // Handle add enquiry click
    }
    return (
        <>
            <section>
                <div className="flex justify-between items-center mb-6 p-6">
                    <PageHeader title="All Enquiries" size='large' />
          <button
            onClick={handleAddClick}
     
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 cursor-pointer text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={20} />
            New Enquiry
          </button>
        </div>

   </section>
   </>
  )
}

export default AllEnquiry