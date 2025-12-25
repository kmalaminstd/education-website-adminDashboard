import { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

export const InstructContext = createContext()

export const InstructorProvider = ({children}) => {

    const [instructors, setInstructors] = useState(null)
    const [instructor, setInstructor] = useState(null)
    const [instructorErr, setInstructorErr] = useState(false)
    const [activeInstructors, setAllActiveInstructors] = useState(null)

    const localUser = JSON.parse(localStorage.getItem('ed_admin_user'))
    const token = localUser?.token

    const baseUri = `http://localhost:5111`
    
    
    // get all instructor 
    const allInstructors = async () => {

        try{

            const res = await fetch(`${baseUri}/admin/all-instructors`, {
                method: 'GET',
                headers: {
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}`
                }
            })

            const data = await res.json()
            setInstructors(data.result)

  
            

        }catch(err){
            console.log(err);
        }
    }
    
    // activate an instructor
    const activateInstructor = async (id) => {

        try{

            const res = await fetch(`${baseUri}/admin/activate-instructor/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}`
                }
            })

            const data = await res.json()
            
            // setInstructorReload(prev => prev + 1)
            allInstructors()

            console.log(data);
            

        }catch(err){
            console.log(err);
        }
    }

    // get instructor details
    const instructorDetails = async (id) => {
      try{
        
        const res = await fetch(`${baseUri}/admin/instructor/${id}`)
        const data = await res.json()
        
        // console.log(data)
        
        if(data.status){
          setInstructor(data.result)
          setInstructorErr(false)
        }else{
          setInstructorErr(true)
        }
        
      }catch(err){
        console.log(err)
        setInstructorErr(false)
      }
    }
    
    // upload user image
    const uploadInstructorImage = async (file) =>{
        const formData = new FormData()
        formData.append('image', file)
        try{

            const res = await fetch(`${baseUri}/admin/upload-instructor-image`, {
                method: 'POST',
                headers: {
                    'Authorization' : `Bearer ${token}`
                },
                body: formData
            })
            const data = await res.json()

            if(data.status){
                return data.imageurl;
            }else{
                toast.error("Image upload failed");
                return null;
            }

        }catch(err){
            console.log(err);
            toast.error("Something went wrong while uploading image");
            return null;
        }
    }
    
    // change instructor picture and submit to database
    const changeInstructorImage = async (file, id) => {
      try{
        const imageLink = await uploadInstructorImage(file)

        
        if(!imageLink) return
        
        const res = await fetch(`${baseUri}/admin/update-instructor-image/${id}`, {
          method: "PUT",
          headers: {
            'Content-Type' : 'application/json',
            'Authorization' : `Bearer ${token}`
          },
          body: JSON.stringify({image: imageLink})
        })
        const data = await res.json()
        console.log(data)
        if(data.status){
          toast.success(data.message)
        }
        
        console.log(data)
        allInstructors()
        
      }catch(err){
        console.log(err)
      }
    }

    // add instructor
    const addInstructor = async (formData) => {

        try{

            let imageLink = ""

            // If image file exists, upload first
            if(formData.imageFile){
                imageLink = await uploadInstructorImage(formData.imageFile)
                console.log(imageLink);
                
                if(!imageLink) return
            }
            
            const payload = {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                qualification: formData.qualification,
                expertise: formData.expertise,
                designation: formData.designation,
                experience_years: formData.experience_years,
                status: formData.status,
                bio: formData.bio,
                linkedin: formData.linkedin,
                facebook: formData.facebook,
                twitter: formData.twitter,
                website: formData.website,
                image: imageLink || ''
            }

            
            const res = await fetch(`${baseUri}/admin/add-instructor`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization' : `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            })

            const data = await res.json()

           

            if(data?.status){
              allInstructors()
              allActiveInstructors()
              toast.success("Instructor added successfully");
            }else{
              toast.error(data.message || "Failed to create instructor");
            }
            
            return data

        }catch(err){
            console.error(err);
            toast.error("Error creating instructor");
        }
    }
    
    // deactivate an instructor
    const deactivateInstructor = async (id) => {

        try{

            const res = await fetch(`${baseUri}/admin/deactivate-instructor/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}`
                }
            })

            const data = await res.json()
            allInstructors()
            

        }catch(err){
            console.log(err);
        }
    }
    
    // gettting all active instructor 
    const allActiveInstructors = async () => {
      try{
        const res = await fetch(`${baseUri}/admin/all-active-instructors`, {
            method: 'GET',
            headers: {
                'Content-Type' : 'application/json',
                'Authorization' : `Bearer ${token}`
            }
        })
        const data = await res.json()
        // console.log(data)
        setAllActiveInstructors(data.result)
      }catch(err){
        console.log(err)
      }
    }
    
    // delete an instructor 
    const deleteInstructor = async (id) => {
      try{
        const res = await fetch(`${baseUri}/admin/delete-instructor/${id}`, {
          method: 'DELETE',
          headers: {
            'Content-Type' : 'application/json',
            'Authorization' : `Bearer ${token}`
          }
        })
        const data = await res.json()
        if(data.status){
          toast.success(data.message)
          allInstructors()
          allActiveInstructors()
        }else{
          toast.error(data.message)
        }
      }catch(err){
        console.log(err)
        toast.error('Failed to delete instructor')
      }
    }
    
    // update instructor information
    const updateInstructorInformation = async (id, newData) => {
      const { name, email, phone, designation, bio, expertise, linkedin, facebook, twitter, website, experience_years, qualification, active} = newData
      try{
        const res = await fetch(`${baseUri}/admin/update-instructor/${id}`, {
          method: "PUT",
          headers: {
            'Content-Type' : 'application/json',
            'Authorization' : `Bearer ${token}`
          },
          body: JSON.stringify({name, email, phone, designation, bio, expertise, linkedin, facebook, twitter, website, experience_years, qualification, active})
        })
        const data = await res.json()
        
        toast.success(data.message)
        allInstructors()
        return data
      }catch(err){
        console.log(err)
      }
    }
 
    
    useEffect(()=>{
        allInstructors()
        allActiveInstructors()
    },[])


    const value = {
        addInstructor,
        allInstructors,
        instructors,
        activateInstructor,
        deactivateInstructor,
        activeInstructors,
        deleteInstructor,
        instructorDetails,
        instructorErr,
        instructor,
        setInstructor,
        changeInstructorImage,
        updateInstructorInformation
    }

    return(
        <InstructContext.Provider value={value}>
            {children}
        </InstructContext.Provider>
    )
}