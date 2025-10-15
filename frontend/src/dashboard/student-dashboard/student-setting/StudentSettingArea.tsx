//src/dashboard/student-dashboard/student-setting/StudentSettingArea.tsx
import DashboardBannerTwo from "@/dashboard/dashboard-common/DashboardBannerTwo"
import DashboardSidebarTwo from "@/dashboard/dashboard-common/DashboardSidebarTwo"
import StudentSettingContent from "@/dashboard/student-dashboard/student-setting/StudentSettingContent"
import Image from "next/image"
import bg_img from "@/assets/img/bg/dashboard_bg.jpg"

const StudentSettingArea = () => {
    return (
        <section className="dashboard__area section-pb-120">
            <div className="dashboard__bg"><Image src={bg_img} alt=""/></div>
            <div className="container">
                <DashboardBannerTwo />
                <div className="dashboard__inner-wrap">
                    <div className="row">
                        <DashboardSidebarTwo />
                        {/* This component will display the translated settings content */}
                        <StudentSettingContent />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default StudentSettingArea