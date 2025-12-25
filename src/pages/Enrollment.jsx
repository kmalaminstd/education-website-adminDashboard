import { useContext } from "react";
import { EnrollmentContext } from "../contexts/Enrollment.context";
import PaginationComponent from "../components/Pagination";
import { useNavigate } from "react-router-dom";


export default function EnrollmentPage() {
  
  const { enrollments, enrollmentPagination } = useContext(EnrollmentContext)
  // console.log(enrollments)
  
  
  const onPageChange = (page) =>{
    console.log(page)
  }
  
  const navigate = useNavigate()
  
  return (
    <div className="admin-enrollments-page container py-4">
      
      {/* Header */}
      <div className="admin-enrollments-header d-flex justify-content-between align-items-center mb-4">
        <h2 className="admin-enrollments-title">Enrollment Management</h2>

        <div className="admin-enrollments-search">
          <input
            type="text"
            className="form-control"
            placeholder="Search by user email or course..."
          />
        </div>
      </div>

      {/* Filters */}
      <div className="admin-enrollments-filters d-flex gap-3 mb-4">
        <select className="form-select">
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>

        <select className="form-select">
          <option value="">Payment Status</option>
          <option value="paid">Paid</option>
          <option value="unpaid">Unpaid</option>
        </select>
      </div>

      {/* Table */}
      <div className="table-responsive admin-enrollments-table">
        <table className="table table-striped align-middle">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>User Email</th>
              <th>Course</th>
              <th>Enrollment Date</th>
              <th>Payment</th>
              <th>Status</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>

          <tbody>
            
            {
              enrollments.map((enroll, i) => (
                
                <tr key={i}>
                  <td>{i+1}</td>
                  <td>{enroll?.email}</td>
                  <td>{enroll?.course_title}</td>
                  <td>{ enroll?.created_at }</td>
    
                  <td>
                    <span className={`badge ${enroll?.isPaid === 'paid' ? 'bg-success' : 'bg-danger'}`}>{ enroll?.isPaid }</span>
                  </td>
    
                  <td>
                    <span className="badge bg-warning text-dark">
                      {enroll?.status}
                    </span>
                  </td>
    
                  <td className="text-end">
                    <button className="btn btn-sm btn-success me-2">Approve</button>
                    <button className="btn btn-sm btn-danger me-2">Reject</button>
                    <button className="btn btn-sm btn-primary me-2" onClick={()=>navigate(`/enrollment-details/${enroll?.id}`)}>Details</button>
                    <button className="btn btn-sm btn-outline-danger">Delete</button>
                  </td>
                </tr>
                
              ))
            }
            
          </tbody>
        </table>
      </div>

      <PaginationComponent currentPage={enrollmentPagination?.currentPage} totalPages={enrollmentPagination?.totalPages} onPageChange={onPageChange} />
      
    </div>
  );
}
