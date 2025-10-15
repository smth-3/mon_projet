import FooterOne from '@/layouts/footers/FooterOne'
import HeaderOne from '@/layouts/headers/HeaderOne'
import StudentSettingArea from './StudentSettingArea'
import ProtectedRoute from '@/components/ProtectedRoute';


const StudentSetting = () => {
   return (
      <>
         <HeaderOne />
         <main className="main-area fix">
            <ProtectedRoute requiredRole="student">
            <StudentSettingArea />
            </ProtectedRoute>
         </main>
         <FooterOne />
      </>
   )
}

export default StudentSetting

