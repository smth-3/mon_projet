// app/components/login/LoginArea.tsx
'use client'; // Ce composant doit être un composant client

import LoginForm from "@/forms/LoginForm"; // Importe le formulaire de connexion
import Link from "next/link";
import Image from "next/image";

import icon from "@/assets/img/icons/google.svg"; // Assure-toi que ce chemin est correct

// PAS BESOIN D'IMPORTER useState ou useAuth ICI, car LoginForm gère sa propre logique
// PAS BESOIN DE DÉFINIR handleSumbit ou les états email/password/error ici.

const LoginArea = () => {
    return (
        <section className="login-area section-py-120">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-xl-6 col-lg-8">
                        <div className="login-wrap">
                            <h2 className="title">Connectez-vous à votre compte</h2>
                            <p>Bienvenue de nouveau ! Entrez vos identifiants pour accéder à votre espace.</p>
                            <div className="account__social">
                                <Link href="#" className="account__social-btn">
                                    <Image src={icon} alt="Google Icon" />
                                    Continuer avec Google
                                </Link>
                            </div>
                            <div className="account__divider">
                                <span>ou</span>
                            </div>
                            {/* Rend simplement LoginForm. Il gère maintenant sa propre logique */}
                            <LoginForm /> 
                            <div className="account__switch">
                                <p>Vous n'avez pas de compte ? <Link href="/register">S'inscrire</Link></p> {/* CORRIGÉ : /register */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default LoginArea;
