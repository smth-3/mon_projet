// src/components/login/Login.tsx
// Retirer les imports de HeaderOne et FooterOne
import HeaderOne from "@/layouts/headers/HeaderOne"
import FooterOne from "@/layouts/footers/FooterOne"
import BreadcrumbOne from "@/components/common/breadcrumb/BreadcrumbOne"
import LoginArea from "./LoginArea"

const Login = () => {
    return (
        <>
            {/* Retirer l'inclusion de HeaderOne */}
            <HeaderOne />
            <main className="main-area fix">
                <BreadcrumbOne title="Connexion" sub_title="Se connecter" /> 
                <LoginArea />
            </main>
            {/* Retirer l'inclusion de FooterOne */}
            <FooterOne />
        </>
    )
}

export default Login
