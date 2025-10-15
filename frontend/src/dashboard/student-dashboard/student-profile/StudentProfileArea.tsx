import DashboardSidebarTwo from "@/dashboard/dashboard-common/DashboardSidebarTwo"
import DashboardBannerTwo from "@/dashboard/dashboard-common/DashboardBannerTwo"
import StudentProfileContent from "../student-profile/StudentProfileContent"
import Image from "next/image"
import bg_img from "@/assets/img/bg/dashboard_bg.jpg"

const InstructorProfileArea = () => {
   return (
      <section className="dashboard__area section-pb-120">
         <div className="dashboard__bg"><Image src={bg_img} alt=""/></div>
         <div className="container">
            <DashboardBannerTwo />
            <div className="dashboard__inner-wrap">
               <div className="row">
                  <DashboardSidebarTwo />
                  <StudentProfileContent />
               </div>
            </div>
         </div>
      </section>
   )
}

export default InstructorProfileArea
