import FooterOne from '@/layouts/footers/FooterOne'
import HeaderOne from '@/layouts/headers/HeaderOne'
import InstructorSettingArea from './InstructorSettingArea'
import ProtectedRoute from '@/components/ProtectedRoute'

const InstructorSetting = () => {
   return (
      <>
         <HeaderOne />
         <main className="main-area fix">
         <ProtectedRoute requiredRole="instructor">
            <InstructorSettingArea />
         </ProtectedRoute>
         </main>
         <FooterOne />
      </>
   )
}

export default InstructorSetting
