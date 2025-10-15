"use client";

import React from "react";

interface LessonPlayerProps {
  type: "video" | "youtube" | "pdf" | "text";
  url: string;
}

export default function LessonPlayer({ type, url }: LessonPlayerProps) {
  if (!url) return <p className="text-gray-500">Aucun contenu disponible.</p>;

  switch (type) {
    case "video":
      return (
        <video
          src={url}
          controls
          className="w-full rounded-lg shadow"
        />
      );

    case "youtube":
      return (
        <iframe
          src={`https://www.youtube.com/embed/${extractYouTubeId(url)}`}
          className="w-full h-96 rounded-lg shadow"
          allowFullScreen
        />
      );

    case "pdf":
      return (
        <iframe
          src={url}
          className="w-full h-96 rounded-lg shadow"
        />
      );

    case "text":
      return (
        <div
          className="prose max-w-none"
          dangerouslySetInnerHTML={{ __html: url }}
        />
      );

    default:
      return <p className="text-gray-500">Type de contenu non supporté.</p>;
  }
}

// Helper : extraire ID d’une vidéo YouTube
function extractYouTubeId(url: string): string {
  const match = url.match(/(?:v=|\/)([0-9A-Za-z_-]{11})/);
  return match ? match[1] : url;
}
