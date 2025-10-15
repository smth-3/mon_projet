// src/app/course-details/page.tsx
import CourseDetails from "@/components/courses/course-details";
import Wrapper from "@/layouts/Wrapper";

export const metadata = {
   title: "Groupe Icare - Détails du cours",
};
const page = () => {
   return (
      // <Wrapper>
         <CourseDetails />
      // </Wrapper>
   )
}

export default page