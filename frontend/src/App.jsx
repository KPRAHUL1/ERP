import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import EntityPage from "./pages/EntityPage";
import SignIn from './auth/signin/SignIn';
import ProtectedRoute from './auth/ProtectedRoute';
import Unauthorized from './auth/Unauthorized';
import RoririDashboard from "./components/RoririSoftware/RoririDashboard";
import EnquiryDetails from "./components/RoririSoftware/EnquiryDetails";
// import Employee from "./components/RoririSoftware/Employee";
import Attendance from "./components/RoririSoftware/Attendance";
import Employee from "./pages/Entity/RoririSoftwareSolution/Employee/Employee.jsx";
import EmployeeDetails from "./pages/Entity/RoririSoftwareSolution/Employee/components/EmployeeDetails/EmployeeDetails.jsx";
import AllEnquiry from "./pages/Entity/EnquiryDetails/AllEnquiries/AllEnquiry.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/signin" element={<SignIn />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/entity"
          element={
            <ProtectedRoute>
              <Layout>
                <EntityPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/entity/:company/*"
          element={
            <ProtectedRoute>
              <Layout>
                <Routes>
                  <Route index element={<div>Entity Home</div>} />
                  <Route path="dashboard" element={<RoririDashboard />} />
                  <Route path="enquiry-details" element={<EnquiryDetails />} />
                  <Route path="enquiry-details/project-enquiry" element={<EnquiryDetails />} />
                  <Route path="enquiry-details/all-enquiry" element={<AllEnquiry />} />
                  <Route path="employee" element={<Employee />} />
                  <Route path="employee/:id" element={<EmployeeDetails />} />
                  <Route path="attendance" element={<Attendance />} />
                  <Route path="clients" element={<div>Clients Component</div>} />
                  <Route path="project-details" element={<div>Project Details Component</div>} />
                  <Route path="project-details/live-project" element={<div>Live Project Component</div>} />
                  <Route path="project-details/demo-project" element={<div>Demo Project Component</div>} />
                  <Route path="coordinator" element={<div>Coordinator Component</div>} />
                  <Route path="internship" element={<div>Internship Component</div>} />
                  <Route path="mou" element={<div>MOU Component</div>} />
                  <Route path="task-details" element={<div>Task Details Component</div>} />
                  <Route path="task-details/add-task" element={<div>Add Task Component</div>} />
                  <Route path="task-details/assign-task" element={<div>Assign Task Component</div>} />
                  <Route path="task-details/daily-report" element={<div>Daily Report Component</div>} />
                  <Route path="meeting-details" element={<div>Meeting Details Component</div>} />
                  <Route path="meeting-details/meeting" element={<div>Meeting Component</div>} />
                  <Route path="meeting-details/meeting-records" element={<div>Meeting Records Component</div>} />
                  <Route path="courses" element={<div>Courses Component</div>} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/domain/*"
          element={
            <ProtectedRoute>
              <Layout>
                <Routes>
                  <Route path="plans" element={<div>Plans Page</div>} />
                  <Route path="refferal" element={<div>Referral Page</div>} />
                  <Route path="college-training" element={<div>College Training Page</div>} />
                  <Route path="sales" element={<div>Sales Page</div>} />
                  <Route path="other-domain" element={<div>Other Domain Page</div>} />
                  <Route path="*" element={<div>Domain Main Page</div>} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/official-menu/*"
          element={
            <ProtectedRoute>
              <Layout>
                <Routes>
                  <Route path="official-document" element={<div>Official Document Page</div>} />
                  <Route path="official-contact" element={<div>Official Contact Page</div>} />
                  <Route path="permissions" element={<div>Permissions Page</div>} />
                  <Route path="policy" element={<div>Policy Page</div>} />
                  <Route path="credit-and-debit" element={<div>Credit and Debit Page</div>} />
                  <Route path="data" element={<div>Data Page</div>} />
                  <Route path="*" element={<div>Official Menu Main Page</div>} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/asset/*"
          element={
            <ProtectedRoute>
              <Layout>
                <Routes>
                  <Route path="dashboard" element={<div>Asset Dashboard</div>} />
                  <Route path="category" element={<div>Asset Category</div>} />
                  <Route path="room" element={<div>Asset Room</div>} />
                  <Route path="vendor-details" element={<div>Vendor Details</div>} />
                  <Route path="asset-details" element={<div>Asset Details</div>} />
                  <Route path="service-details" element={<div>Service Details</div>} />
                  <Route path="*" element={<div>Asset Main Page</div>} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/industrial-visit/*"
          element={
            <ProtectedRoute>
              <Layout>
                <Routes>
                  <Route path="dashboard" element={<div>Industrial Visit Dashboard</div>} />
                  <Route path="client-details" element={<div>Client Details</div>} />
                  <Route path="food-packages" element={<div>Food Packages</div>} />
                  <Route path="payment-details" element={<div>Payment Details</div>} />
                  <Route path="enquiry" element={<div>Enquiry</div>} />
                  <Route path="registration-details" element={<div>Registration Details</div>} />
                  <Route path="banner" element={<div>Banner</div>} />
                  <Route path="*" element={<div>Industrial Visit Main Page</div>} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/expense/*"
          element={
            <ProtectedRoute>
              <Layout>
                <Routes>
                  <Route path="dashboard" element={<div>Expense Dashboard</div>} />
                  <Route path="category" element={<div>Expense Category</div>} />
                  <Route path="sub-category" element={<div>Sub Category</div>} />
                  <Route path="expenses" element={<div>Expenses</div>} />
                  <Route path="expense-report" element={<div>Expense Report</div>} />
                  <Route path="future-expense" element={<div>Future Expenses</div>} />
                  <Route path="*" element={<div>Expense Main Page</div>} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/database-report"
          element={
            <ProtectedRoute>
              <Layout>
                <div>Database Report Page</div>
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/social-media"
          element={
            <ProtectedRoute>
              <Layout>
                <div>Social Media Page</div>
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/web-tracking"
          element={
            <ProtectedRoute>
              <Layout>
                <div>Web Tracking Page</div>
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

export default App;