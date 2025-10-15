// src/components/courses/course-details/instructors.tsx

"use client";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "next-i18next";
import { User } from "@/lib/auth";

// Avatar par défaut
import defaultAvatar from "/public/assets/img/profil_student/avatar_female.png";

interface InstructorsProps {
    instructor: User; // L'objet instructeur reçu de l'API
}

const Instructors = ({ instructor }: InstructorsProps) => {
    const { t } = useTranslation("common");

    const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

    // Déterminer l'URL de l'image de profil en fonction du chemin fourni par l'API
    const profileImageUrl = (() => {
        const profilePath =
            instructor?.instructor_profile?.profile_picture_url ||
            instructor?.student_profile?.profile_picture_url;

        if (profilePath) {
            // Si le chemin est déjà une URL complète
            if (profilePath.startsWith("http://") || profilePath.startsWith("https://")) {
                return profilePath;
            }
            // Construire l'URL complète pour les chemins relatifs au backend
            return `${backendUrl}${profilePath}`;
        }

        // Retourner le chemin de l'image par défaut si aucun profil n'est trouvé
        return defaultAvatar.src;
    })();

    return (
        <div className="courses__instructors-wrap">
            {/* <div className="courses__instructors-thumb">
                <Image
                    // La clé 'key' force Next.js à recharger l'image si l'URL change.
                    // C'est utile si l'instructeur est mis à jour dynamiquement.
                    key={profileImageUrl}
                    src={profileImageUrl}
                    alt={instructor.name || t("courses.unknownInstructor")}
                    width={100}
                    height={100}
                    style={{ borderRadius: "50%", objectFit: "cover" }}
                    // L'événement onError est maintenant géré plus simplement
                    onError={(e) => {
                        e.currentTarget.srcset = '';
                        e.currentTarget.src = defaultAvatar.src;
                    }}
                />
            </div> */}
            <div className="courses__instructors-content">
                <h2 className="title">{instructor.name || t("courses.unknownInstructor")}</h2>
                <span className="designation">
                    {instructor.instructor_profile?.specialization || t("courseDetails.instructorDesignation")}
                </span>
                <p className="avg-rating">
                    <i className="fas fa-star"></i>(
                    {instructor.reviews_avg_rating ? instructor.reviews_avg_rating.toFixed(1) : "0.0"}{" "}
                    {t("courseDetails.ratings")})
                </p>
                <p>
                    {instructor.instructor_profile?.bio || t("courseDetails.instructorBiography")}
                </p>
                <div className="instructor__social">
                    <ul className="list-wrap justify-content-start">
                        {/* Ces liens sociaux devraient venir de l'API si disponibles dans le profil de l'instructeur */}
                        <li><Link href="#"><i className="fab fa-facebook-f"></i></Link></li>
                        <li><Link href="#"><i className="fab fa-twitter"></i></Link></li>
                        <li><Link href="#"><i className="fab fa-whatsapp"></i></Link></li>
                        <li><Link href="#"><i className="fab fa-instagram"></i></Link></li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Instructors;