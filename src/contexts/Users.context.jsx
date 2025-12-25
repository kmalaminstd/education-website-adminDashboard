import { createContext, useState } from "react";
import toast from "react-hot-toast";

export const UserContext = createContext()

export const UserProvider = ({children}) => {
  
  const [allUsers, setAllUsers] = useState([])
  const [userDetails, setUserDetails] = useState(null)
  const [userPaginationInfo, setUserPaginationInfo] = useState(null)
  
  const baseUri = 'http://localhost:5111/admin'
  
  const adminLocalData = JSON.parse(localStorage.getItem("ed_admin_user"));
  const token = adminLocalData?.token ? adminLocalData.token : null;
  
  const getAllUserFunc = async (page = 1) => {
    try{
      const res = await fetch(`${baseUri}/all-users?page=${page}`, {
        method: 'GET',
        headers: {
          'Content-Type' : 'application/json',
          'Authorization' : `Bearer ${token}`
        }
      })
      const data = await res.json()
      // console.log(data)
      setAllUsers(data.result)
      setUserPaginationInfo(data.pagination)
    }catch(err){
      console.log(err)
    }
  }
  
  const updagteUserStatus = async (status, id) => {
    try{
      const res = await fetch(`${baseUri}/update-user-status/${id}`, {
        method: 'PUT',
        body: JSON.stringify({status}),
        headers:{
          'Content-Type' : 'application/json',
          'Authorization' : `Bearer ${token}`
        }
      })
      const data = await res.json()
      console.log(data)
      toast.success(data.message)
      getAllUserFunc()
    }catch(err){
      console.log(err)
      toast.error(data.message)
    }
  }
  
  const usersAllDetails = async (id) => {
    try{
      
      const res = await fetch(`${baseUri}/user-full-details/${id}`, {
        method: 'GET',
        headers: {
          'Content-Type' : 'application/json',
          'Authorization' : `Bearer ${token}`
        }
      })
      
      const data = await res.json()
      setUserDetails(data.result)
      // console.log(data)
      
    }catch(err){
      console.log(err)
      toast.error(err.message)
    }
  }
  
  const value = {
    getAllUserFunc,
    userPaginationInfo,
    allUsers,
    updagteUserStatus,
    usersAllDetails,
    userDetails
  }
  
  return(
    <UserContext.Provider value={value}> {children} </UserContext.Provider>
  )
}