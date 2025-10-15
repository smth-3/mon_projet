"use client";
import React, { useEffect } from "react";

// La modale est maintenant plus générique pour afficher différents types de leçons.
// lessonType: Indique le type de média à rendre.
// mediaUrl: Contient soit l'ID YouTube (pour 'youtube'), soit l'URL complète du fichier (pour 'video-local' et 'pdf').
interface VideoPopupProps {
    isVideoOpen: boolean; // État d'ouverture/fermeture de la modale.
    setIsVideoOpen: (open: boolean) => void; // Fonction pour changer l'état de la modale.
    lessonType: "youtube" | "video-local" | "pdf" | "text" | "quiz" | null; // Nouveau type pour inclure texte/quiz si besoin, mais seuls media types seront traités.
    mediaUrl: string | null; // L'URL ou l'ID du média.
    lessonTitle: string | null; // Titre de la leçon pour l'accessibilité.
    lessonContent: string | null; // Contenu pour les leçons textuelles affichées dans la modale.
    quizDescription: string | null; // Description du quiz pour les leçons de quiz affichées dans la modale.
}

const VideoPopup = ({ 
    isVideoOpen, 
    setIsVideoOpen, 
    lessonType, 
    mediaUrl, 
    lessonTitle,
    lessonContent,
    quizDescription
}: VideoPopupProps) => {

    // Effet pour empêcher le défilement du corps quand la modale est ouverte.
    useEffect(() => {
        if (isVideoOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset'; // Nettoyage lors du démontage du composant
        };
    }, [isVideoOpen]);

    if (!isVideoOpen || (!mediaUrl && lessonType !== "text" && lessonType !== "quiz")) return null; // Ne rien rendre si non ouvert ou pas de média (sauf pour texte/quiz)

    const renderContent = () => {
        switch (lessonType) {
            case "youtube":
                // mediaUrl sera l'ID YouTube ici
                return (
                    <iframe
                        width="100%"
                        height="480"
                        src={`https://www.youtube.com/embed/${mediaUrl}?autoplay=1`}
                        title={lessonTitle || "Vidéo YouTube"}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="rounded-md"
                    ></iframe>
                );
            case "video-local":
                // mediaUrl sera l'URL complète de la vidéo locale
                return (
                    <video controls autoPlay style={{ width: "100%", maxHeight: "80vh" }} className="rounded-md">
                        <source src={mediaUrl} type="video/mp4" />
                        Votre navigateur ne supporte pas la lecture de vidéo locale.
                    </video>
                );
            case "pdf":
                // mediaUrl sera l'URL complète du PDF
                return (
                    <div className="flex flex-col items-center">
                        <iframe
                            src={mediaUrl}
                            style={{ width: "100%", height: "80vh", border: "none" }}
                            title={lessonTitle || "Document PDF"}
                            className="rounded-md"
                            sandbox="allow-scripts allow-same-origin allow-popups allow-downloads" // allow-downloads est important pour les PDF
                        >
                            Votre navigateur ne supporte pas les iframes.
                            Veuillez <a href={mediaUrl} target="_blank" rel="noopener noreferrer">télécharger le PDF</a>.
                        </iframe>
                        <a
                            href={mediaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-md hover:bg-blue-600 transition-colors"
                        >
                            {/* Assurez-vous d'avoir FileText ou une icône équivalente si utilisé */}
                            <i className="fas fa-file-pdf mr-2"></i> {/* Utilisation de Font Awesome pour cohérence */}
                            Télécharger le PDF
                        </a>
                    </div>
                );
            case "text":
                 return (
                    <div className="p-4 text-gray-800">
                        <h4 className="text-xl font-bold mb-3">{lessonTitle || "Leçon Textuelle"}</h4>
                        <p className="whitespace-pre-wrap">{lessonContent}</p>
                    </div>
                );
            case "quiz":
                return (
                    <div className="p-4 text-gray-800">
                        <h4 className="text-xl font-bold mb-3">{lessonTitle || "Quiz"}</h4>
                        <p className="mb-4">{quizDescription}</p>
                        <button className="bg-blue-500 text-white px-4 py-2 rounded-md text-base hover:bg-blue-600 transition-colors">
                            Commencer le quiz
                        </button>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black bg-opacity-70 p-4">
            <div className="bg-white rounded-lg overflow-hidden w-full max-w-4xl relative shadow-lg">
                <button
                    className="absolute top-2 right-2 text-gray-800 hover:text-gray-900 text-3xl font-bold p-1 leading-none rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
                    onClick={() => setIsVideoOpen(false)}
                    aria-label="Fermer"
                >
                    &times;
                </button>
                <div className="p-4"> {/* Padding for content inside the modal */}
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default VideoPopup;
