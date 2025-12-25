import { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

export const AuthContext = createContext()

export const AuthProvider = ({children}) => {

    const [user, setUser] = useState(JSON.parse(localStorage.getItem('ed_admin_user')) || null)
    // const [userReloader, setUserReloader] = useState(0)
    const [userInfo, setUserInfo] = useState(null)
    // const [userInfoReloader, setUserInfoReloader] = useState(0)


    const baseUri = 'http://localhost:5111'

    useEffect(()=>{
      if(localStorage.getItem('ed_admin_user')){
        setUser(JSON.parse(localStorage.getItem('ed_admin_user')))
      }
    },[])

    useEffect(()=>{
        (async ()=> {
          if(user){
            const res = await fetch(`${baseUri}/admin/info`, {
                method: 'GET', 
                headers: {
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${user?.token}`
                }
            })
            const data = await res.json()
            setUserInfo(data?.result?.result[0])
          }
        })()
    },[user])
    

    // user login
    const adminLogin = async (email, password) => {
        try{
            const res = await fetch(`${baseUri}/admin/login`, {
                method: 'POST',
                headers:{
                    'Content-Type' : 'application/json'
                },
                body: JSON.stringify({email, password})
            })

            
            const data = await res.json()

            if(data.status){
                localStorage.setItem('ed_admin_user', JSON.stringify(data))
                setUser(data)
                // setUserReloader(prev => prev + 1)
                // setUserInfoReloader(prev => prev + 1)
            }else{
                setUser(null)
            }
            return data
        }catch(err){
            console.log(err);
            return false
        }
    }

    // admin logout
    const adminLogout = () => {
        localStorage.removeItem('ed_admin_user')
        setUser(null)
    }

    const value = {
        user,
        adminLogin,
        adminLogout,
        userInfo
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}