// src/data/dashboard-data/DashboardCounterData.ts
import { BookOpen, Users, Star } from 'lucide-react'; // Importez les icônes de Lucide React
import React from 'react'; // Nécessaire pour React.ElementType

interface DashboardCountType {
    id: number;
    icon: React.ElementType; // Le type de l'icône est maintenant un composant React
    count: number;
    title: string; // Cette chaîne est une clé de traduction
}

const dashboard_count_data: DashboardCountType[] = [
    {
        id: 1,
        icon: BookOpen, // Utilisez directement le composant icône pour "Total des Formations"
        count: 120, // Exemple statique, à remplacer par des données réelles
        title: "instructorDashboard.counterTitles.totalCourses", // Clé de traduction
    },
    {
        id: 2,
        icon: Users, // Utilisez directement le composant icône pour "Total des Étudiants"
        count: 85, // Exemple statique
        title: "instructorDashboard.counterTitles.totalStudents", // Clé de traduction
    },
    {
        id: 3,
        icon: Star, // Utilisez directement le composant icône pour "Note Moyenne"
        count: 4.8, // Exemple statique
        title: "instructorDashboard.counterTitles.averageRating", // Clé de traduction
    },
];

export default dashboard_count_data;
