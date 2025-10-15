//SRC/APP/LESSON/PAGE.TSX
import Lesson from "@/components/courses/lesson";
import Wrapper from "@/layouts/Wrapper";

export const metadata = {
   title: "Lesson ss - Online Courses & Education React Next js Template",
};
const index = () => {
   return (
      <Wrapper>
         <Lesson />
      </Wrapper>
   )
}

export default index