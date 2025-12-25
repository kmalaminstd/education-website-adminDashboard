import { useContext, useEffect } from "react";
import { useParams } from "react-router-dom";
import { InstructContext } from "../contexts/Instructor.context";


const InstructorDetails = () => {
  
  const { id } = useParams()
  console.log(id)
  const {instructorDetails, instructor} = useContext(InstructContext)
  
  useEffect(()=>{
    if(id){
      instructorDetails(id)
    }
  },[id])
  
  console.log(instructor)
  
  const  courses = [
       {
         id: 1,
         title: "Mastering React from Scratch",
         students: 230,
         duration: "12 Weeks",
         thumbnail: "https://via.placeholder.com/400x200",
       },
       {
         id: 2,
         title: "Advanced Node.js & Express",
         students: 180,
         duration: "10 Weeks",
         thumbnail: "https://via.placeholder.com/400x200",
       },
     ]
  


  return (
    <section className="instructor-details-wrapper py-5">
      <div className="container">
        {/* Instructor Card */}
        <div className="instructor-card shadow-lg">
          <div className="instructor-image-section">
            <img
              src={instructor?.image}
              alt={instructor?.name}
              className="instructor-image"
            />
            <h2 className="instructor-name">{instructor?.name}</h2>
            <p className="instructor-role">{instructor?.role}</p>
          </div>

          <div className="instructor-info p-4">
            <div className="row">
              {/* Contact Info */}
              <div className="col-lg-5 col-md-6">
                <h5>Contact Information</h5>
                <div className="instructor-contact mt-3">
                  <p><strong>Email:</strong> {instructor?.email}</p>
                  <p><strong>Phone:</strong> {instructor?.phone}</p>
                  <p><strong>Location:</strong> {instructor?.location}</p>
                </div>

                <div className="instructor-social mt-4">
                  <a href={instructor?.facebook}>
                    <i className="bi bi-facebook"></i>
                  </a>
                  <a href={instructor?.twitter}>
                    <i className="bi bi-twitter"></i>
                  </a>
                  <a href={instructor?.linkedin}>
                    <i className="bi bi-linkedin"></i>
                  </a>
                  <a href={instructor?.website}>
                    <i className="bi bi-globe"></i>
                  </a>
                </div>
              </div>

              {/* Bio */}
              <div className="col-lg-7 col-md-6">
                <h5>About the Instructor</h5>
                <div className="instructor-bio mt-3">{instructor?.bio}</div>
              </div>
            </div>

            {/* Courses Joined */}
            <div className="instructor-courses mt-5">
              <h5>Courses by {instructor?.name}</h5>
              <div className="row mt-3">
                {courses.map((course) => (
                  <div key={course.id} className="col-md-6 col-lg-4 mb-4">
                    <div className="card instructor-course-card">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="card-img-top"
                      />
                      <div className="card-body">
                        <h6 className="instructor-course-title">
                          {course.title}
                        </h6>
                        <p className="instructor-course-meta mt-2 mb-0">
                          {course.duration} | {course.students} Students
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default InstructorDetails;
