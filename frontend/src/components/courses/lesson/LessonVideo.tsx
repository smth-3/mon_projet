"use client";
import { useEffect, useRef } from "react";
import Plyr from 'plyr';

interface LessonVideoProps {
    videoUrl: string; // ✅ Ajout de la prop pour l'URL de la vidéo
}

const LessonVideo = ({ videoUrl }: LessonVideoProps) => {
    const playerRef = useRef<Plyr | null>(null);

    useEffect(() => {
        if (videoUrl) {
            // ✅ Initialise Plyr avec l'URL de la vidéo
            const player = new Plyr('#player', {
                controls: ['play', 'progress', 'current-time', 'duration', 'mute', 'volume', 'fullscreen']
            });
            playerRef.current = player;
        }

        return () => {
            if (playerRef.current) {
                playerRef.current.destroy();
            }
        };
    }, [videoUrl]); // ✅ Le useEffect se relancera si l'URL de la vidéo change

    return (
        <video id="player" playsInline controls data-poster="">
            <source src={videoUrl} type="video/mp4" />
        </video>
    );
};

export default LessonVideo;