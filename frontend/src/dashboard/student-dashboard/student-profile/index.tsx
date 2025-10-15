//src/dashboard/student-dashboard/student-profile/index.tsx
import FooterOne from '@/layouts/footers/FooterOne'
import HeaderOne from '@/layouts/headers/HeaderOne'
import StudentProfileArea from './StudentProfileArea'
import ProtectedRoute from '@/components/ProtectedRoute';

const StudentProfile = () => {
   return (
      <>
         <HeaderOne />
         <main className="main-area fix">
            <ProtectedRoute requiredRole="student">
            <StudentProfileArea />
            </ProtectedRoute>
         </main>
         <FooterOne />
      </>
   )
}

export default StudentProfile
