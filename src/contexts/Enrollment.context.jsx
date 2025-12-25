import { useEffect } from "react";
import { createContext, useState } from "react";

export const EnrollmentContext = createContext()

export const EnrollmentProvider = ({children}) => {
  const [enrollments, setEnrollments] = useState([])
  const [enrollmentPagination, setEnrollmentPagination] = useState(null)
  const [enrollDetails, setEnrollDetails] = useState(null)
  
  const baseUri = `http://localhost:5111/admin`
  
  const adminLocalData = JSON.parse(localStorage.getItem("ed_admin_user"));
  const token = adminLocalData?.token ? adminLocalData.token : null;
  
  // get all enrollments
  const getAllEnrollments = async (page = 1) => {
    try{
      const res = await fetch(`${baseUri}/all-enrollment?page=${page}`, {
        method: 'GET',
        headers: {
          'Content-Type' : 'application/json',
          'Authorization' : `Bearer ${token}`
        }
      })
      const data = await res.json()
      // console.log(data)
      setEnrollments(data.result)
      setEnrollmentPagination(data.pagination)
    }catch(err){
      console.log(err)
    }
  }
  
  // enrollment details
  const enrollmentDetails = async (enroll_id) => {
    console.log(enroll_id)
    try{
      const res = await fetch(`${baseUri}/enrollment-details/${enroll_id}`, {
        method: 'GET',
        headers: {
          'Content-Type' : 'application/json',
          'Authorization' : `Bearer ${token}`
        }
      })
      const data = await res.json()
      console.log(data)
      setEnrollDetails(data?.result)
    }catch(err){
      console.log(err)
    }
  }
  
  // console.log(enrollments)
  
  useEffect(()=>{
    getAllEnrollments()
  },[])
  
  const value = {
    enrollments,
    enrollmentPagination,
    enrollmentDetails,
    enrollDetails,
    getAllEnrollments
  }
  
  return(
    <EnrollmentContext.Provider value={value}>
      {children}
    </EnrollmentContext.Provider>
  )
}