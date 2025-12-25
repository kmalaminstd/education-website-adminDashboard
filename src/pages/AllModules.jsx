import { useContext, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { CourseContext } from "../contexts/Course.context";
import { FaEdit, FaPlayCircle, FaPlus, FaPlusCircle, FaTrash } from "react-icons/fa";
import { useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import { Toast } from "bootstrap";
import toast from "react-hot-toast/headless";


export default function AllModules() {
  const [newModules, setNewModules] = useState([]);
  const [currentModuleId, setCurrentModuleId] = useState(null);
  const [currentVideoId, setCurrentVideoId] = useState(null)
  const [modalShow, setModalShow] = useState(false);
  const [videoModalShow, setVideoModalShow] = useState(false);
  const [videoEditModalShow, setVideoEditModalShow] = useState(false)
  const [videoItems, setVideoItems] = useState({
    video_title: '',
    video_url: '',
    position: ''
  })
  const { id } = useParams();
  const { getAllCourseModules, modules, courseName, addModuleToCourse, deleteModuleFromCourse, getModuleInfo, moduleInfo, setModuleInfo, editModule, addVideoToModule, deleteVideoFromModule } = useContext(CourseContext);

  useEffect(() => {
    getAllCourseModules(id);
  }, [id]);
  // console.log(modules[0]?.videos)
  
  const navigate = useNavigate()
  
  // modal controll functions  
  
  const handleModalClose = () => {
    setModalShow(false);
    setVideoModalShow(false);
    setVideoEditModalShow(false)
  }  
  const handleModal = (moduleID) => {
    setModalShow(true)
    setCurrentModuleId(moduleID)
  }
  
  // modal controll functions

  
  const handleAddModuleBox = () => {
    setNewModules([
      ...newModules,
      {
        title: "",
        videos: []
      }
    ])
  }
  
  const handleRemoveModule = (index) => {
    const updated = newModules.filter((_, i) => i !== index);
    console.log(updated)
    setNewModules(updated);
  }
  
  const handleAddVideo = (moduleIndex) => {
    const updated = [...newModules]
    updated[moduleIndex].videos.push({title: "",url: ""})
    setNewModules(updated)
  }
  
  const handleVideoChange = (e, moduleIndex, videoIndex) => {
    const updated = [...newModules]
    updated[moduleIndex].videos[videoIndex][e.target.name] = e.target.value
    setNewModules(updated)
  }
  
  const handleRemoveVideo = (moduleIndex, videoIndex) => {
    const updated = [...newModules]
    updated[moduleIndex].videos.splice(videoIndex, 1)
    setNewModules(updated)
    
  }
  
  const handleModuleChange = (e, index) => {
    const updateModules = [...newModules]
    updateModules[index].title = e.target.value
    setNewModules(updateModules)
  }
  
  const submitModule = async (e) => {
    e.preventDefault()
    try{
      const data = await addModuleToCourse(id, newModules)
      console.log(data)
      toast.success(data.message)
        navigate(`/course-modules/${id}`)
    } catch(error){
      console.error(error)
    }
  }
  
  // delete module from course
  const deleteModule = async (cours_id, module_id) => {
    try{
      const data = await deleteModuleFromCourse(cours_id, module_id)
      console.log(data)
      toast.success(data.message)
      getAllCourseModules(cours_id)
      navigate(`/course-modules/${cours_id}`)
    }catch(error){
      console.error(error)
    }
  }
  
  const handleModuleEditClick = async (module_id) => {
    setModalShow(true)
    try{
      await getModuleInfo(id, module_id)
      setCurrentModuleId(module_id)
      // console.log(moduleInfo)
    }catch(error){
      console.error(error)
    }
    // console.log(modalShow)
  }
  
  const handleAddVideoClick = async (module_id) => {
    setVideoModalShow(true)
    setCurrentModuleId(module_id)
  }
  
  const handleModuleValueChange = (e) => {
    setModuleInfo({
      ...moduleInfo,
      [e.target.name]: e.target.value
    })
  }
  
  // handle module updateModules
  const handleModuleUpdate = async (e) => {
    e.preventDefault()
    // console.log(currentModuleId)
    try{
      // console.log(moduleInfo)
      const {module_title, position} = moduleInfo
      const data = await editModule(id, currentModuleId, module_title, position)
      // console.log(data)
      // toast.success(data.message)
      getAllCourseModules(id)
      navigate(`/course-modules/${id}`)
      setModalShow(false)
    }catch(error){
      console.error(error)
    }
  }
  
  const handleVideoItemsChange = (e) => {
    setVideoItems({
      ...videoItems,
      [e.target.name]: e.target.value
    })
  }
  
  const submitAddVideoToModule = async (e) => {
    e.preventDefault()
    // console.log(videoItems)
    const {video_title, video_url, position} = videoItems
    try{
      await addVideoToModule(id, currentModuleId, video_title, video_url, position)
      await getAllCourseModules(id)
      navigate(`/course-modules/${id}`)
      setVideoItems({
        video_title: '',
        video_url: '',
        position: ''
      })
    }catch(err){
      console.log(err)
    }
  }
  
  const deleteModuleVideo = async (module_id, video_id) => {
    
    try{
      
      const data = await deleteVideoFromModule(id, module_id, video_id)
      await getAllCourseModules(id)
      console.log(data)
      
    }catch(err){
      console.log(err)
      toast.error('Something went wrong')
    }
    
  }
  
  const setCurrentIds = (moduleId, videoId) => {
    setCurrentModuleId(moduleId)
    setCurrentVideoId(videoId)
    setVideoEditModalShow(true)
  }

  return (
    <>
    
      <div className="modules-page-wrapper py-5">
        <div className="container">
          <h2 className="modules-page-title mb-4 text-center">
            {courseName}
          </h2>
  
          {/* No Modules Case */}
          {(!modules || modules.length === 0) && (
            <div className="text-center py-5">
              <p className="text-muted fs-5">No modules found for this course.</p>
            </div>
          )}
  
          {/* Module List */} 
          {modules &&
            modules.map((module, index) => (
              <div key={index} className="module-section mb-4 shadow-sm">
                <div className="module-header d-flex justify-content-between align-items-center p-3">
                  <h5 className="module-title mb-0">
                    Module {index + 1}: {module.title}
                  </h5>
                  <div className="ms-auto me-3 d-flex gap-3">
                    <Button size="sm" variant="info" onClick={() => handleModuleEditClick(module.id)}>
                      <FaEdit />
                    </Button>
                    <Button size="sm" variant="danger" onClick={() => deleteModule(id, module.id)}>
                      <FaTrash />
                    </Button>
                  </div>
                  <span className="module-count">
                    {module.videos?.length || 0} Classes
                  </span>
                </div>
  
                {/* Module Description */}
                {/* {module.description && (
                  <p className="module-description px-3 text-muted">
                    {module.description}
                  </p>
                )}*/}
                
                
  
                {/* Videos List */}
                <div className="module-videos-list">
                  {module.videos && module.videos.length > 0 ? (
                    module.videos.map((video, i) => (
                      <div
                        key={video.id || i}
                        className="module-video-item d-flex align-items-center justify-content-between border-top p-3"
                      >
                        <div className="d-flex align-items-center">
                          <FaPlayCircle className="video-icon me-3 text-primary" />
                          <div>
                            <h6 className="video-title mb-1">{video.title}</h6>
                            <small className="text-muted">
                              Duration: {video.duration || "N/A"}
                            </small>
                          </div>
                        </div>
                          
                        <div className="d-flex gap-2">
                          <Button size="sm" variant="info" onClick={() => setCurrentIds(module.id, video.id)}>
                            <FaEdit />
                          </Button>
                          <Button variant="danger" onClick={()=>deleteModuleVideo(module.id ,video.id)}>
                            <FaTrash />
                          </Button>
                          <Link
                            to={`/course/${id}/video/${video.id}`}
                            className="btn btn-outline-primary btn-sm"
                          >
                            Watch
                          </Link>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-muted text-center py-3 mb-0">
                      No videos available for this module.
                    </p>
                  )}
                </div>
                <div className="my-2 d-flex gap-3 justify-content-center">
                  <Button size="sm" onClick={() => handleAddVideoClick(module.id)}>
                    <FaPlus />
                  </Button>
                </div>
              </div>
            ))}
        </div>
        
        {/* add module */}
        
        <div className="container mt-5">
          <div className="module_btn d-flex align-items-between justify-content-between">
            <h5>Add Modules</h5>
            <button type="submit" className="btn btn-primary" onClick={handleAddModuleBox}>
              <FaPlusCircle className="me-2" />
            </button>
          </div>
          <form onSubmit={submitModule}>
            {
              newModules.map((module, index) => {
                return(
                  <div className="form-group bg-white p-3 rounded mt-3" key={index}>
                    <div className="module_wrapper d-flex gap-2">
                      <input
                        type="text"
                        className="form-control"
                        id="moduleTitle"
                        placeholder="Module Title"
                        value = {module.title}
                        onChange={ e => handleModuleChange (e, index)}
                      />
                      <Button size="sm" variant="danger" onClick={() => handleRemoveModule(index)}>
                        <FaTrash />
                      </Button>
                    </div>
                    
                    {/* all videos box will be add here*/}
                    
                    {
                    module.videos.map((video, j) => {
                        return (
                          <div className="video_wrapper mt-3 bg-secondery border border-tertiary p-3 rounded" key={index + j}>
                            <div className="d-flex gap-3 align-items-center mb-2">
                              <h6>Video {j + 1}</h6>
                              <Button size="sm" variant="danger" onClick={()=>handleRemoveVideo(index, j)}>
                                <FaTrash />
                              </Button>
                            </div>
                            <div className="video_title">
                              <input
                                type="text"
                                className="form-control"
                                id="videoTitle"
                                placeholder="Video Title"
                                value = {video.title}
                                name="title"
                                onChange={ e => handleVideoChange (e, index, j)}
                              />
                            </div>
                            <div className="video_url mt-1">
                              <input
                                type="text"
                                className="form-control"
                                id="videoUrl"
                                placeholder="Video URL"
                                name="url"
                                value = {video.url}
                                onChange={ e => handleVideoChange (e, index, j)}
                              />
                            </div>
                          </div>
                        )
                      })
                    }
                    
                    <div className="d-flex justify-content-center mt-3">
                      <Button className="btn-primary" size="sm" onClick={() => handleAddVideo(index)}>
                        Add Video
                      </Button>
                    </div>
                    
                    
                  </div>
                )
              })
            }
            {
              newModules.length > 0 &&(
                <Button className="btn-primary mt-3" size="sm" onClick={submitModule}>
                  Submit Module
                </Button>
              )
            }
          </form>
        </div>
        
        
      </div>
      
          <Modal show={modalShow} onHide={handleModalClose}>
              <Modal.Header closeButton>
                <Modal.Title>Modal heading</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Form onSubmit={handleModuleUpdate}>
                  <Form.Group>
                    <Form.Label>Module Title</Form.Label>
                    <Form.Control name="module_title" onChange={handleModuleValueChange} value={moduleInfo?.module_title ?? ""} type="text" placeholder="Enter Module title" />
                  </Form.Group>
                  <Form.Group>
                    <Form.Label>Module Position</Form.Label>
                    <Form.Control name="position" type="number" value={moduleInfo?.position ?? ""} placeholder="Module Position" onChange={handleModuleValueChange} />
                  </Form.Group>
                  <input type="hidden" name="module_id" value={moduleInfo?.id} />
                  <Button type="submit" className="mt-2">
                    Submit
                  </Button>
                </Form>
              </Modal.Body>
          </Modal>
          
          <Modal show={videoModalShow} onHide={handleModalClose}>
              <Modal.Header closeButton>
                <Modal.Title>Add video to modue</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Form onSubmit={submitAddVideoToModule}>
                  <Form.Group>
                    <Form.Label>Video Title</Form.Label>
                    <Form.Control name="video_title" onChange={handleVideoItemsChange} value={videoItems.video_title ?? ""} type="text" placeholder="Enter Video title" />
                  </Form.Group>
                  <Form.Group>
                    <Form.Label>Video Link</Form.Label>
                    <Form.Control name="video_url" onChange={handleVideoItemsChange} value={videoItems.video_url ?? ""} type="text" placeholder="Enter Video Url" />
                  </Form.Group>
                  <Form.Group>
                    <Form.Label>Video Position</Form.Label>
                    <Form.Control name="position" type="number" value={videoItems.position} placeholder="Video Position" onChange={handleVideoItemsChange} />
                  </Form.Group>
                  <Button type="submit" className="mt-2">
                    Submit
                  </Button>
                </Form>
              </Modal.Body>
          </Modal>
          
          {/* vidoe editor modal*/}
          <Modal show={videoEditModalShow} onHide={handleModalClose}>
              <Modal.Header closeButton>
                <Modal.Title>Add video to modue</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <Form onSubmit={submitAddVideoToModule}>
                  <Form.Group>
                    <Form.Label>Video Link</Form.Label>
                    <Form.Control name="video_url" onChange={handleVideoItemsChange} value={videoItems.video_url ?? ""} type="text" placeholder="Enter Video Url" />
                  </Form.Group>
                  <Form.Group>
                    <Form.Label>Video Position</Form.Label>
                    <Form.Control name="position" type="number" value={videoItems.position} placeholder="Video Position" onChange={handleVideoItemsChange} />
                  </Form.Group>
                  <Button type="submit" className="mt-2">
                    Submit
                  </Button>
                </Form>
              </Modal.Body>
          </Modal>
    </>
  );
}
