import StudentProfile from "@/dashboard/student-dashboard/student-profile";
import Wrapper from "@/layouts/Wrapper";
import ProtectedRoute from '@/components/ProtectedRoute';


export const metadata = {
   title: "Groupe Icare - Profil Étudiant",
};
const index = () => {
   return (
      <Wrapper>
         <ProtectedRoute requiredRole="student">
         <StudentProfile />
         </ProtectedRoute>
      </Wrapper>
   )
}

export default index