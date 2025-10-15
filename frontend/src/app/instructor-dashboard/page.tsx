//src/app/instructor-dashboard/page.tsx
import DashboardHome from "@/dashboard/instructor-dashboard/dashboard-home";
// import Wrapper from "@/layouts/Wrapper";
import ProtectedRoute from '@/components/ProtectedRoute';

export const metadata = {
   title: "Groupe Icare - Tableau de bord des formateurs",
};
const index = () => {
   return (
      // <Wrapper>
         <ProtectedRoute requiredRole="instructor">
            <DashboardHome />
         </ProtectedRoute>
      // </Wrapper>
   )
}

export default index