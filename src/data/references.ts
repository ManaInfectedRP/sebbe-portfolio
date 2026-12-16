// Only names, roles and relations are published here. Reference contact
// details are shared on request, so they are not shipped in the site bundle.
export interface Reference {
  id: string;
  name: string;
  role: string;
  company: string;
  relation: string;
}

export const references: Reference[] = [
  {
    id: 'marcus-granberg',
    name: 'Marcus Granberg',
    role: 'Manager',
    company: 'Podmanager.AI',
    relation: 'My supervisor during the LIA internship at Podmanager.AI.',
  },
  {
    id: 'antonio-prgomet',
    name: 'Antonio Prgomet',
    role: 'Teacher',
    company: 'NBI/Handelsakademin',
    relation: 'Teacher and mentor during my Software Development with AI studies.',
  },
  {
    id: 'robert-ploski',
    name: 'Robert Ploski',
    role: 'Thesis partner & classmate',
    company: 'NBI/Handelsakademin',
    relation: 'Student colleague and thesis partner during Software Development with AI at NBI/Handelsakademin.',
  },
  {
    id: 'kristoffer-larsson',
    name: 'Kristoffer Larsson',
    role: 'Big Brother',
    company: 'N/A',
    relation: 'Older brother who can vouch for my character and work ethic.',
  },
];
