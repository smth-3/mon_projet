// File: src/data/home-data/MenuData.ts

// Interface pour les éléments du 3ème niveau (mega_menus ou nested_sub_menus)
interface MegaMenu {
  id: number;
  link: string;
  title: string; // Utilisera cette chaîne pour la traduction (ex: "development" -> "Développement")
  authRequired?: boolean;
  rolesAllowed?: string[];
  guestOnly?: boolean;
  badge?: string; // Pour les badges comme "New" ou "Hot"
  badge_class?: string; // Classe CSS pour le badge
  icon?: string; // Nom de l'icône FontAwesome (ex: "code")
}

// Interface pour les sous-menus (le 2ème niveau de profondeur)
interface SubMenu {
  id: number;
  link: string;
  title: string; // Utilisera cette chaîne pour la traduction (ex: "all_courses")
  dropdown?: boolean; // Indique si ce sous-menu a un dropdown (pour mobile, si il y a des mega_menus)
  mega_menus?: MegaMenu[]; // Contient les éléments du 3ème niveau
  authRequired?: boolean;
  rolesAllowed?: string[];
  guestOnly?: boolean;
  icon?: string; // Nom de l'icône FontAwesome (ex: "graduation-cap")
}

// Interface pour les éléments principaux du menu (le 1er niveau)
interface MenuItem {
  id: number;
  title: string; // Utilisera cette chaîne pour la traduction (ex: "home")
  link: string;
  menu_class?: string; // Pour des classes CSS spécifiques (ex: pour un méga-menu)
  home_sub_menu?: { // Structure spécifique pour l'ancien home_sub_menu
    menu_details: MegaMenu[]; // home_sub_menu utilise la même structure que MegaMenu pour ses détails
  }[];
  sub_menus?: SubMenu[]; // Contient les éléments du 2ème niveau
  authRequired?: boolean; // Vrai si l'utilisateur doit être authentifié pour voir cet élément
  rolesAllowed?: string[]; // Tableau de rôles (ex: ['admin', 'instructor'])
  guestOnly?: boolean; // Vrai si l'élément doit être affiché uniquement aux non-authentifiés (ex: "Login", "Register")
  icon?: string; // Nom de l'icône FontAwesome (ex: "home")
}

const menu_data: MenuItem[] = [
  {
    id: 1,
    title: "home", // Clé de traduction
    link: "/",
    icon: "home", // icône FontAwesome "fa-home"
  },
  {
    id: 2,
    title: "explorer", // Clé de traduction
    link: "#", 
    icon: "compass", // icône FontAwesome "fa-compass"
    menu_class: "mega-menu-item", 
    sub_menus: [ 
      {
        id: 1,
        link: "/courses", 
        title: "all_courses", // Clé de traduction
        mega_menus: [ // Ce sont les catégories qui seraient affichées dans le méga-menu
          { id: 1, link: "/developpement", title: "development", icon: "code" },
          { id: 2, link: "/business", title: "business", icon: "briefcase" },
          { id: 3, link: "/design", title: "design", icon: "palette" },
          { id: 4, link: "/marketing", title: "marketing", icon: "bullhorn" },
          { id: 5, link: "/it_software", title: "it_software", icon: "laptop-code" },
          { id: 6, link: "/personal_development", title: "personal_development", icon: "user-tie" },
        ]
      },
      { id: 2, link: "/formations/certifiantes", title: "certifying", icon: "certificate" },
      
    ],
  },
  {
    id: 3,
    title: "my_courses", // Clé de traduction
    link: "#",
    authRequired: true,
    rolesAllowed: ['student', 'instructor'], 
    icon: "book",
    sub_menus: [
      { id: 1, link: "/mes-cours/en-cours", title: "in_progress", rolesAllowed: ['student'], icon: "spinner" },
      { id: 2, link: "/mes-cours/termines", title: "completed", rolesAllowed: ['student'], icon: "check-circle" },
      { id: 3, link: "/parcours", title: "learning_paths", rolesAllowed: ['student'], icon: "route" },
      { id: 4, link: "/liste-souhaits", title: "wishlist", rolesAllowed: ['student'], icon: "heart" },
      { id: 5, link: "/instructor-courses", title: "my_instructor_courses", rolesAllowed: ['instructor'], icon: "chalkboard-teacher" }, 
      { id: 6, link: "/create-course", title: "create_course", rolesAllowed: ['instructor'], icon: "plus-circle" }, 
    ],
  },
  
  
  // {
  //   id: 6,
  //   title: "teach_on_platform", // Clé de traduction
  //   link: "/devenir-formateur",
  //   guestOnly: true, // Visible uniquement si non connecté
  //   icon: "chalkboard",
  // },

  {
    id: 9,
    title: "à propos", // Clé de traduction
    link: "/about",
    icon: "à propos", // icône FontAwesome "fa-home"
  },
  {
    id: 8,
    title: "icare formation", // Clé de traduction
    link: "https://icare-formations.com/",
    icon: "lien", 
  },

  {
    id: 7,
    title: "contact", // Clé de traduction
    link: "/contact",
    icon: "envelope", 
  },
  // {
  //   id: 8, 
  //   title: "admin_panel", // Clé de traduction
  //   link: "http://localhost:8000/admin/dashboard", // Lien externe
  //   authRequired: true,
  //   rolesAllowed: ['admin', 'super_admin'],
  //   icon: "shield-alt",
  // },
 
];

export default menu_data;
