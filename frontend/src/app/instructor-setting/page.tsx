import InstructorSetting from "@/dashboard/instructor-dashboard/instructor-setting";
import Wrapper from "@/layouts/Wrapper";
import ProtectedRoute from "@/components/ProtectedRoute";

export const metadata = {
   title: "Groupe Icare - Paramètres de l'instructeur",
};
const index = () => {
   return (
      <Wrapper>
         <ProtectedRoute requiredRole="instructor">
         <InstructorSetting />
         </ProtectedRoute>
      </Wrapper>
   )
}

export default index