// src/components/registration/Registration.tsx
// Retirer les imports de HeaderOne et FooterOne
import HeaderOne from "@/layouts/headers/HeaderOne" 
import FooterOne from "@/layouts/footers/FooterOne"
import BreadcrumbOne from "@/components/common/breadcrumb/BreadcrumbOne"
import RegistrationArea from "./RegistrationArea"

const Registration = () => {
    return (
        <>
            {/* Retirer l'inclusion de HeaderOne */}
            <HeaderOne /> 
            <main className="main-area fix">
                <BreadcrumbOne title="Inscription" sub_title="S'inscrire" /> 
                <RegistrationArea />
            </main>
            {/* Retirer l'inclusion de FooterOne */}
            <FooterOne /> 
        </>
    )
}
export default Registration
