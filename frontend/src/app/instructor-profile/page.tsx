import InstructorProfile from "@/dashboard/instructor-dashboard/profile";
import Wrapper from "@/layouts/Wrapper";
import ProtectedRoute from "@/components/ProtectedRoute";

export const metadata = {
  title: "Groupe Icare - Mon Profil Instructeur",
};
const index = () => {
  return (
    <Wrapper>
      <ProtectedRoute requiredRole="instructor">
      <InstructorProfile />
      </ProtectedRoute>
    </Wrapper>
  )
}

export default index