import {
  HiOutlineWrenchScrewdriver,
  HiOutlineSparkles,
  HiOutlineWrench,
  HiOutlineHomeModern,
  HiOutlineArrowDownTray,
  HiOutlineBeaker,
  HiOutlineExclamationTriangle,
  HiOutlineSun,
  HiOutlineSpeakerXMark,
  HiOutlineCalendarDays,
  HiOutlineBuildingOffice2,
  HiOutlineTv,
  HiOutlineBuildingStorefront,
} from 'react-icons/hi2';

const services = [
  {
    id: 1,
    icon: HiOutlineWrenchScrewdriver,
    title: 'AC General Service',
    shortDesc:
      'Comprehensive general servicing to keep your AC running efficiently and extend its lifespan.',
    description:
      'Our AC general service includes a thorough inspection and maintenance of your air conditioning unit. Our experienced technicians check all components, clean essential parts, and ensure optimal performance. Regular general service helps prevent breakdowns, improves cooling efficiency, and reduces electricity consumption.',
    image: '/service-images/ac-general-service.jpg',
    alt: 'Technician performing AC general service inspection',
    commonProblems: [
      'Reduced cooling performance',
      'Higher electricity bills',
      'Unusual noises during operation',
      'Inconsistent airflow',
    ],
    process: [
      'Initial inspection and diagnostic check',
      'Cleaning of filters and coils',
      'Checking refrigerant levels',
      'Lubrication of moving parts',
      'Performance testing and recommendations',
    ],
  },
  {
    id: 2,
    icon: HiOutlineSparkles,
    title: 'AC Deep Cleaning',
    shortDesc:
      'Thorough deep cleaning service that removes dust, bacteria, and allergens from your AC unit.',
    description:
      'Our AC deep cleaning service goes beyond regular maintenance. We completely disassemble the indoor unit, thoroughly clean every component using professional-grade cleaning solutions, and ensure your AC delivers fresh, healthy air. This service is essential for improving air quality and maintaining peak performance.',
    image: '/service-images/ac-deep-cleaning.jpg',
    alt: 'AC unit being deep cleaned by professional technician',
    commonProblems: [
      'Musty or bad smell from AC',
      'Visible dust and dirt buildup',
      'Allergies or breathing issues',
      'Reduced airflow from vents',
    ],
    process: [
      'Complete disassembly of indoor unit',
      'Chemical cleaning of evaporator coils',
      'Deep cleaning of blower wheel and drain pan',
      'Anti-bacterial treatment',
      'Reassembly and performance testing',
    ],
  },
  {
    id: 3,
    icon: HiOutlineWrench,
    title: 'AC Repair',
    shortDesc:
      'Expert repair services for all types of AC problems by certified technicians.',
    description:
      'RS Enterprises provides professional AC repair services for all major brands and types of air conditioners. Our skilled technicians diagnose the root cause of the problem and perform reliable repairs using genuine parts. We handle everything from minor fixes to major component replacements.',
    image: '/service-images/ac-repair.jpg',
    alt: 'Technician repairing AC unit components',
    commonProblems: [
      'AC not cooling properly',
      'AC not turning on',
      'Water leaking from indoor unit',
      'Compressor issues',
    ],
    process: [
      'Thorough diagnostic assessment',
      'Identification of faulty components',
      'Repair or replacement with genuine parts',
      'System testing and verification',
      'Post-service support guidance',
    ],
  },
  {
    id: 4,
    icon: HiOutlineHomeModern,
    title: 'AC Installation',
    shortDesc:
      'Professional AC installation service for split, window, and commercial AC units.',
    description:
      'Get your new air conditioner installed professionally by RS Enterprises. Our team handles complete installation including mounting, electrical connections, refrigerant line setup, drainage, and testing. We ensure your AC is installed correctly for optimal performance and longevity.',
    image: '/service-images/ac-installation.jpg',
    alt: 'Professional AC installation being carried out by technician',
    commonProblems: [
      'Improper mounting and positioning',
      'Incorrect refrigerant line connections',
      'Inadequate drainage setup',
      'Electrical connection issues',
    ],
    process: [
      'Site visit and installation planning',
      'Mounting of indoor and outdoor units',
      'Refrigerant line and drainage connection',
      'Electrical wiring and stabilizer setup',
      'Test run and performance verification',
    ],
  },
  {
    id: 5,
    icon: HiOutlineArrowDownTray,
    title: 'AC Uninstallation',
    shortDesc:
      'Safe and careful AC uninstallation service for relocation or replacement.',
    description:
      'When you need to relocate or replace your AC, trust RS Enterprises for safe and careful uninstallation. We properly recover refrigerant, disconnect electrical connections, and remove units without damaging walls or the equipment. Your AC will be ready for reinstallation at the new location.',
    image: '/service-images/ac-uninstallation.jpg',
    alt: 'Technician safely uninstalling an AC unit from wall',
    commonProblems: [
      'Refrigerant leakage during removal',
      'Damage to wall or mounting brackets',
      'Damaged refrigerant lines',
      'Improper storage of removed unit',
    ],
    process: [
      'Refrigerant recovery and storage',
      'Safe disconnection of electrical wiring',
      'Removal of indoor and outdoor units',
      'Dismantling of mounting brackets',
      'Packing and loading for transport',
    ],
  },
  {
    id: 6,
    icon: HiOutlineBeaker,
    title: 'AC Gas Refilling',
    shortDesc:
      'Refrigerant gas refilling service to restore your AC cooling performance.',
    description:
      'Low refrigerant gas is a common cause of poor AC cooling. RS Enterprises provides professional gas refilling services using the correct refrigerant type for your AC model. We first check for leaks, repair them if found, and then refill the gas to the recommended level.',
    image: '/service-images/ac-gas-refilling.jpg',
    alt: 'Technician refilling AC refrigerant gas with gauge equipment',
    commonProblems: [
      'AC running but not cooling',
      'Warm air blowing from vents',
      'Ice formation on copper pipes',
      'Hissing sound from AC unit',
    ],
    process: [
      'Leak detection and identification',
      'Leak repair if required',
      'Vacuuming and moisture removal',
      'Refrigerant gas refilling to correct level',
      'Cooling performance verification',
    ],
  },
  {
    id: 7,
    icon: HiOutlineExclamationTriangle,
    title: 'AC Water Leakage Repair',
    shortDesc:
      'Quick and effective water leakage repair service to protect your home.',
    description:
      'Water leakage from AC can damage walls, floors, and furniture. Our technicians quickly identify the cause of leakage, whether it is a clogged drain pipe, dirty filter, refrigerant issue, or installation problem, and provide lasting repair solutions.',
    image: '/service-images/ac-water-leakage.jpg',
    alt: 'Technician fixing AC water leakage and drain pipe',
    commonProblems: [
      'Water dripping from indoor unit',
      'Clogged drain pipe',
      'Dirty air filters causing overflow',
      'Improper installation or leveling',
    ],
    process: [
      'Inspection of drain line and pan',
      'Cleaning or unclogging drain pipe',
      'Checking and cleaning air filters',
      'Repair of any installation issues',
      'Leak test and verification',
    ],
  },
  {
    id: 8,
    icon: HiOutlineSun,
    title: 'AC Cooling Problem Repair',
    shortDesc:
      'Specialized repair for AC cooling issues to restore optimal performance.',
    description:
      'If your AC is not cooling effectively, our technicians diagnose and resolve the issue efficiently. From compressor problems to refrigerant issues, fan motor failures, or thermostat malfunctions, we handle all cooling-related problems with expertise.',
    image: '/service-images/ac-cooling-repair.jpg',
    alt: 'Technician diagnosing AC cooling problem and checking compressor',
    commonProblems: [
      'AC running but not cooling room',
      'Uneven cooling across rooms',
      'AC cooling intermittently',
      'Warm air from AC vents',
    ],
    process: [
      'Comprehensive cooling system diagnosis',
      'Checking compressor and condenser',
      'Refrigerant level and pressure check',
      'Repair or replacement of faulty parts',
      'Cooling performance confirmation',
    ],
  },
  {
    id: 9,
    icon: HiOutlineSpeakerXMark,
    title: 'AC Noise Problem Repair',
    shortDesc:
      'Eliminate strange noises from your AC with professional repair service.',
    description:
      'Unusual noises from your AC indicate underlying problems. Whether it is a rattling, buzzing, squealing, or grinding sound, our technicians can identify the source and fix it. We handle noise issues caused by loose parts, fan problems, compressor issues, or debris.',
    image: '/service-images/split-ac-service.jpg',
    alt: 'Technician inspecting AC unit for noise problem source',
    commonProblems: [
      'Rattling or vibrating sounds',
      'Squealing or screeching noise',
      'Buzzing or humming sounds',
      'Clicking or grinding noises',
    ],
    process: [
      'Identifying the source and type of noise',
      'Inspection of fan, motor, and compressor',
      'Tightening loose components',
      'Lubrication or replacement of parts',
      'Noise-free operation verification',
    ],
  },
  {
    id: 10,
    icon: HiOutlineCalendarDays,
    title: 'AC Annual Maintenance',
    shortDesc:
      'Yearly maintenance contract to keep your AC in perfect condition all year.',
    description:
      'Protect your AC investment with our annual maintenance contract. Our AMC covers regular inspections, cleaning, servicing, and priority support throughout the year. Regular maintenance prevents major breakdowns, improves efficiency, and extends the life of your air conditioner.',
    image: '/service-images/ac-maintenance.jpg',
    alt: 'AC annual maintenance service being performed by technician',
    commonProblems: [
      'Frequent breakdowns during peak summer',
      'Declining cooling performance over time',
      'Accumulated dust and bacterial growth',
      'Unexpected repair costs',
    ],
    process: [
      'Bi-annual or quarterly maintenance visits',
      'Complete inspection and cleaning',
      'Performance optimization',
      'Priority service for emergency repairs',
      'Annual health report and recommendations',
    ],
  },
  {
    id: 12,
    icon: HiOutlineTv,
    title: 'Window AC Service',
    shortDesc:
      'Expert window AC service including cleaning, repair, and maintenance.',
    description:
      'We provide complete window AC service including thorough cleaning, component repair, gas refilling, and performance optimization. Our technicians have the expertise to handle all window AC models and ensure they deliver efficient cooling.',
    image: '/service-images/window-ac-service.jpg',
    alt: 'Technician servicing a window air conditioning unit',
    commonProblems: [
      'Window AC making loud noise',
      'Water leaking from window AC',
      'Weak cooling from window unit',
      'Window AC not starting',
    ],
    process: [
      'Removal and thorough cleaning of unit',
      'Compressor and motor inspection',
      'Cleaning of condenser and evaporator coils',
      'Refrigerant check and refill if needed',
      'Reinstallation and testing',
    ],
  },
  {
    id: 13,
    icon: HiOutlineBuildingStorefront,
    title: 'Commercial AC Service',
    shortDesc:
      'Professional AC maintenance and repair for commercial establishments.',
    description:
      'RS Enterprises provides comprehensive AC services for commercial spaces including offices, showrooms, restaurants, hotels, and retail stores. We understand the importance of uninterrupted cooling for your business and offer prompt, reliable service.',
    image: '/service-images/commercial-ac-service.jpg',
    alt: 'Commercial AC system being serviced in an office building',
    commonProblems: [
      'Large AC system performance issues',
      'Multi-unit coordination problems',
      'High energy consumption',
      'Frequent system shutdowns',
    ],
    process: [
      'Commercial site assessment',
      'Multi-unit diagnostic and analysis',
      'Scheduled maintenance planning',
      'Repair and optimization services',
      'Performance reporting and recommendations',
    ],
  },
];

export default services;
