//src/app/student-dashboard/page.tsx
import StudentDashboard from "@/dashboard/student-dashboard/student-dashboard";
// import Wrapper from "@/layouts/Wrapper";
import ProtectedRoute from '@/components/ProtectedRoute';

export const metadata = {
   title: "Groupe Icare - Tableau de bord étudiant",
};
const index = () => {
   return (
      // <Wrapper>         
         <ProtectedRoute requiredRole="student">
         <StudentDashboard />
         </ProtectedRoute>
      // </Wrapper>
   )
}

export default index