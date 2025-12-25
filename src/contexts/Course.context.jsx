import { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

export const CourseContext = createContext()

export const CourseProvider = ({children}) => {

    const [courses, setCourses] = useState([])
    const [courseName, setCourseName] = useState('')
    const [singleCourse, setSingleCourse] = useState(null)
    const [coursesPagination, setCoursesPagination] = useState(null)
    const [courseCategories, setCourseCategories] = useState(null)
    const [activeCourseCategories , setActiveCourseCategories] = useState(null)
    const [modules, setModules] = useState([])
    const [moduleInfo, setModuleInfo] = useState(null)
    
    const [courseImageLink, setCourseImageLink] = useState(null)

    const baseUri = `http://localhost:5111`

    const adminLocalData = JSON.parse(localStorage.getItem('ed_admin_user')) 
    const token = adminLocalData?.token ? adminLocalData.token : null
    
    // console.log(token)

    // get all course data
    const getAllCategory = async () => {

        try{
    
            const res = await fetch(`${baseUri}/admin/all-categories`, {
                method: 'GET',
                headers: {
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}`
                }
            })
    
            const data = await res.json()
            // console.log(data)
            setCourseCategories(data)
            // console.log(data)
    
        }catch(err){
            console.log(err);
        }
    }
    useEffect(()=>{
      if(token){
        getAllCategory()
      }
    },[token])

    // create category
    const createCategory = async (name, status) => {
        
        try{

            const res = await fetch(`${baseUri}/admin/add-category`, {
                method: 'POST',
                headers: {
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}`
                },
                body: JSON.stringify({name, active: status})
            })

            const data = await res.json()
            getAllCategory()

            return data
            

        }catch(err){
            console.log(err);
        }
    }

    // activate a category
    const activateCategory = async (id) => {
        try{
            const res = await fetch(`${baseUri}/admin/activate-category/${id}`, {
                method: "PUT",
                headers: {
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}`
                }
            })
            const data = await res.json()
            if(data.status){
                toast.success(data.message)
                getAllCategory()
            }else{
                toast.error(data.message)
            }
        }catch(err){
            console.log(err);
            toast.error(data.message)
        }
    }

    // delete a category
    const deleteCategory = async (id) => {
        try{
            const res = await fetch(`${baseUri}/admin/delete-category/${id}`, {
                method: "DELETE",
                headers: {
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}`
                }
            })
            const data = await res.json()
            if(data.status){
                toast.success(data.message)
                getAllCategory()
            }else{
                toast.error(data.message)
            }
        }catch(err){
            console.log(err);
            toast.error(data.message)
        }
    }

    // deactive a category
    const deActivateCategory = async (id) => {
        try{
            const res = await fetch(`${baseUri}/admin/deactivate-category/${id}`, {
                method: "PUT",
                headers: {
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}`
                }
            })
            const data = await res.json()
            if(data.status){
                toast.success(data.message)
                getAllCategory()
            }else{
                toast.error(data.message)
            }
        }catch(err){
            console.log(err);
            toast.error(data.message)
        }
    }

    // update a category
    const updateCategory = async (id, name, active) => {
        try{
            const res = await fetch(`${baseUri}/admin/update-category/${id}`, {
                method: "PUT",
                headers: {
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}`
                },
                body: JSON.stringify({name, active})
            })
            const data = await res.json()
            if(data.status){
                toast.success(data.message)
                getAllCategory()
            }else{
                toast.error(data.message)
            }
        }catch(err){
            console.log(err);
            toast.error(data.message)
        }
    }

    // get all activate category
    const getAllActivateCategory = async () => {

        try{
    
            const res = await fetch(`${baseUri}/admin/active-categories`, {
                method: 'GET',
                headers: {
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}`
                }
            })
    
            const data = await res.json()
            // console.log(data)
            setActiveCourseCategories(data)
    
        }catch(err){
            console.log(err);
        }
    }

    // get single category info
    const getSingleCategoryInfo = async (id) => {
        try{
            const res = await fetch(`${baseUri}/admin/get-category-info/${id}`, {
                method: 'GET',
                headers: {
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}`
                }
            })
            const data = await res.json()
            return data.result[0]
            
            
        }catch(err){
            console.log(err);
        }
    }

    useEffect(()=>{
        getAllActivateCategory()
    },[])
    
    // from here everything about the course context functions
    
    
    // get all courses  
    const getAllCourses = async () => {
        try{
            const res = await fetch(`${baseUri}/admin/courses`, {
                method: 'GET',
                headers: {
                    'Content-Type' : 'application/json',
                    'Authorization' : `Bearer ${token}`
                }
            })
            const data = await res.json()
            // console.log(data.courses[0].modules[4])
            setCourses(data.courses)
            setCoursesPagination(data.pagination)
        }catch(err){
            console.log(err);
        }
    }
    
    // add course
    const addCourse = async ({title, category_id, description, price, active, instructor_id, modules}) => {
      console.log(title, category_id, description, price, active, instructor_id)
        try{
          
          const res = await fetch(`${baseUri}/admin/add-course`, {
            method: 'POST',
            headers: {
                'Content-Type' : 'application/json',
                'Authorization' : `Bearer ${token}`
            },
            body: JSON.stringify({title, category_id, description, image: courseImageLink, price, active, instructor_id, modules})
          })
          
          const data = await res.json()
          
          toast.success(data.message)
          
          return data
            
        }catch(err){
          console.log(err.message);
          console.log(err.code);
          console.log(err);
          toast.error('Image upload failed')
        }
    }
    
    // upload course image
    const uploadCourseImage = async (image) => {
        try{
            const formData = new FormData()
            formData.append('image', image)
            const res = await fetch(`${baseUri}/admin/upload-course-image`, {
                method: 'POST',
                headers: {
                    'Authorization' : `Bearer ${token}`
                },
                body: formData
            })
            const data = await res.json()
            if(data.status){
              toast.success('Image uploaded successfully')
              setCourseImageLink(data.imageUrl)
              return data.imageUrl
            }
            console.log(data.imageUrl)
            return data
            
            
        }catch(err){
          console.log(err.message);
          console.log(err.code);
          console.log(err);
          toast.error('Image upload failed')
        }
    }
    
    // upload course modules and videos
    const uploadCourseModulesAndVideos = async (modules) => {
        try{
            const res = await fetch(`${baseUri}/admin/upload-course-modules`, {
                method: 'POST',
                headers: {
                    'Authorization' : `Bearer ${token}`
                },
                body: JSON.stringify(modules)
            })
            const data = await res.json()
            if(data.status === 'success'){
              toast.success('Modules uploaded successfully')
              return data.modules
            }
            console.log(data.modules)
            return data
            
            
        }catch(err){
          console.log(err.message);
          console.log(err.code);
          console.log(err);
          toast.error('Modules upload failed')
        }
    }
    
    const getSingleCourse = async (id) => {
        try{
            const res = await fetch(`${baseUri}/admin/course/${id}`, {
                method: 'GET',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization' : `Bearer ${token}`
                }
            })
            const data = await res.json()
            
            setSingleCourse(data.course)
            // return data
            
            
        }catch(err){
          console.log(err.message);
          console.log(err.code);
          console.log(err);
          toast.error('Course fetch failed')
        }
    }
    
    // change the course status
    const changeCourseStatus = async (id, status) => {
      
      console.log(id, status)
      
        try{
            const res = await fetch(`${baseUri}/admin/chnage-course-status/${id}`, {
                method: 'PUT',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization' : `Bearer ${token}`
                },
                body: JSON.stringify({status})
            })
            const data = await res.json()
            
            if(data.status){
              toast.success(data.message)
            }
            
            // console.log(data)
            getAllCourses()
            
        }catch(err){
          console.log(err.message);
          console.log(err.code);
          console.log(err);
          toast.error('Course status change failed')
        }
    }
    
    // all course modules
    const getAllCourseModules = async (id) => {
      try{
        const res = await fetch(`${baseUri}/admin/course-modules/${id}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization' : `Bearer ${token}`
          }
        })
        const data = await res.json()
        
        // console.log(data)
        
        setCourseName(data.course_name)
        
        setModules(data.modules)
         
      }catch(err){
        console.log(err.message);
        console.log(err.code);
        console.log(err);
        toast.error('Course modules fetch failed')
      }
    }
    
    // add module to course
    const addModuleToCourse = async (id, modules) => {
      
      console.log(modules)
      
      try{
        
        const res = await fetch(`${baseUri}/admin/add-module/${id}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization' : `Bearer ${token}`
          },
          body: JSON.stringify({modules})
        })
        const data = await res.json()
        getAllCourses()
        return data
      }catch(err){
        console.log(err.message);
        console.log(err.code);
        console.log(err);
        toast.error('Course module add failed')
      }
    }
    
    // delete module from course
    const deleteModuleFromCourse = async (courseID, moduleID) => {
      // console.log(modules)
      
      try{
        
        const res = await fetch(`${baseUri}/admin/delete-module/${courseID}/${moduleID}`, {
          method: 'delete',
          headers: {
            'Content-Type': 'application/json',
            'Authorization' : `Bearer ${token}`
          },
        })
        const data = await res.json()
        getAllCourses()
        toast.success(data.message)
        return data
      }catch(err){
        console.log(err.message);
        console.log(err.code);
        console.log(err);
        toast.error('Course module delete failed')
      }
    }
    
    // get module info
    const getModuleInfo = async(course_id, module_id) => {
      // console.log(course_id, module_id)
      
      try{
        const res = await fetch(`${baseUri}/admin/module-info/${course_id}/${module_id}`,{
          method: 'GET',
          headers: {
            'Content-Type' : 'application/json',
            'Authorization' : `Bearer ${token}`
          }
        })
        const data = await res.json()
        // console.log(data)
        setModuleInfo(data.data)
        // console.log(moduleInfo)
      }catch(err){
        setModuleInfo(null)
        toast.error('Course module info failed')
      } 
    }
    
    // edit module
    const editModule = async (course_id, module_id, module_title, position) => {
      try{
        const res = await fetch(`${baseUri}/admin/edit-module/${course_id}/${module_id}`, {
          method: 'PUT',
          headers: {
            'Content-Type' : 'application/json',
            'Authorization' : `Bearer ${token}`
          },
          body: JSON.stringify({
            module_title,
            position
          })
        })
        const data = await res.json()
        toast.success(data.message)
      }catch(err){
        console.log(err)
        toast.error('Course module edit failed')
      }
    }
    
    // add vodeo to module  
    const addVideoToModule = async (course_id, module_id, video_title, video_url, position) => {
      try{
        const res = await fetch(`${baseUri}/admin/add-video-to-module/${course_id}/${module_id}`, {
          method: 'POST',
          headers: {
            'Content-Type' : 'application/json',
            'Authorization' : `Bearer ${token}`
          },
          body: JSON.stringify({
            video_title,
            video_url,
            position
          })
        })
        const data = await res.json()
        console.log(data)
        toast.success(data.message)
      }catch(err){
        console.log(err)
        toast.error('Course module edit failed')
      }
    }
    
    // delete any video from a course module
    const deleteVideoFromModule = async (course_id, module_id, video_id) => {
      try{
        
        const data = await fetch(`${baseUri}/admin/delete-video-from-module/${course_id}/${module_id}/${video_id}`, {
          method: 'DELETE',
          headers: {
            'Content-Type' : 'application/json',
            'Authorization' : `Bearer ${token}`
          }
        })
        
        return data
        
      }catch(err){
        console.log(err)
        toast.error('Failed to delete video from modules')
      }
    }
    
    // edit course info
    const updateCourseInfo = async (course_id, title, category_id, description, price, active) => {
      try{
        const res = await fetch(`${baseUri}/admin/update-course-info/${course_id}`, {
          method: 'PUT',
          headers: {
            'Content-Type' : 'application/json',
            'Authorization' : `Bearer ${token}`
          },
          body: JSON.stringify({title, category_id, description, active, price})
        })
        const data = await res.json()
        console.log(data)
        toast.success(data.message)
        getAllCourses()
      }catch(err){
        console.log(err)
      }
    }
    
    // change the course image
    const changeCourseImage = async (course_id, image) => {
      // console.log(image)
      if(!course_id || !image){
        toast.error("Invalid credentials")
      }
      try{
        // let imageLink = ''
        const imageRes = await uploadCourseImage(image)
        if(imageRes){
          const res = await fetch(`${baseUri}/admin/update-course-image/${course_id}`, {
            method: 'PUT',
            headers: {
              'Content-Type' : 'application/json',
              'Authorization' : `Bearer ${token}`,
            },
            body: JSON.stringify({image: imageRes})
          })
          const data = await res.json()
          if(data.status){
            await getSingleCourse(course_id)
            toast.success("Course Image Updated")
          }
        }
      }catch(err){
        console.log(err)
        toast.error("Something went wrong")
      }
    }
    
    // delete course
    const deleteCourse = async (id) => {
      try{
        const res = await fetch(`${baseUri}/admin/delete-course/${id}`, {
          method: 'DELETE',
          headers: {
            'Content-Type' : 'application/json',
            'Authorization' : `Bearer ${token}`
          },
        })
        const data = await res.json()
        getAllCourses()
        toast.success(data.message)
        // console.log(data)
      }catch(err){
        console.log(err)
        toast.error('Failed to delete course')
      }
    }
    
    useEffect(()=> {
      if(token){
        getAllCourses()
      }
    }, [token])
    
    // getAllCourses()
    
    // console.log(token)
    
    const value = {
        courseCategories,
        createCategory,
        activateCategory,
        deleteCategory,
        deActivateCategory,
        updateCategory,
        activeCourseCategories,
        getSingleCategoryInfo,
        uploadCourseImage,
        uploadCourseModulesAndVideos,
        addCourse,
        getAllCourses,
        courses,
        coursesPagination,
        getSingleCourse,
        singleCourse,
        changeCourseStatus,
        getAllCourseModules,
        modules,
        courseName,
        addModuleToCourse,
        deleteModuleFromCourse,
        getModuleInfo,
        moduleInfo,
        setModuleInfo,
        editModule,
        addVideoToModule,
        deleteVideoFromModule,
        setSingleCourse,
        updateCourseInfo,
        changeCourseImage,
        deleteCourse
    }

    return(
        <CourseContext.Provider value={value}>
            {children}
        </CourseContext.Provider>
    )
}