import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { AuthProvider } from './contexts/Auth.Context.jsx';
import { CourseProvider } from './contexts/Course.context.jsx';
import { InstructorProvider } from './contexts/Instructor.context.jsx';
import { PaymentProvider } from './contexts/Payment.context.jsx';
import { EnrollmentProvider } from './contexts/Enrollment.context.jsx';
import { UserProvider } from './contexts/Users.context.jsx';
import { StatsProvider } from './contexts/Stats.context.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <CourseProvider>
        <InstructorProvider>
          <EnrollmentProvider>
            <PaymentProvider>
              <UserProvider>
                <StatsProvider>
                  <App />
                </StatsProvider>
              </UserProvider>
            </PaymentProvider>
          </EnrollmentProvider>
        </InstructorProvider>
      </CourseProvider>
    </AuthProvider>
  </StrictMode>,
)
