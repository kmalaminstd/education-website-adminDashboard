import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from "./pages/Layout"
import Dashboard from "./pages/Dashboard"
import { Toaster } from "react-hot-toast"
import Users from "./pages/Users"
import AddUser from "./pages/Adduser"
import EditUser from "./pages/Edituse"
import AllCourses from "./pages/AllCourses"
import AddCourse from "./pages/AddCourse"
import CourseDetails from "./pages/CourseDetails"
import EditCourse from "./pages/EditCourse"
import AllCategories from "./pages/Categories"
import AddCategory from "./pages/AddCategory"
import EditCategory from "./pages/EditCategory"
import UserProfile from "./pages/UserProfile"
import AdminProfile from "./pages/AdminProfile"
import Payments from "./pages/Payments"
import PaymentDetails from "./pages/PaymentDetails"
import AdminSettings from "./pages/AdminSettings"
import NotFound from "./pages/Notfound"
import AdminLogin from "./pages/Login"
import PrivateRoute from "./routes/Private"
import PublicRoute from "./routes/Public"
import AllInstructors from "./pages/AllInstructor"
import AddInstructor from "./pages/AddInstructor"
import EditInstructor from "./pages/EditInstructor"
import InstructorDetails from "./pages/InstructorDetails"
import AllModules from "./pages/AllModules"
import AddModuleVideo from "./pages/AddMouleVideo"
import EnrollmentPage from "./pages/Enrollment"
import EnrollmentDetails from "./pages/EnrollmentDetails"

function App(){

  const router = createBrowserRouter([
    {
      path: '/',
      element: <PrivateRoute><Layout /></PrivateRoute> ,
      children: [
        {
          path: '/',
          element: <Dashboard />
        },
        {
          path: 'courses',
          element: <AllCourses />
        },
        {
          path: 'course/:id',
          element: <CourseDetails />
        },
        {
          path: 'add-course',
          element: <AddCourse />
        },
        {
          path: 'edit-course/:id',
          element: <EditCourse />
        },
        {
          path: 'user-profile/:id',
          element: <UserProfile />
        },
        {
          path: 'settings',
          element: <AdminSettings />
        },
        {
          path: 'users',
          element: <Users />
        },
        {
          path: 'add-user',
          element: <AddUser />
        },
        {
          path: 'edit-user/:id',
          element: <EditUser />
        },
        {
          path: 'admin-profile',
          element: <AdminProfile />
        },
        {
          path: 'payments',
          element: <Payments />
        },
        {
          path: 'enrollment-details/:enroll_id',
          element: <EnrollmentDetails />
        },
        {
          path: 'categories',
          element: <AllCategories />
        },
        {
          path: 'add-category',
          element: <AddCategory />
        },
        {
          path: 'edit-category/:id',
          element: <EditCategory />
        },
        {
          path: 'payment-details/:id/:user_id/:course_id',
          element: <PaymentDetails />
        },
        {
          path: 'all-instructors',
          element: <AllInstructors />
        },
        {
          path: "add-instructor",
          element: <AddInstructor />
        },
        {
          path: 'edit-instructor/:id',
          element: <EditInstructor />
        },
        {
          path: 'instructor-details/:id',
          element: <InstructorDetails />
        },
        {
          path: "course-modules/:id",
          element: <AllModules />
        },
        {
          path: "add-module-video/:courseId/:moduleId",
          element: <AddModuleVideo />
        },
        {
          path: "enrollment",
          element: <EnrollmentPage />
        }
        
      ]
    },
    {
      path: "*",
      element: <NotFound />
    },
    {
      path: 'login',
      element: <PublicRoute><AdminLogin /></PublicRoute>
    }
  ])

  return(
    <>
      <Toaster
        position="top-center"
        reverseOrder={false}
      />
      <RouterProvider router={router} />
    </>
  )
}

export default App