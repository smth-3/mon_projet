// src/dashboard/student-dashboard/student-dashboard/index.tsx
import FooterOne from '@/layouts/footers/FooterOne'
import HeaderOne from '@/layouts/headers/HeaderOne'
import StudentDashboardArea from './StudentDashboardArea'

const StudentDashboard = () => {
   return (
      <>
         <HeaderOne />
         <main className="main-area fix">
            <StudentDashboardArea />
         </main>
         <FooterOne />
      </>
   )
}

export default StudentDashboard
