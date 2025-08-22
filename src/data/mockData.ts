// Données mockées pour le dashboard

export const activityData = [
  { name: '1 Jan', rapports: 4, expertises: 2 },
  { name: '8 Jan', rapports: 3, expertises: 4 },
  { name: '15 Jan', rapports: 6, expertises: 3 },
  { name: '22 Jan', rapports: 5, expertises: 7 },
  { name: '29 Jan', rapports: 8, expertises: 5 },
  { name: '5 Fév', rapports: 9, expertises: 6 },
  { name: '12 Fév', rapports: 7, expertises: 8 },
  { name: '19 Fév', rapports: 12, expertises: 9 },
  { name: '26 Fév', rapports: 10, expertises: 7 },
  { name: '5 Mar', rapports: 11, expertises: 8 }
];

export const clientsData = [
  {
    id: 'c1',
    name: 'Marie Dubois',
    property: 'Appartement, 75009 Paris',
    status: 'En cours',
    date: '18/08/2025',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=100&h=100'
  },
  {
    id: 'c2',
    name: 'Thomas Leroy',
    property: 'Maison, 92200 Neuilly',
    status: 'Terminé',
    date: '15/08/2025',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=100&h=100'
  },
  {
    id: 'c3',
    name: 'Sophie Martin',
    property: 'Bureau, 75008 Paris',
    status: 'En attente',
    date: '12/08/2025',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=100&h=100'
  },
  {
    id: 'c4',
    name: 'Pierre Fournier',
    property: 'Local commercial, 69002 Lyon',
    status: 'Terminé',
    date: '10/08/2025',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&q=80&w=100&h=100'
  },
];

export const templatesData = [
  {
    id: 't1',
    title: 'Rapport d\'expertise standard',
    category: 'Immobilier résidentiel',
    usageCount: 48,
    lastUsed: '18/08/2025'
  },
  {
    id: 't2',
    title: 'Évaluation bâtiment commercial',
    category: 'Immobilier commercial',
    usageCount: 23,
    lastUsed: '15/08/2025'
  },
  {
    id: 't3',
    title: 'Constat avant travaux',
    category: 'Construction',
    usageCount: 17,
    lastUsed: '14/08/2025'
  }
];

export const statisticsData = [
  {
    title: 'Rapports réalisés',
    value: '248',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 16H16V18H8V16ZM8 12H16V14H8V12ZM14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.89 22 5.99 22H18C19.1 22 20 21.1 20 20V8L14 2ZM18 20H6V4H13V9H18V20Z" fill="white"/>
      </svg>
    ),
    change: { value: 12, isPositive: true },
    color: 'bg-[#002D62] text-white'
  },
  {
    title: 'Nouveaux clients',
    value: '36',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 17V19H2V17C2 17 2 13 9 13C16 13 16 17 16 17ZM12.5 7.5C12.5 9.43 10.93 11 9 11C7.07 11 5.5 9.43 5.5 7.5C5.5 5.57 7.07 4 9 4C10.93 4 12.5 5.57 12.5 7.5ZM15.72 7.5C15.72 9.43 17.29 11 19.22 11C21.15 11 22.72 9.43 22.72 7.5C22.72 5.57 21.15 4 19.22 4C17.29 4 15.72 5.57 15.72 7.5ZM18 13C17.87 13 17.76 13.09 17.66 13.09C18.64 13.83 19.09 14.74 19.09 16V17H22V16C22 16 22 13.55 18 13Z" fill="white"/>
      </svg>
    ),
    change: { value: 8, isPositive: true },
    color: 'bg-[#00AEEF] text-white'
  },
  {
    title: 'Rapports à finaliser',
    value: '12',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.99 2C6.47 2 2 6.48 2 12C2 17.52 6.47 22 11.99 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 11.99 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20ZM12.5 7H11V13L16.25 16.15L17 14.92L12.5 12.25V7Z" fill="white"/>
      </svg>
    ),
    change: { value: 3, isPositive: false },
    color: 'bg-yellow-500 text-white'
  },
  {
    title: 'PDF générés',
    value: '175',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H8V4H20V16ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM16 12V9C16 8.45 15.55 8 15 8H13V12H15C15.55 12 16 11.55 16 11V12C16 12.55 15.55 13 15 13H14V14H16V15H13C12.45 15 12 14.55 12 14V9C12 8.45 12.45 8 13 8H15C15.55 8 16 8.45 16 9V12ZM10 8H9V12H10C10.55 12 11 11.55 11 11V9C11 8.45 10.55 8 10 8ZM10 11H9V9H10V11Z" fill="white"/>
      </svg>
    ),
    change: { value: 5, isPositive: true },
    color: 'bg-purple-500 text-white'
  }
];
