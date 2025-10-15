import NotFound from "@/components/error";
import Wrapper from "@/layouts/Wrapper";

export const metadata = {
   title: "Groupe Icare - Page Not Found"
};
const page = () => {
   return (
      <Wrapper>
         <NotFound />
      </Wrapper>
   )
}

export default page