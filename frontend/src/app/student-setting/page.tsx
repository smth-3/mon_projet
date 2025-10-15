import StudentSetting from "@/dashboard/student-dashboard/student-setting";
import Wrapper from "@/layouts/Wrapper";
import ProtectedRoute from '@/components/ProtectedRoute';

export const metadata = {
   title: "Groupe Icare - Paramètres de l'étudiant",
};
const index = () => {
   return (
      <Wrapper>         
         <ProtectedRoute requiredRole="student">
         <StudentSetting />
         </ProtectedRoute>
      </Wrapper>
   )
}

export default index