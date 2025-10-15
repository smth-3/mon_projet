// src/modals/VideoPopup.tsx
import Modal from 'react-modal';

const customModalStyles = {
    overlay: {
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        position: 'relative',
        top: 'auto',
        left: 'auto',
        right: 'auto',
        bottom: 'auto',
        margin: 'auto',
        border: 'none',
        background: 'transparent',
        padding: 0,
        maxWidth: '1280px',
        width: '90%',
        height: 'auto',
        maxHeight: '80vh',
    },
};

if (typeof window !== 'undefined') {
    Modal.setAppElement('body');
}

interface VideoPopupProps {
    isVideoOpen: boolean;
    setIsVideoOpen: (isOpen: boolean) => void;
    mediaUrl: string; // La prop qui contient l'URL de votre vidéo
}

const VideoPopup = ({ isVideoOpen, setIsVideoOpen, mediaUrl }: VideoPopupProps) => {

    if (!mediaUrl || !isVideoOpen) {
        return null;
    }

    return (
        <Modal
            isOpen={isVideoOpen}
            onRequestClose={() => setIsVideoOpen(false)}
            style={customModalStyles}
            contentLabel="Video Player Modal"
        >
            <div className="relative w-full h-full">
                <button
                    className="absolute -top-10 right-0 p-2 text-white text-3xl opacity-75 hover:opacity-100 transition-opacity duration-200"
                    onClick={() => setIsVideoOpen(false)}
                    aria-label="Fermer"
                >
                    &times;
                </button>
                {/* C'est ici que la magie opère. La balise vidéo utilise la prop mediaUrl. */}
                <video
                    key={mediaUrl} 
                    controls
                    autoPlay
                    className="w-full h-full object-contain bg-black rounded-lg shadow-lg"
                    src={mediaUrl} // Utilisation de l'URL passée en prop
                >
                    Votre navigateur ne supporte pas la balise vidéo.
                </video>
            </div>
        </Modal>
    );
};

export default VideoPopup;