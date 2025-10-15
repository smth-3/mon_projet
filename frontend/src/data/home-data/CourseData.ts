import { StaticImageData } from "next/image";

import course_thumb1 from "@/assets/img/courses/course_thumb01.jpg"
import course_thumb2 from "@/assets/img/courses/course_thumb02.jpg"
import course_thumb3 from "@/assets/img/courses/course_thumb03.jpg"
import course_thumb4 from "@/assets/img/courses/course_thumb04.jpg"
import course_thumb5 from "@/assets/img/courses/course_thumb05.jpg"
import course_thumb6 from "@/assets/img/courses/course_thumb06.jpg"

import course_thumb7 from "@/assets/img/courses/h8_course_thumb01.jpg"
import course_thumb8 from "@/assets/img/courses/h8_course_thumb02.jpg"
import course_thumb9 from "@/assets/img/courses/h8_course_thumb03.jpg"
import course_thumb10 from "@/assets/img/courses/h8_course_thumb04.jpg"
import course_thumb11 from "@/assets/img/courses/h8_course_thumb05.jpg"
import course_thumb12 from "@/assets/img/courses/h8_course_thumb06.jpg"
import course_thumb13 from "@/assets/img/courses/h8_course_thumb07.jpg"
import course_thumb14 from "@/assets/img/courses/h8_course_thumb08.jpg"

interface DataType {
   id: number;
   page: string;
   course_details: {
      id: number;
      thumb: StaticImageData;
      tag: string;
      review: string;
      title: string;
      author?: string;
      price: number;
      lesson?: string;
      minute?: string;
   }[]
}[];

const course_data: DataType[] = [
  {
    id: 1,
    page: "home_1",
    course_details: [
      {
        id: 1,
        thumb: course_thumb1,
        tag: "Diplômantes",
        review: "(4.8 Avis)",
        title: "Agent de Voyages & de Tourism",
        price: 15.000,
      },
      {
        id: 2,
        thumb: course_thumb2,
        tag: "Diplômantes",
        review: "(4.5 Avis)",
        title: "Hôtesse de l'air / Steward",
        price: 19.655,
      },
      {
        id: 3,
        thumb: course_thumb3,
        tag: "Qualifiantes",
        review: "(4.3 Avis)",
        title: "Fret Base",
        price: 54.566,
      },
      {
        id: 4,
        thumb: course_thumb4,
        tag: "Qualifiantes",
        review: "(4.8 Avis)",
        title: "Tarification et billetterie-base",
        price: 9.565,
      },
      {
        id: 5,
        thumb: course_thumb5,
        tag: "Qualifiantes",
        review: "(4.5 Avis)",
        title: "Assistance aux Personnes à Mobilité Réduite APMR",
        price: 27.205,
      },
      {
        id: 6,
        thumb: course_thumb6,
        tag: "Transversales",
        review: "(4.7 Avis)",
        title: "Les enjeux du changements",
        price: 10.055,
      },
      {
        id: 7,
        thumb: course_thumb4,
        tag: "Transversales",
        review: "(4.8 Avis)",
        title: "La culture d'entreprise",
        price: 26.855,
      },
    ],
  },
  {
    id: 2,
    page: "home_1",
    course_details: [
      {
        id: 1,
        thumb: course_thumb1,
        tag: "Diplômantes",
        review: "(4.8 Avis)",
        title: "Agent d’Accueil et de Guidage Touristique",
        price: 11.255,
      },
      {
        id: 2,
        thumb: course_thumb2,
        tag: "Diplômantes",
        review: "(4.8 Avis)",
        title: "Agent Enregistrement Passage et Généralités +Altea DC-CM",
        price: 13.500,
      },
      {
        id: 3,
        thumb: course_thumb4,
        tag: "Diplômantes",
        review: "(4.8 Avis)",
        title: "Agent de Fret Aérien",
        price: 12.255,
      },
      {
        id: 4,
        thumb: course_thumb5,
        tag: "Diplômantes",
        review: "(4.8 Avis)",
        title: "Agent de Sûreté Aéroportuaire",
        price: 2.255,
      },
      {
        id: 5,
        thumb: course_thumb6,
        tag: "Diplômantes",
        review: "(4.8 Avis)",
        title: "Agent Trafic",
        price: 18.255,
      },
    ],
  },
  {
    id: 3,
    page: "home_1",
    course_details: [
      {
        id: 1,
        thumb: course_thumb1,
        tag: "Qualifiantes",
        review: "(4.8 Avis)",
        title: "Fret Aérien",
        price: 28.000,
      },
      {
        id: 2,
        thumb: course_thumb2,
        tag: "Qualifiantes",
        review: "(4.3 Avis)",
        title: "Fret Perfectionnement",
        price: 30.000,
      },
      {
        id: 3,
        thumb: course_thumb3,
        tag: "Qualifiantes",
        review: "(4.8 Avis)",
        title: "Transport d’animaux vivants & de marchandises périssables",
        price: 33.000,
      },
      {
        id: 4,
        thumb: course_thumb4,
        tag: "Qualifiantes",
        review: "(4.8 Avis)",
        title: "GDS Amadeus",
        price: 32.255,
      },
      {
        id: 5,
        thumb: course_thumb5,
        tag: "Qualifiantes",
        review: "(4.8 Avis)",
        title: "Sûrete 123 base",
        price: 25.500,
      },
      {
        id: 6,
        thumb: course_thumb6,
        tag: "Qualifiantes",
        review: "(4.8 Avis)",
        title: "Sûrete du fret & de la poste",
        price: 22.000,
      },
    ],
  },
  {
    id: 4,
    page: "home_1",
    course_details: [
      {
        id: 1,
        thumb: course_thumb1,
        tag: "Transversales",
        review: "(4.8 Avis)",
        title: "L'accueil , levier décisif de la fidélisation",
        price: 62.285,
      },
      {
        id: 2,
        thumb: course_thumb2,
        tag: "Transversales",
        review: "(4.8 Avis)",
        title: "La gestion de soi et le leadership",
        price: 8.266,
      },
      {
        id: 3,
        thumb: course_thumb3,
        tag: "Transversales",
        review: "(4.8 Avis)",
        title: "La gestion du temps et des priorités",
        price: 15.655,
      },
      {
        id: 4,
        thumb: course_thumb4,
        tag: "Transversales",
        review: "(4.8 Avis)",
        title: "La stratégie commerciale gagnante",
        price: 12.555,
      },
      {
        id: 5,
        thumb: course_thumb5,
        tag: "Transversales",
        review: "(4.8 Avis)",
        title: "Le management des équipes commerciale & suivi de performances",
        price: 23.555,
      },
      {
        id: 6,
        thumb: course_thumb6,
        tag: "Transversales",
        review: "(4.8 Avis)",
        title: "La démarche budgétaire MBO / Gestion Axée sur le Résultat (GAR)",
        price: 17.800,
      },
    ],
  },
];


export default course_data;