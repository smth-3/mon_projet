import FooterOne from '@/layouts/footers/FooterOne'
import HeaderOne from '@/layouts/headers/HeaderOne'
import InstructorProfileArea from './InstructorProfileArea'
import ProtectedRoute from '@/components/ProtectedRoute'

const InstructorProfile = () => {
   return (
      <>
         <HeaderOne />
         <main className="main-area fix">
         <ProtectedRoute requiredRole="instructor">
            <InstructorProfileArea />
         </ProtectedRoute>
         </main>
         <FooterOne />
      </>
   )
}

export default InstructorProfile
