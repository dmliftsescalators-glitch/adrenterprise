import transformerImg from '../../assets/images/service-transformer.jpg'
import htPanelsImg from '../../assets/images/service-ht-panels.jpg'
import cableLayingImg from '../../assets/images/service-cable-laying.jpg'
import poleErectionImg from '../../assets/images/service-pole-erection.jpg'
import streetLightingImg from '../../assets/images/service-street-lighting.jpg'
import liftErectionImg from '../../assets/images/service-lift-erection.jpg'
import buildingImg from '../../assets/images/service-building-construction.jpg'
import layoutImg from '../../assets/images/service-layout-development.jpg'

export const servicesData = [
  {
    id: 'transformer-installation',
    title: 'Transformer Installation',
    iconType: 'transformer',
    image: transformerImg,
    imageAlt: 'High-voltage electrical power transformer installation',
    description:
      'Electrical transformer installation, testing and commissioning for reliable power distribution in industrial and commercial facilities.',
    highlights: [
      'Transformer Installation',
      'Testing & Commissioning',
      'Electrical Infrastructure Support'
    ]
  },
  {
    id: 'ht-panels-equipment',
    title: 'HT Panels & Equipment',
    iconType: 'ht-panels',
    image: htPanelsImg,
    imageAlt: 'Industrial HT electrical control panels and switchgear',
    description:
      'Installation, integration and commissioning of HT electrical panels, switchgear and associated equipment for dependable power distribution.',
    highlights: [
      'HT Panels & Switchgear',
      'Electrical Protection Equipment',
      'Testing & Commissioning'
    ]
  },
  {
    id: 'cable-laying',
    title: 'Cable Laying',
    iconType: 'cable-laying',
    image: cableLayingImg,
    imageAlt: 'Industrial underground power and control cable laying',
    description:
      'Comprehensive HT and LT power cable laying, trenching, jointing, and termination works for industrial and infrastructure power networks.',
    highlights: [
      'HT & LT Cable Laying',
      'Trenching & Conduit Laying',
      'Cable Jointing & Termination'
    ]
  },
  {
    id: 'street-lighting-pole-erection',
    title: 'Street Lighting & Pole Erection',
    iconType: 'street-lighting-poles',
    image: poleErectionImg,
    imageAlt: 'Turnkey street lighting fixtures and galvanized pole erection',
    description:
      'Turnkey erection of octagonal and tubular poles, high mast lighting towers, and complete LED street lighting systems for highways and infrastructure.',
    highlights: [
      'Octagonal & GI Tubular Poles',
      'Street Lighting Installation',
      'High Mast Towers & Maintenance'
    ]
  }
]

// Preserved for modular configuration or reference
export const liftErectionService = {
  id: 'lift-erection-amc',
  title: 'Lift Erection & AMC',
  iconType: 'lift',
  image: liftErectionImg,
  imageAlt: 'Commercial passenger elevator erection and maintenance',
  description:
    'Lift erection, installation and annual maintenance services supporting dependable operation of commercial and institutional elevators.',
  highlights: [
    'Lift Erection',
    'Installation & Commissioning',
    'Annual Maintenance Contracts'
  ]
}

// Civil Construction & Layout Development Offerings
export const civilServicesData = [
  {
    id: 'building-construction',
    title: 'Building Construction',
    iconType: 'building',
    image: buildingImg,
    imageAlt: 'Turnkey commercial and residential building construction and RCC structures',
    description:
      'Turnkey commercial, industrial and residential building construction from foundation to architectural finish, executed by Class 1 licensed civil engineering teams.',
    highlights: [
      'Commercial & Industrial Buildings',
      'Turnkey RCC & Structural Works',
      'Architectural & Finishing Works'
    ]
  },
  {
    id: 'layout-development',
    title: 'Layout Development',
    iconType: 'layout',
    image: layoutImg,
    imageAlt: 'Township layout development, paved roads and infrastructure drainage',
    description:
      'Comprehensive township layout planning, land parcel development, paved road networks, integrated storm drainage, and underground utility routing.',
    highlights: [
      'Plotted Township Development',
      'Paved Road & Drainage Networks',
      'Integrated Utility Infrastructure'
    ]
  }
]

