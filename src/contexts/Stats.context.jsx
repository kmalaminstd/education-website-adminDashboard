import { useEffect } from "react";
import { useState, createContext } from "react";
import toast from "react-hot-toast";

export const StatsContext = createContext()

export const StatsProvider = ({children}) => {
  
  const [overviewstats, setOverviewStats] = useState(null)
  const [twoMonthCompStats, setTwoMonthCompStats] = useState(null)
  
  const baseUri = "http://localhost:5111/admin";
  
  const adminLocalData = JSON.parse(localStorage.getItem("ed_admin_user"));
  const token = adminLocalData?.token ? adminLocalData.token : null;
  
  const getoverviewStats = async () => {
    try{
      const res = await fetch(`${baseUri}/overview-stats`, {
        method: 'GET',
        headers: {
          'Content-Type' : 'application/json',
          'Authorization' : `Bearer ${token}`
        }
      })
      const data = await res.json()
      // console.log(data)
      setOverviewStats(data.result[0])
    }catch(err){
      console.log(err)
    }
  }
  
  const twoMonthCompStat = async () => {
    try{
      const res = await fetch(`${baseUri}/two-month-comparision-stat`, {
        method: 'GET',
        headers: {
          'Content-Type' : 'application/json',
          'Authorization' : `Bearer ${token}`
        }
      })
      const data = await res.json()
      // console.log(data)
      setTwoMonthCompStats(data.result)
    }catch(err){
      console.log(err)
      toast.error('Data fetching error')
    }
  }
  
  // useEffect(() => {
  //   getoverviewStats()
  // })
  
  const value = {
    overviewstats,
    getoverviewStats,
    twoMonthCompStat,
    twoMonthCompStats
  }
  
  return <StatsContext.Provider value={value}> {children} </StatsContext.Provider>
}