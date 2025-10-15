import DashboardBanner from "@/dashboard/dashboard-common/DashboardBanner"
import DashboardSidebar from "@/dashboard/dashboard-common/DashboardSidebar"
import InstructorSettingContent from "./InstructorSettingContent"
import Image from "next/image"
import bg_img from "@/assets/img/bg/dashboard_bg.jpg"

const InstructorSettingArea = () => {
    return (
        <section className="dashboard__area section-pb-120">
            <div className="dashboard__bg"><Image src={bg_img} alt="" /></div>
            <div className="container">
                {/* Ensure DashboardBanner has its internal text translated */}
                <DashboardBanner />
                <div className="dashboard__inner-wrap">
                    <div className="row">
                        {/* Ensure DashboardSidebar has its internal text translated */}
                        <DashboardSidebar />
                        {/* InstructorSettingContent should already be translated based on our previous discussion */}
                        <InstructorSettingContent />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default InstructorSettingArea