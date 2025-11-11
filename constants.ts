import { FaShieldAlt, FaCalendarAlt, FaVideo, FaUserSecret, FaExclamationTriangle, FaCar, FaBinoculars, FaPaw, FaBuilding, FaMoneyBillWave, FaUserCheck, FaBroadcastTower } from 'react-icons/fa';

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Careers', path: '/careers' },
  { name: 'Contact', path: '/contact' },
];

export const SERVICES = [
    {
        title: 'Armed & Unarmed Guarding',
        description: 'Professional, PSIRA-compliant guards for residential, commercial, and industrial properties.',
        icon: FaShieldAlt,
    },
    {
        title: 'VIP & Executive Protection',
        description: 'Discreet and highly-trained professionals providing close protection for high-profile individuals.',
        icon: FaUserCheck,
    },
     {
        title: 'Cash-in-Transit (CIT)',
        description: 'Secure and insured transportation of cash and valuable assets with highly-trained armed personnel.',
        icon: FaMoneyBillWave,
    },
    {
        title: 'Counter Land Invasion',
        description: 'Specialized teams to manage and deter land invasion incidents with strategic, compliant solutions.',
        icon: FaBuilding,
    },
    {
        title: 'Mobile Patrols & Rapid Response',
        description: 'Visible security patrols and swift armed response units to deter threats and react to incidents 24/7.',
        icon: FaCar,
    },
    {
        title: 'Event Security Management',
        description: 'Comprehensive security solutions for public and private events, ensuring safety and crowd control.',
        icon: FaCalendarAlt,
    },
    {
        title: 'CCTV, Alarms & Fencing',
        description: 'State-of-the-art surveillance, alarm, and electronic fencing systems designed, installed, and monitored by experts.',
        icon: FaBroadcastTower,
    },
    {
        title: 'Drone Surveillance & ISR',
        description: 'Advanced aerial intelligence, surveillance, and reconnaissance for large-scale monitoring and tactical oversight.',
        icon: FaBinoculars,
    },
    {
        title: 'K9 & Mounted Units',
        description: 'Highly-trained dog and horse units for patrols, detection, and crowd management in diverse environments.',
        icon: FaPaw,
    },
    {
        title: 'Undercover Investigations',
        description: 'Effective undercover services to determine the cause of commercial and industrial losses and provide detailed reports.',
        icon: FaUserSecret,
    },
    {
        title: 'Risk Assessments',
        description: 'In-depth security audits to identify vulnerabilities, assess threats, and provide strategic recommendations.',
        icon: FaExclamationTriangle,
    },
];

export const TEAM_MEMBERS = [
    {
        name: 'Mpho Mkhari',
        role: 'Head of Operations',
        imageUrl: 'media/gallery-officer.webp',
        social: {
            linkedin: '#',
            twitter: '#',
            email: 'mailto:mpho.c@vimtsire.co.za',
        }
    },
    {
        name: 'Seelo Mvubu',
        role: 'Office Admin',
        imageUrl: 'media/1solly-manganye.png',
        social: {
            linkedin: '#',
            twitter: '#',
            email: 'mailto:Sello.m@vimtsire.co.za',
        }
    },
    {
        name: 'Jabu Molefe',
        role: 'Head of Tactical Operations',
        imageUrl: 'media/special.jpeg',
        social: {
            linkedin: '#',
            twitter: '#',
            email: 'mailto:info@vimtsire.co.za',
        }
    },
    {
        name: 'Anika Patel',
        role: 'Chief Technology Officer',
        imageUrl: 'media/gallery-team.jpeg',
        social: {
            linkedin: '#',
            twitter: '#',
            email: 'mailto:info@vimtsire.co.za',
        }
    },
    {
        name: 'Thabo Williams',
        role: 'National Compliance Director',
        imageUrl: 'media/gallery-officer.webp',
        social: {
            linkedin: '#',
            twitter: '#',
            email: 'mailto:info@vimtsire.co.za',
        }
    }
];