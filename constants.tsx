
import React from 'react';
import { Project, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Assistant', href: '#assistant' },
  { label: 'Contact', href: '#contact' },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Cyberpunk Brand Identity',
    category: 'Branding',
    image: 'https://picsum.photos/seed/cyber1/800/600',
    description: 'A neon-infused brand identity for a futuristic streetwear label.'
  },
  {
    id: '2',
    title: 'Ethereal App UI',
    category: 'UI/UX',
    image: 'https://picsum.photos/seed/ui2/800/600',
    description: 'Minimalist mobile application interface for a wellness platform.'
  },
  {
    id: '3',
    title: 'Midnight Jazz Festival',
    category: 'Poster Design',
    image: 'https://picsum.photos/seed/jazz3/800/600',
    description: 'Series of promotional posters using Swiss Typography styles.'
  },
  {
    id: '4',
    title: 'Abstract Motion Graphics',
    category: 'Motion',
    image: 'https://picsum.photos/seed/motion4/800/600',
    description: 'Dynamic visual loops for a high-end architectural firm.'
  },
  {
    id: '5',
    title: 'Organic Beverage Packing',
    category: 'Packaging',
    image: 'https://picsum.photos/seed/pack5/800/600',
    description: 'Eco-friendly packaging design for artisanal cold-pressed juices.'
  },
  {
    id: '6',
    title: 'Crypto Wallet Visuals',
    category: 'Web Design',
    image: 'https://picsum.photos/seed/crypto6/800/600',
    description: 'High-fidelity 3D assets and landing page for a DeFi protocol.'
  },
];

export const SKILLS = [
  'Adobe Creative Suite', 'UI/UX Design', 'Brand Strategy', 
  'Typography', 'Motion Graphics', '3D Modeling', 
  'Web Design', 'Illustration', 'Art Direction'
];
