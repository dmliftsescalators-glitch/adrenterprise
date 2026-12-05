/**
 * ADR Enterprises — Verified Product Catalogue Data
 * Strictly based on ADR Enterprises Company Catalogue (Sales Division)
 * Categories, Brands, and Product Groups verified from official documentation.
 */

export const lightingDivisions = [
  {
    id: 'street-lights',
    name: 'Street Lights',
    shortName: 'Street Lights',
    count: 4,
    description: 'Energy-efficient outdoor LED luminaires for highways, municipal roads, and public spaces.',
    brands: ['Havells', 'Crompton', 'Halonix']
  },
  {
    id: 'industrial-lighting',
    name: 'Industrial Lighting',
    shortName: 'Industrial Lighting',
    count: 6,
    description: 'Heavy-duty luminaires engineered for high-ceiling facilities, cleanrooms, and hazardous environments.',
    brands: ['Havells', 'Crompton', 'Halonix']
  },
  {
    id: 'other-lighting',
    name: 'Other Lighting Products',
    shortName: 'Other Lighting',
    count: 6,
    description: 'Commercial, architectural, landscape and perimeter luminaires for indoor and outdoor installations.',
    brands: ['Havells', 'Crompton', 'Halonix']
  }
]

export const cableDivisions = [
  {
    id: 'lt-armoured',
    name: 'LT Armoured Power Cables',
    shortName: 'LT Armoured',
    count: 2,
    columns: 2,
    description: '4-core XLPE insulated, aluminium and copper conductor steel armoured power cables for low-tension power distribution.',
    brands: ['Polycab', 'Grandlay', 'Paragon']
  },
  {
    id: 'ht-armoured',
    name: 'HT Armoured Power Cables',
    shortName: 'HT Armoured',
    count: 4,
    columns: 4,
    description: 'High-voltage 6.6 kV, 11 kV, 22 kV and 33 kV XLPE insulated armoured power cables for sub-transmission and primary distribution.',
    brands: ['Polycab', 'Grandlay', 'Paragon']
  },
  {
    id: 'industrial-armoured',
    name: 'Industrial Armoured Cables',
    shortName: 'Industrial Armoured',
    count: 3,
    columns: 3,
    description: 'Armoured multi-core control cables, shielded instrumentation cables, and fire-safe FR / FRLS armoured power cables.',
    brands: ['Polycab', 'Grandlay', 'Paragon']
  }
]

// =========================================================================
// GREAVES COTTON DG SETS CATALOGUE (4 Categories & 18 Verified Ratings)
// =========================================================================
export const dgSetSpecifications = {
  "5 kVA": [
    {
      "label": "Genset Model",
      "value": "GPA-PIV- 5M"
    },
    {
      "label": "Power Rating (kVA/ kW)",
      "value": "5 / 4"
    },
    {
      "label": "No Of Phases",
      "value": "1 / 3"
    },
    {
      "label": "Voltage Range (Volts)",
      "value": "230/415"
    },
    {
      "label": "Current in Amps (1P / 3P @0.8 PF)",
      "value": "21.79 / 6.96"
    },
    {
      "label": "Gross engine power (kWm)",
      "value": "6.1"
    },
    {
      "label": "Gross engine Power (HP)",
      "value": "8.3"
    },
    {
      "label": "Dimension LxWxH (mm)",
      "value": "1110 x 750 x 863"
    },
    {
      "label": "Integral Fuel tank capacity (Ltrs)",
      "value": "15"
    },
    {
      "label": "DG Dry Weight (kg)",
      "value": "300"
    }
  ],
  "10 kVA": [
    {
      "label": "Genset Model",
      "value": "GPWII-PIV- 10M"
    },
    {
      "label": "Power Rating (kVA/ kW)",
      "value": "10 / 8"
    },
    {
      "label": "No Of Phases",
      "value": "1 / 3"
    },
    {
      "label": "Voltage Range (Volts)",
      "value": "230/415"
    },
    {
      "label": "Current in Amps (1P / 3P @0.8 PF)",
      "value": "43.47/13.91"
    },
    {
      "label": "Gross engine power (kWm)",
      "value": "11"
    },
    {
      "label": "Gross engine Power (HP)",
      "value": "15"
    },
    {
      "label": "Dimension LxWxH (mm)",
      "value": "1420(L) (L-1912 Including Ducts)  / X 930 X 1285"
    },
    {
      "label": "Integral Fuel tank capacity (Ltrs)",
      "value": "30"
    },
    {
      "label": "DG Dry Weight (kg)",
      "value": "590"
    }
  ],
  "15 kVA": [
    {
      "label": "Genset Model",
      "value": "GPWII-PIV- 15M"
    },
    {
      "label": "Power Rating (kVA/ kW)",
      "value": "15 / 12"
    },
    {
      "label": "No Of Phases",
      "value": "1 / 3"
    },
    {
      "label": "Voltage Range (Volts)",
      "value": "230/415"
    },
    {
      "label": "Current in Amps (1P / 3P @0.8 PF)",
      "value": "65.21/20.86"
    },
    {
      "label": "Gross engine power (kWm)",
      "value": "18"
    },
    {
      "label": "Gross engine Power (HP)",
      "value": "24.5"
    },
    {
      "label": "Dimension LxWxH (mm)",
      "value": "1420(L) (L-1912 Including Ducts) X 930 X 1285"
    },
    {
      "label": "Integral Fuel tank capacity (Ltrs)",
      "value": "40"
    },
    {
      "label": "DG Dry Weight (kg)",
      "value": "655"
    }
  ],
  "25 kVA": [
    {
      "label": "Genset Model",
      "value": "GPWII-PIV- 25M"
    },
    {
      "label": "Power Rating (kVA/ kW)",
      "value": "25 / 20"
    },
    {
      "label": "No Of Phases",
      "value": "1 / 3"
    },
    {
      "label": "Voltage Range (Volts)",
      "value": "415"
    },
    {
      "label": "Current in Amps (1P / 3P @0.8 PF)",
      "value": "34.78"
    },
    {
      "label": "Gross engine power (kWm)",
      "value": "54.5"
    },
    {
      "label": "Gross engine Power (HP)",
      "value": "74.1"
    },
    {
      "label": "Dimension LxWxH (mm)",
      "value": "2190 X 1020 X 1710"
    },
    {
      "label": "Integral Fuel tank capacity (Ltrs)",
      "value": "60"
    },
    {
      "label": "DG Dry Weight (kg)",
      "value": "900"
    }
  ],
  "50 kVA": [
    {
      "label": "Genset Model",
      "value": "GPWII-PIV-50M"
    },
    {
      "label": "Power Rating (kVA/ kW)",
      "value": "50 / 40"
    },
    {
      "label": "No Of Phases",
      "value": "3"
    },
    {
      "label": "Voltage Range (Volts)",
      "value": "415"
    },
    {
      "label": "Current in Amps (1P / 3P @0.8 PF)",
      "value": "69.56"
    },
    {
      "label": "Gross engine power (kWm)",
      "value": "54.5"
    },
    {
      "label": "Gross engine Power (HP)",
      "value": "74.1"
    },
    {
      "label": "Dimension LxWxH (mm)",
      "value": "2500 X 1150 X 1560"
    },
    {
      "label": "Integral Fuel tank capacity (Ltrs)",
      "value": "150"
    },
    {
      "label": "DG Dry Weight (kg)",
      "value": "1210"
    }
  ],
  "100 kVA": [
    {
      "label": "Genset Model",
      "value": "GPWII-PIV-100M / GPWII-PIV-100C"
    },
    {
      "label": "Power Rating (kVA/ kW)",
      "value": "100/80"
    },
    {
      "label": "No Of Phases",
      "value": "3"
    },
    {
      "label": "Voltage Range (Volts)",
      "value": "415"
    },
    {
      "label": "Current in Amps (0.8 PF)",
      "value": "139.1"
    },
    {
      "label": "Gross engine power (kWm)",
      "value": "93.2"
    },
    {
      "label": "Gross engine Power (HP)",
      "value": "126.8"
    },
    {
      "label": "Dimension LxWxH (mm)",
      "value": "3247 x 1350 x 2150"
    },
    {
      "label": "Integral Fuel tank capacity (Ltrs)",
      "value": "200"
    },
    {
      "label": "DG Dry Weight (kg)",
      "value": "1610"
    }
  ],
  "125 kVA": [
    {
      "label": "Genset Model",
      "value": "GPWII-PIV-125M / GPWII-PIV-125C"
    },
    {
      "label": "Power Rating (kVA/ kW)",
      "value": "125/100"
    },
    {
      "label": "No Of Phases",
      "value": "3"
    },
    {
      "label": "Voltage Range (Volts)",
      "value": "415"
    },
    {
      "label": "Current in Amps (1P / 3P @0.8 PF)",
      "value": "173.9"
    },
    {
      "label": "Gross engine power (kWm)",
      "value": "114"
    },
    {
      "label": "Gross engine Power (HP)",
      "value": "155.1"
    },
    {
      "label": "Dimension LxWxH (mm)",
      "value": "3245 x 1350 x 2150"
    },
    {
      "label": "Integral Fuel tank capacity (Ltrs)",
      "value": "200"
    },
    {
      "label": "DG Dry Weight (kg)",
      "value": "1850"
    }
  ],
  "200 kVA": [
    {
      "label": "Genset Model",
      "value": "GPWII-PIV-200M / GPWII-PIV-200C"
    },
    {
      "label": "Power Rating (kVA/ kW)",
      "value": "200/160"
    },
    {
      "label": "No Of Phases",
      "value": "3"
    },
    {
      "label": "Voltage Range (Volts)",
      "value": "415"
    },
    {
      "label": "Current in Amps (1P / 3P @0.8 PF)",
      "value": "278.24"
    },
    {
      "label": "Gross engine power (kWm)",
      "value": "178.8"
    },
    {
      "label": "Gross engine Power (HP)",
      "value": "243.3"
    },
    {
      "label": "Dimension LxWxH (mm)",
      "value": "4300 x 1600 x 2250"
    },
    {
      "label": "Integral Fuel tank capacity (Ltrs)",
      "value": "320"
    },
    {
      "label": "DG Dry Weight (kg)",
      "value": "2250"
    }
  ],
  "250 kVA": [
    {
      "label": "Genset Model",
      "value": "GPWII-PIV-250C"
    },
    {
      "label": "Power Rating (kVA/ kW)",
      "value": "250/200"
    },
    {
      "label": "No Of Phases",
      "value": "3"
    },
    {
      "label": "Voltage Range (Volts)",
      "value": "415"
    },
    {
      "label": "Current in Amps (1P / 3P @0.8 PF)",
      "value": "347.8"
    },
    {
      "label": "Gross engine power (kWm)",
      "value": "223"
    },
    {
      "label": "Gross engine Power (HP)",
      "value": "303.4"
    },
    {
      "label": "Dimension LxWxH (mm)",
      "value": "4650 x 1700 x 2480"
    },
    {
      "label": "Integral Fuel tank capacity (Ltrs)",
      "value": "385"
    },
    {
      "label": "DG Dry Weight (kg)",
      "value": "3110"
    }
  ],
  "320 kVA": [
    {
      "label": "Genset Model",
      "value": "GPWII-PIV-320C"
    },
    {
      "label": "Power Rating (kVA/ kW)",
      "value": "320/256"
    },
    {
      "label": "No Of Phases",
      "value": "3"
    },
    {
      "label": "Voltage Range (Volts)",
      "value": "415"
    },
    {
      "label": "Current in Amps (1P / 3P @0.8 PF)",
      "value": "445.18"
    },
    {
      "label": "Gross engine power (kWm)",
      "value": "284"
    },
    {
      "label": "Gross engine Power (HP)",
      "value": "386.4"
    },
    {
      "label": "Dimension LxWxH (mm)",
      "value": "5030 x 1950 x 2480"
    },
    {
      "label": "Integral Fuel tank capacity (Ltrs)",
      "value": "520"
    },
    {
      "label": "DG Dry Weight (kg)",
      "value": "4150"
    }
  ],
  "400 kVA": [
    {
      "label": "Genset Model",
      "value": "GPWII-PIV-400M"
    },
    {
      "label": "Power Rating (kVA/ kW)",
      "value": "400/320"
    },
    {
      "label": "No Of Phases",
      "value": "3"
    },
    {
      "label": "Voltage Range (Volts)",
      "value": "415"
    },
    {
      "label": "Current in Amps (1P / 3P @0.8 PF)",
      "value": "556.48"
    },
    {
      "label": "Gross engine power (kWm)",
      "value": "444"
    },
    {
      "label": "Gross engine Power (HP)",
      "value": "604.1"
    },
    {
      "label": "Dimension LxWxH (mm)",
      "value": "5615 X 2000 X 2965"
    },
    {
      "label": "Integral Fuel tank capacity (Ltrs)",
      "value": "740"
    },
    {
      "label": "DG Dry Weight (kg)",
      "value": "5550"
    }
  ],
  "500 kVA": [
    {
      "label": "Genset Model",
      "value": "GPWII-PIV-500M"
    },
    {
      "label": "Power Rating (kVA/ kW)",
      "value": "500/400"
    },
    {
      "label": "No Of Phases",
      "value": "3"
    },
    {
      "label": "Voltage Range (Volts)",
      "value": "415"
    },
    {
      "label": "Current in Amps (1P / 3P @0.8 PF)",
      "value": "695.6"
    },
    {
      "label": "Gross engine power (kWm)",
      "value": "444"
    },
    {
      "label": "Gross engine Power (HP)",
      "value": "604.1"
    },
    {
      "label": "Dimension LxWxH (mm)",
      "value": "5615 X 2000 X 2965"
    },
    {
      "label": "Integral Fuel tank capacity (Ltrs)",
      "value": "740"
    },
    {
      "label": "DG Dry Weight (kg)",
      "value": "5650"
    }
  ],
  "1010 kVA": [
    {
      "label": "Genset Model",
      "value": "GPW - 1010"
    },
    {
      "label": "Power Rating (kVA/ kW)",
      "value": "1010 / 808"
    },
    {
      "label": "No Of Phases",
      "value": "3"
    },
    {
      "label": "Voltage Range (Volts)",
      "value": "415"
    },
    {
      "label": "Current in Amps (1P / 3P @0.8 PF)",
      "value": "1405"
    },
    {
      "label": "Gross engine power (kWm)",
      "value": "889"
    },
    {
      "label": "Gross engine Power (HP)",
      "value": "1192"
    },
    {
      "label": "Dimension LxWxH (mm)",
      "value": "7400 X 2435 X 4699"
    },
    {
      "label": "Integral Fuel tank capacity (Ltrs)",
      "value": "990"
    },
    {
      "label": "DG Dry Weight (kg)",
      "value": "10500"
    }
  ],
  "1250 kVA": [
    {
      "label": "Genset Model",
      "value": "GPW - 1250"
    },
    {
      "label": "Power Rating (kVA/ kW)",
      "value": "1250 / 1000"
    },
    {
      "label": "No Of Phases",
      "value": "3"
    },
    {
      "label": "Voltage Range (Volts)",
      "value": "415"
    },
    {
      "label": "Current in Amps (1P / 3P @0.8 PF)",
      "value": "1738"
    },
    {
      "label": "Gross engine power (kWm)",
      "value": "1100"
    },
    {
      "label": "Gross engine Power (HP)",
      "value": "1475"
    },
    {
      "label": "Dimension LxWxH (mm)",
      "value": "7500 X 2870 X 5036"
    },
    {
      "label": "Integral Fuel tank capacity (Ltrs)",
      "value": "990"
    },
    {
      "label": "DG Dry Weight (kg)",
      "value": "13000"
    }
  ],
  "1500 kVA": [
    {
      "label": "Genset Model",
      "value": "GPW - 1500"
    },
    {
      "label": "Power Rating (kVA/ kW)",
      "value": "1500 / 1200"
    },
    {
      "label": "No Of Phases",
      "value": "3"
    },
    {
      "label": "Voltage Range (Volts)",
      "value": "415"
    },
    {
      "label": "Current in Amps (1P / 3P @0.8 PF)",
      "value": "2085"
    },
    {
      "label": "Gross engine power (kWm)",
      "value": "1350"
    },
    {
      "label": "Gross engine Power (HP)",
      "value": "1810"
    },
    {
      "label": "Dimension LxWxH (mm)",
      "value": "7500 X 2870 X 5036"
    },
    {
      "label": "Integral Fuel tank capacity (Ltrs)",
      "value": "990"
    },
    {
      "label": "DG Dry Weight (kg)",
      "value": "14000"
    }
  ],
  "2000 kVA": [
    {
      "label": "Genset Model",
      "value": "GPW - 2000"
    },
    {
      "label": "Power Rating (kVA/ kW)",
      "value": "2000 / 1600"
    },
    {
      "label": "No Of Phases",
      "value": "3"
    },
    {
      "label": "Voltage Range (Volts)",
      "value": "415"
    },
    {
      "label": "Current in Amps (1P / 3P @0.8 PF)",
      "value": "2780"
    },
    {
      "label": "Gross engine power (kWm)",
      "value": "1800"
    },
    {
      "label": "Gross engine Power (HP)",
      "value": "2414"
    },
    {
      "label": "Dimension LxWxH (mm)",
      "value": "9700 x 3550 x 4890"
    },
    {
      "label": "Integral Fuel tank capacity (Ltrs)",
      "value": "990"
    },
    {
      "label": "DG Dry Weight (kg)",
      "value": "18300"
    }
  ],
  "2250 kVA": [
    {
      "label": "Genset Model",
      "value": "GPW - 2250"
    },
    {
      "label": "Power Rating (kVA/ kW)",
      "value": "2250/1800"
    },
    {
      "label": "No Of Phases",
      "value": "3"
    },
    {
      "label": "Voltage Range (Volts)",
      "value": "415"
    },
    {
      "label": "Current in Amps (1P / 3P @0.8 PF)",
      "value": "3128"
    },
    {
      "label": "Gross engine power (kWm)",
      "value": "TBC"
    },
    {
      "label": "Gross engine Power (HP)",
      "value": "TBC"
    },
    {
      "label": "Dimension LxWxH (mm)",
      "value": "12000 X 4000 X 4000"
    },
    {
      "label": "Integral Fuel tank capacity (Ltrs)",
      "value": "990"
    },
    {
      "label": "DG Dry Weight (kg)",
      "value": "TBC"
    }
  ],
  "2500 kVA": [
    {
      "label": "Genset Model",
      "value": "GPW - 2500"
    },
    {
      "label": "Power Rating (kVA/ kW)",
      "value": "2500 / 2000"
    },
    {
      "label": "No Of Phases",
      "value": "3"
    },
    {
      "label": "Voltage Range (Volts)",
      "value": "415"
    },
    {
      "label": "Current in Amps (1P / 3P @0.8 PF)",
      "value": "3478"
    },
    {
      "label": "Gross engine power (kWm)",
      "value": "2250"
    },
    {
      "label": "Gross engine Power (HP)",
      "value": "3017"
    },
    {
      "label": "Dimension LxWxH (mm)",
      "value": "12192 x 2438 x 2896 (40ft ISO Container)"
    },
    {
      "label": "Integral Fuel tank capacity (Ltrs)",
      "value": "990 / External Bulk Tank"
    },
    {
      "label": "DG Dry Weight (kg)",
      "value": "21000"
    }
  ]
};

export const dgSetsCategories = [
  {
    "id": "dg-sets-small-capacity",
    "name": "Small-Capacity DG Sets",
    "displayName": "Small-Capacity\nDG Sets",
    "fullName": "Greaves Cotton Small-Capacity Diesel Generator Sets",
    "category": "DG Sets",
    "categoryId": "dg-sets",
    "brand": "Greaves Cotton",
    "availableBrands": [
      "Greaves Cotton"
    ],
    "image": "/images/products/dg-sets/small-capacity-dg-sets.webp",
    "badge": "5 \u2013 25 kVA",
    "ratings": [
      "5 kVA",
      "10 kVA",
      "15 kVA",
      "25 kVA"
    ],
    "typicalApplication": "Reliable, fuel-efficient compact power backup for residences, retail shops, clinics, ATMs, and small commercial establishments.",
    "description": "Acoustically engineered soundproof compact diesel generators powered by high-efficiency Greaves engines. Compliant with latest CPCB-IV+ emission standards, offering ultra-low noise, high fuel economy, and compact footprint.",
    "applications": [
      "Independent Residences & Luxury Villas",
      "Retail Showrooms, Boutiques & Supermarkets",
      "Healthcare Clinics & Diagnostic Centers",
      "Banking Branches & 24/7 ATM Kiosks",
      "Small Commercial Offices & Fuel Outlets"
    ],
    "defaultRating": "10 kVA",
    "specifications": [
      {
        "label": "Genset Model",
        "value": "GPWII-PIV- 10M"
      },
      {
        "label": "Power Rating (kVA/ kW)",
        "value": "10 / 8"
      },
      {
        "label": "No Of Phases",
        "value": "1 / 3"
      },
      {
        "label": "Voltage Range (Volts)",
        "value": "230/415"
      },
      {
        "label": "Current in Amps (1P / 3P @0.8 PF)",
        "value": "43.47/13.91"
      },
      {
        "label": "Gross engine power (kWm)",
        "value": "11"
      },
      {
        "label": "Gross engine Power (HP)",
        "value": "15"
      },
      {
        "label": "Dimension LxWxH (mm)",
        "value": "1420(L) (L-1912 Including Ducts)  / X 930 X 1285"
      },
      {
        "label": "Integral Fuel tank capacity (Ltrs)",
        "value": "30"
      },
      {
        "label": "DG Dry Weight (kg)",
        "value": "590"
      }
    ]
  },
  {
    "id": "dg-sets-commercial-industrial",
    "name": "Commercial & Industrial DG Sets",
    "displayName": "Commercial &\nIndustrial DG Sets",
    "fullName": "Greaves Cotton Commercial & Industrial Diesel Generator Sets",
    "category": "DG Sets",
    "categoryId": "dg-sets",
    "brand": "Greaves Cotton",
    "availableBrands": [
      "Greaves Cotton"
    ],
    "image": "/images/products/dg-sets/commercial-industrial-dg-sets.webp",
    "badge": "50 \u2013 200 kVA",
    "ratings": [
      "50 kVA",
      "100 kVA",
      "125 kVA",
      "200 kVA"
    ],
    "typicalApplication": "Medium-to-large prime and standby power for hospitals, IT tech parks, shopping malls, hotels, and manufacturing units.",
    "description": "Rugged medium-to-large diesel generator sets housed in weatherproof, CPCB-IV+ compliant acoustic enclosures. Features microprocessor AMF controllers, heavy-duty radiator cooling, and low lifecycle operating costs.",
    "applications": [
      "Hospitals, Nursing Homes & Medical Facilities",
      "IT Tech Parks, Corporate Offices & Data Hubs",
      "Shopping Malls, Multiplexes & Hypermarkets",
      "Star Hotels, Banquets & Hospitality Resorts",
      "Medium Manufacturing Plants & Warehouses"
    ],
    "defaultRating": "100 kVA",
    "specifications": [
      {
        "label": "Genset Model",
        "value": "GPWII-PIV-100M / GPWII-PIV-100C"
      },
      {
        "label": "Power Rating (kVA/ kW)",
        "value": "100/80"
      },
      {
        "label": "No Of Phases",
        "value": "3"
      },
      {
        "label": "Voltage Range (Volts)",
        "value": "415"
      },
      {
        "label": "Current in Amps (0.8 PF)",
        "value": "139.1"
      },
      {
        "label": "Gross engine power (kWm)",
        "value": "93.2"
      },
      {
        "label": "Gross engine Power (HP)",
        "value": "126.8"
      },
      {
        "label": "Dimension LxWxH (mm)",
        "value": "3247 x 1350 x 2150"
      },
      {
        "label": "Integral Fuel tank capacity (Ltrs)",
        "value": "200"
      },
      {
        "label": "DG Dry Weight (kg)",
        "value": "1610"
      }
    ]
  },
  {
    "id": "dg-sets-heavy-duty",
    "name": "Heavy-Duty DG Sets",
    "displayName": "Heavy-Duty\nDG Sets",
    "fullName": "Greaves Cotton Heavy-Duty Industrial Diesel Generator Sets",
    "category": "DG Sets",
    "categoryId": "dg-sets",
    "brand": "Greaves Cotton",
    "availableBrands": [
      "Greaves Cotton"
    ],
    "image": "/images/products/dg-sets/heavy-duty-dg-sets.webp",
    "badge": "250 \u2013 500 kVA",
    "ratings": [
      "250 kVA",
      "320 kVA",
      "400 kVA",
      "500 kVA"
    ],
    "typicalApplication": "High-output, continuous-duty prime power for heavy manufacturing plants, fabrication yards, stone crushers, and major infrastructure projects.",
    "description": "Heavy-duty industrial power plants built for continuous prime power generation under harsh ambient conditions. Powered by heavy Greaves industrial engines paired with screen-protected brushless alternators.",
    "applications": [
      "Heavy Engineering & Automotive Plants",
      "Infrastructure Projects, Highways & Flyovers",
      "Stone Crushers, Quarries & Mining Operations",
      "Cement, Textile & Chemical Manufacturing Sheds",
      "Continuous Process Industrial Complexes"
    ],
    "defaultRating": "500 kVA",
    "specifications": [
      {
        "label": "Genset Model",
        "value": "GPWII-PIV-500M"
      },
      {
        "label": "Power Rating (kVA/ kW)",
        "value": "500/400"
      },
      {
        "label": "No Of Phases",
        "value": "3"
      },
      {
        "label": "Voltage Range (Volts)",
        "value": "415"
      },
      {
        "label": "Current in Amps (1P / 3P @0.8 PF)",
        "value": "695.6"
      },
      {
        "label": "Gross engine power (kWm)",
        "value": "444"
      },
      {
        "label": "Gross engine Power (HP)",
        "value": "604.1"
      },
      {
        "label": "Dimension LxWxH (mm)",
        "value": "5615 X 2000 X 2965"
      },
      {
        "label": "Integral Fuel tank capacity (Ltrs)",
        "value": "740"
      },
      {
        "label": "DG Dry Weight (kg)",
        "value": "5650"
      }
    ]
  },
  {
    "id": "dg-sets-mega-capacity",
    "name": "Mega-Capacity DG Sets",
    "displayName": "Mega-Capacity\nDG Sets",
    "fullName": "Greaves Cotton Mega-Capacity Industrial Diesel Generator Sets",
    "category": "DG Sets",
    "categoryId": "dg-sets",
    "brand": "Greaves Cotton",
    "availableBrands": [
      "Greaves Cotton"
    ],
    "image": "/images/products/dg-sets/mega-capacity-dg-sets.webp",
    "badge": "1010 \u2013 2500 kVA",
    "ratings": [
      "1010 kVA",
      "1250 kVA",
      "1500 kVA",
      "2000 kVA",
      "2250 kVA",
      "2500 kVA"
    ],
    "typicalApplication": "Multi-megawatt containerized mission-critical power for hyperscale data centers, international airports, metro rail, and mega industrial complexes.",
    "description": "Multi-megawatt ISO-containerized generator solutions engineered for mission-critical baseload and prime utility backup. Features advanced synchronization panels, remote telemetry, and multi-genset paralleling capability.",
    "applications": [
      "Hyperscale Data Centers & Telecommunications Nodes",
      "International Airports & Air Traffic Control Complexes",
      "Metro Rail Transit Systems & Railway Junctions",
      "Mega Steel, Power & Petrochemical Complexes",
      "Government Defense Installations & Strategic Enclaves"
    ],
    "defaultRating": "2000 kVA",
    "specifications": [
      {
        "label": "Genset Model",
        "value": "GPW - 2000"
      },
      {
        "label": "Power Rating (kVA/ kW)",
        "value": "2000 / 1600"
      },
      {
        "label": "No Of Phases",
        "value": "3"
      },
      {
        "label": "Voltage Range (Volts)",
        "value": "415"
      },
      {
        "label": "Current in Amps (1P / 3P @0.8 PF)",
        "value": "2780"
      },
      {
        "label": "Gross engine power (kWm)",
        "value": "1800"
      },
      {
        "label": "Gross engine Power (HP)",
        "value": "2414"
      },
      {
        "label": "Dimension LxWxH (mm)",
        "value": "9700 x 3550 x 4890"
      },
      {
        "label": "Integral Fuel tank capacity (Ltrs)",
        "value": "990"
      },
      {
        "label": "DG Dry Weight (kg)",
        "value": "18300"
      }
    ]
  }
];

export const productCategories = [
  {
    id: 'lighting',
    name: 'Lighting Products',
    shortName: 'Lighting Products',
    icon: 'IconBulb',
    brands: ['Havells', 'Crompton', 'Halonix'],
    description: 'Energy-efficient LED street lighting, industrial high-bay fixtures, cleanroom, flameproof, floodlights and commercial luminaires.',
    featuredImage: '/images/products/lighting/street-lights/led-street-light.webp',
    divisions: lightingDivisions,
    products: [
      /* =========================================================================
         A. STREET LIGHTS — 4 PRODUCTS
         ========================================================================= */
      {
        id: 'lighting-led-street-lights',
        divisionId: 'street-lights',
        divisionName: 'Street Lights',
        name: 'LED Street Lights',
        fullName: 'Energy-Efficient LED Street Lighting Luminaires',
        category: 'Lighting Products',
        categoryId: 'lighting',
        brand: 'Havells',
        availableBrands: ['Havells', 'Crompton', 'Halonix'],
        image: '/images/products/lighting/street-lights/led-street-light.webp',
        badge: 'IP66 Weatherproof',
        typicalApplication: 'Energy-efficient outdoor LED luminaires for reliable street and area lighting.',
        description: 'High-efficiency die-cast aluminum LED street lighting luminaires designed for municipal roads, highways, and commercial campuses. Features precision secondary optics for uniform light distribution and built-in 10kV surge protection.',
        applications: [
          'Municipal & City Roadways',
          'Highways & Expressways',
          'Industrial Township Layouts',
          'Commercial & Residential Campuses'
        ],
        specifications: [
          { label: 'Division Group', value: 'Street Lights' },
          { label: 'Wattage Range', value: '30W / 45W / 60W / 90W / 120W / 150W' },
          { label: 'Verified Brands', value: 'Havells / Crompton / Halonix' },
          { label: 'Housing Material', value: 'High-Pressure Die-Cast Aluminum LM6' },
          { label: 'Ingress Protection', value: 'IP66 Weatherproof & IK08 Impact' },
          { label: 'Luminous Efficacy', value: '> 130 lm/W' },
          { label: 'Surge Protection', value: '10kV / 10kA Integrated SPD' },
          { label: 'Mounting Type', value: 'Adjustable Pole / Spigot Entry (48–60mm)' }
        ]
      },
      {
        id: 'lighting-high-wattage-road-lights',
        divisionId: 'street-lights',
        divisionName: 'Street Lights',
        name: 'High-Wattage Road Lights',
        fullName: 'High-Wattage Multi-Module Road & Highway Luminaires',
        category: 'Lighting Products',
        categoryId: 'lighting',
        brand: 'Crompton',
        availableBrands: ['Havells', 'Crompton', 'Halonix'],
        image: '/images/products/lighting/street-lights/high-wattage-road-light.webp',
        badge: 'High Output',
        typicalApplication: 'High-output, durable luminaires for major roads and highways.',
        description: 'Multi-module heavy-duty LED highway luminaires engineered for high illumination requirements on major arterial expressways, junctions, and flyovers. Built with advanced thermal heatsinks and asymmetric roadway optics.',
        applications: [
          'National & State Highways',
          'Expressways & Toll Plazas',
          'Multi-Lane Arterial Roads & Flyovers',
          'Heavy Transport & Freight Corridors'
        ],
        specifications: [
          { label: 'Division Group', value: 'Street Lights' },
          { label: 'Wattage Range', value: '150W / 200W / 250W / 300W / 400W' },
          { label: 'Verified Brands', value: 'Havells / Crompton / Halonix' },
          { label: 'Optical Design', value: 'Asymmetric Type II / Type III Roadway Distribution' },
          { label: 'Housing Material', value: 'Marine-Grade Die-Cast Aluminum Heatsink' },
          { label: 'Ingress Protection', value: 'IP66 / IP67 Sealed Optical Compartment' },
          { label: 'Lumen Output', value: 'Up to 52,000 Lumens' },
          { label: 'Mounting Type', value: 'Heavy-Duty Spigot Mounting (50–60mm OD)' }
        ]
      },
      {
        id: 'lighting-solar-street-lights',
        divisionId: 'street-lights',
        divisionName: 'Street Lights',
        name: 'Solar Street Lights',
        fullName: 'All-In-One / Split Solar LED Street Lighting Systems',
        category: 'Lighting Products',
        categoryId: 'lighting',
        brand: 'Halonix',
        availableBrands: ['Havells', 'Crompton', 'Halonix'],
        image: '/images/products/lighting/street-lights/solar-street-light.webp',
        badge: 'Eco Friendly',
        typicalApplication: 'Solar-powered LED street lights for eco-friendly, off-grid illumination.',
        description: 'Autonomous solar LED street lighting system integrating high-efficiency monocrystalline PV panels, long-cycle LiFePO4 battery storage, smart MPPT solar charge controller, and intelligent dusk-to-dawn auto-dimming.',
        applications: [
          'Rural & Semi-Urban Roads',
          'Smart City Off-Grid Zones',
          'Remote Industrial & Farmhouse Perimeters',
          'Educational Institutions & Green Campuses'
        ],
        specifications: [
          { label: 'Division Group', value: 'Street Lights' },
          { label: 'PV Module', value: 'High-Efficiency Monocrystalline / Poly Solar Panel' },
          { label: 'Battery Chemistry', value: 'Integrated Lithium Iron Phosphate (LiFePO4)' },
          { label: 'Luminaire Wattage', value: '15W / 20W / 30W / 40W / 60W LED' },
          { label: 'Verified Brands', value: 'Havells / Crompton / Halonix' },
          { label: 'Autonomy', value: '2 to 3 Days Rainy Day Backup' },
          { label: 'Controller', value: 'Smart MPPT with Dusk-to-Dawn Motion Dimming' },
          { label: 'Ingress Protection', value: 'IP65 / IP66 Outdoor Grade' }
        ]
      },
      {
        id: 'lighting-decorative-post-tops',
        divisionId: 'street-lights',
        divisionName: 'Street Lights',
        name: 'Decorative Post Tops',
        fullName: 'Architectural Decorative Post Top Luminaires',
        category: 'Lighting Products',
        categoryId: 'lighting',
        brand: 'Havells',
        availableBrands: ['Havells', 'Crompton', 'Halonix'],
        image: '/images/products/lighting/street-lights/decorative-post-top.webp',
        badge: 'Architectural',
        typicalApplication: 'Aesthetic and durable luminaires for streetscapes, parks and public spaces.',
        description: 'Architectural post-top outdoor luminaires blending aesthetic heritage lantern styling with high-performance LED efficiency. Designed for pedestrian pathways, town squares, heritage zones, and landscaped parks.',
        applications: [
          'Heritage Streetscapes & Promenades',
          'Public Parks & City Gardens',
          'Township Walkways & Gated Enclaves',
          'Pedestrian Plazas & Resort Pathways'
        ],
        specifications: [
          { label: 'Division Group', value: 'Street Lights' },
          { label: 'Wattage Range', value: '35W / 45W / 60W / 80W' },
          { label: 'Verified Brands', value: 'Havells / Crompton / Halonix' },
          { label: 'Design Style', value: 'Heritage Lantern / Contemporary Architectural Post Top' },
          { label: 'Diffuser Material', value: 'UV-Stabilized Clear / Frosted Polycarbonate' },
          { label: 'Housing', value: 'Die-Cast Aluminum with Anti-Corrosion Treatment' },
          { label: 'Color Temperature', value: '3000K Warm White / 4000K Neutral White' },
          { label: 'Mounting Type', value: 'Post-Top Spigot (60mm / 76mm Diameter)' }
        ]
      },

      /* =========================================================================
         B. INDUSTRIAL LIGHTING — 6 PRODUCTS
         ========================================================================= */
      {
        id: 'lighting-led-high-bay',
        divisionId: 'industrial-lighting',
        divisionName: 'Industrial Lighting',
        name: 'LED High-Bay Lights',
        fullName: 'Industrial UFO LED High-Bay Luminaires',
        category: 'Lighting Products',
        categoryId: 'lighting',
        brand: 'Crompton',
        availableBrands: ['Havells', 'Crompton', 'Halonix'],
        image: '/images/products/lighting/industrial-lighting/led-high-bay.webp',
        badge: 'Heavy Duty',
        typicalApplication: 'Illumination of high-ceiling areas such as factories, warehouses and workshops.',
        description: 'Circular UFO LED high-bay fixtures with finned die-cast aluminum heatsinks for maximum thermal dissipation. Engineered for high-ceiling industrial warehouses, manufacturing plants, and heavy fabrication shops.',
        applications: [
          'Manufacturing Plants & Workshops',
          'Warehouses & Logistics Hubs',
          'Heavy Fabrication Sheds',
          'Indoor Sports Complexes & Hangars'
        ],
        specifications: [
          { label: 'Division Group', value: 'Industrial Lighting' },
          { label: 'Wattage Range', value: '80W / 100W / 150W / 200W' },
          { label: 'Verified Brands', value: 'Havells / Crompton / Halonix' },
          { label: 'Form Factor', value: 'UFO Radial Die-Cast Aluminum LM6' },
          { label: 'Beam Angle', value: '60° / 90° / 120° Polycarbonate Optics' },
          { label: 'Luminous Efficacy', value: '140 – 150 lm/W' },
          { label: 'Mounting Type', value: 'Heavy-Duty Eye-Bolt Suspension / Bracket' },
          { label: 'Ingress Protection', value: 'IP65 / IP66 Dust & Water Jet Resistant' }
        ]
      },
      {
        id: 'lighting-industrial-led-battens',
        divisionId: 'industrial-lighting',
        divisionName: 'Industrial Lighting',
        name: 'Industrial LED Battens',
        fullName: 'Heavy-Duty Industrial LED Battens & Trunking',
        category: 'Lighting Products',
        categoryId: 'lighting',
        brand: 'Havells',
        availableBrands: ['Havells', 'Crompton', 'Halonix'],
        image: '/images/products/lighting/industrial-lighting/industrial-led-batten.webp',
        badge: 'Corrosion Proof',
        typicalApplication: 'General lighting for industrial areas such as production floors, utility zones and corridors.',
        description: 'Continuous heavy-duty industrial LED battens featuring durable extruded aluminum bodies and high-transmittance polycarbonate diffusers. Designed for uniform general lighting across production assembly lines and corridors.',
        applications: [
          'Production Assembly Lines',
          'Textile & Garment Mills',
          'Industrial Passageways & Utility Rooms',
          'Automotive Workshops & Packaging Units'
        ],
        specifications: [
          { label: 'Division Group', value: 'Industrial Lighting' },
          { label: 'Wattage Range', value: '20W / 28W / 36W / 40W / 54W' },
          { label: 'Verified Brands', value: 'Havells / Crompton / Halonix' },
          { label: 'Length Options', value: '2 Feet / 4 Feet Extruded Profile' },
          { label: 'Housing Material', value: 'Corrosion-Resistant Extruded Aluminum / PC' },
          { label: 'Diffuser', value: 'Shatterproof High-Transmittance Opal Diffuser' },
          { label: 'Wiring Option', value: 'Loop-In / Loop-Out Through-Wiring' },
          { label: 'Mounting Type', value: 'Surface Mounting / Chain Suspension' }
        ]
      },
      {
        id: 'lighting-led-canopy-lights',
        divisionId: 'industrial-lighting',
        divisionName: 'Industrial Lighting',
        name: 'LED Canopy Lights',
        fullName: 'Recessed / Surface LED Canopy Luminaires',
        category: 'Lighting Products',
        categoryId: 'lighting',
        brand: 'Halonix',
        availableBrands: ['Havells', 'Crompton', 'Halonix'],
        image: '/images/products/lighting/industrial-lighting/led-canopy-light.webp',
        badge: 'Low Glare',
        typicalApplication: 'Lighting for canopies such as fuel stations, entryways and loading areas.',
        description: 'Low-profile square recessed and surface-mount LED canopy luminaires. Specifically built with glare-controlled symmetric optics to deliver bright, comfortable illumination under fuel retail canopies and loading docks.',
        applications: [
          'Petrol / Fuel Retail Outlets & Gas Stations',
          'Warehouse Loading Bays & Depots',
          'Toll Plaza Canopies',
          'Commercial Drive-Through Entryways'
        ],
        specifications: [
          { label: 'Division Group', value: 'Industrial Lighting' },
          { label: 'Wattage Range', value: '60W / 80W / 100W / 120W' },
          { label: 'Verified Brands', value: 'Havells / Crompton / Halonix' },
          { label: 'Form Factor', value: 'Square Die-Cast Aluminum Housing' },
          { label: 'Optics', value: 'Anti-Glare Frosted Tempered Glass / Symmetric Lens' },
          { label: 'Mounting Type', value: 'Recessed Soffit / Surface Ceiling Flange' },
          { label: 'Ingress Protection', value: 'IP65 Dustproof & Water Resistant' },
          { label: 'Luminous Efficacy', value: '> 125 lm/W' }
        ]
      },
      {
        id: 'lighting-led-well-glass',
        divisionId: 'industrial-lighting',
        divisionName: 'Industrial Lighting',
        name: 'LED Well-Glass Lights',
        fullName: 'Heavy-Duty Industrial LED Well-Glass Luminaires',
        category: 'Lighting Products',
        categoryId: 'lighting',
        brand: 'Crompton',
        availableBrands: ['Havells', 'Crompton', 'Halonix'],
        image: '/images/products/lighting/industrial-lighting/led-well-glass.webp',
        badge: 'Harsh Environment',
        typicalApplication: 'Durable lighting for harsh industrial environments such as plants, mills and heavy-duty areas.',
        description: 'Rugged industrial well-glass fixtures constructed from copper-free die-cast aluminum with thermal shock-resistant borosilicate glass domes and protective wire guards. Built for corrosive, damp, and dusty industrial plants.',
        applications: [
          'Thermal Power Plants & Boiler Rooms',
          'Cement & Steel Manufacturing Mills',
          'Chemical Processing Units',
          'Coal Handling Yards & Conveyors'
        ],
        specifications: [
          { label: 'Division Group', value: 'Industrial Lighting' },
          { label: 'Wattage Range', value: '30W / 45W / 60W / 70W / 90W' },
          { label: 'Verified Brands', value: 'Havells / Crompton / Halonix' },
          { label: 'Housing Material', value: 'Heavy Die-Cast LM6 Aluminum Alloy' },
          { label: 'Globe & Guard', value: 'Thermal Shock Borosilicate Glass + SS Guard' },
          { label: 'Ingress Protection', value: 'IP65 / IP66 Severe Weather Resistant' },
          { label: 'Mounting Type', value: 'Eye-Bolt Suspension / Wall Bracket / Stanchion' },
          { label: 'Corrosion Rating', value: 'Chemical & Saline Environment Resistant' }
        ]
      },
      {
        id: 'lighting-cleanroom-lights',
        divisionId: 'industrial-lighting',
        divisionName: 'Industrial Lighting',
        name: 'Cleanroom Lights',
        fullName: 'Sealed Bottom-Opening Cleanroom LED Luminaires',
        category: 'Lighting Products',
        categoryId: 'lighting',
        brand: 'Havells',
        availableBrands: ['Havells', 'Crompton', 'Halonix'],
        image: '/images/products/lighting/industrial-lighting/cleanroom-light.webp',
        badge: 'Pharma Grade',
        typicalApplication: 'Controlled, contamination-free lighting for cleanrooms in pharma, electronics and food processing.',
        description: 'Contamination-free cleanroom luminaires with bottom-opening sealed stainless steel frames and non-hygroscopic neoprene gaskets. Fully compliant with Class 100 to Class 100,000 cleanroom operational requirements.',
        applications: [
          'Pharmaceutical Formulations & Laboratories',
          'Semiconductor & Microelectronics Fabrication',
          'Biotechnology Cleanrooms (Class 100 – 100,000)',
          'Hygienic Food Processing & Dairy Units'
        ],
        specifications: [
          { label: 'Division Group', value: 'Industrial Lighting' },
          { label: 'Wattage Range', value: '36W / 45W / 60W / 72W' },
          { label: 'Verified Brands', value: 'Havells / Crompton / Halonix' },
          { label: 'Cleanroom Class', value: 'Class 1000 / ISO Class 5 to 8 Compliant' },
          { label: 'Housing Material', value: 'CRCA / SS304 with Antimicrobial Powder Coating' },
          { label: 'Diffuser', value: 'Sealed Toughened Glass with Neoprene Gasket' },
          { label: 'Maintenance', value: 'Bottom / Top Opening Sealed Frame' },
          { label: 'Ingress Protection', value: 'IP65 Front & Rear Sealed' }
        ]
      },
      {
        id: 'lighting-flameproof-lights',
        divisionId: 'industrial-lighting',
        divisionName: 'Industrial Lighting',
        name: 'Flameproof Lights',
        fullName: 'Ex-d Flameproof & Explosion-Proof LED Luminaires',
        category: 'Lighting Products',
        categoryId: 'lighting',
        brand: 'Crompton',
        availableBrands: ['Havells', 'Crompton', 'Halonix'],
        image: '/images/products/lighting/industrial-lighting/flameproof-light.webp',
        badge: 'Ex-d Certified',
        typicalApplication: 'Safe lighting for hazardous areas such as oil & gas, chemical, solvent and other explosive environments.',
        description: 'Explosion-proof Ex-d certified LED luminaires engineered for Zone 1 and Zone 2 hazardous gas and vapor areas. Enclosed in heavy-duty cast aluminum alloy with heat-resistant toughened glass and robust wire cage.',
        applications: [
          'Oil Refineries & Petrochemical Complexes',
          'LPG / CNG Gas Bottling Plants & Fuel Depots',
          'Paint Manufacturing & Spray Booth Facilities',
          'Fertilizer Plants & Solvent Storage Areas'
        ],
        specifications: [
          { label: 'Division Group', value: 'Industrial Lighting' },
          { label: 'Zone Classification', value: 'Zone 1 & Zone 2 (Gas Group IIA, IIB, IIC)' },
          { label: 'Verified Brands', value: 'Havells / Crompton / Halonix' },
          { label: 'Certification', value: 'CIMFR / PESO / ATEX Approved' },
          { label: 'Housing Material', value: 'Cast Aluminum Alloy LM6 Flameproof Enclosure' },
          { label: 'Glass & Guard', value: 'Toughened Heat-Resistant Clear Glass with SS Guard' },
          { label: 'Wattage Range', value: '30W / 45W / 60W / 80W / 100W' },
          { label: 'Ingress Protection', value: 'IP66 Hazardous Duty Rated' }
        ]
      },

      /* =========================================================================
         C. OTHER LIGHTING PRODUCTS — 6 PRODUCTS
         ========================================================================= */
      {
        id: 'lighting-led-floodlights',
        divisionId: 'other-lighting',
        divisionName: 'Other Lighting Products',
        name: 'LED Floodlights',
        fullName: 'High-Power Outdoor Architectural & Area LED Floodlights',
        category: 'Lighting Products',
        categoryId: 'lighting',
        brand: 'Havells',
        availableBrands: ['Havells', 'Crompton', 'Halonix'],
        image: '/images/products/lighting/other-lighting/led-floodlight.webp',
        badge: 'High Power',
        typicalApplication: 'Outdoor area, facade and perimeter lighting.',
        description: 'Robust outdoor rectangular LED floodlights with heavy adjustable trunnion brackets, die-cast aluminum heat sinks, and multiple beam angle optics. Ideal for architectural building facades, container yards, and substation perimeters.',
        applications: [
          'Building Facades & Monuments',
          'Substation Switchyards & Yards',
          'Sports Arenas & Stadium Playgrounds',
          'Industrial Security Perimeter Zones'
        ],
        specifications: [
          { label: 'Division Group', value: 'Other Lighting Products' },
          { label: 'Wattage Range', value: '50W / 100W / 150W / 200W / 250W / 400W' },
          { label: 'Verified Brands', value: 'Havells / Crompton / Halonix' },
          { label: 'Optical Beam', value: 'Narrow (30°), Medium (60°), Wide (90° x 120°)' },
          { label: 'Housing Material', value: 'Die-Cast Aluminum with Aerofoil Fins' },
          { label: 'Mounting Type', value: 'Heavy-Duty Adjustable Trunnion Bracket' },
          { label: 'Ingress Protection', value: 'IP66 & IK08 High Impact Rating' },
          { label: 'Lumen Output', value: 'Up to 56,000 Lumens' }
        ]
      },
      {
        id: 'lighting-led-panel-lights',
        divisionId: 'other-lighting',
        divisionName: 'Other Lighting Products',
        name: 'LED Panel Lights',
        fullName: 'Ultra-Slim Edge-Lit & Back-Lit LED Panel Lights',
        category: 'Lighting Products',
        categoryId: 'lighting',
        brand: 'Halonix',
        availableBrands: ['Havells', 'Crompton', 'Halonix'],
        image: '/images/products/lighting/other-lighting/led-panel-light.webp',
        badge: 'UGR < 19',
        typicalApplication: 'General indoor lighting for offices, classrooms and commercial spaces.',
        description: 'Sleek 2x2 ft ultra-slim LED panel lights with micro-prismatic diffusers designed for glare-free, uniform light distribution. Engineered to meet modern corporate office standards with UGR < 19 comfort rating.',
        applications: [
          'Corporate IT Parks & Workspaces',
          'Educational Institutions & Classrooms',
          'Hospitals, Clinics & Healthcare Spaces',
          'Retail Showrooms & Commercial Buildings'
        ],
        specifications: [
          { label: 'Division Group', value: 'Other Lighting Products' },
          { label: 'Size Options', value: '2x2 ft (600x600mm) / 1x4 ft / 2x4 ft' },
          { label: 'Wattage Range', value: '28W / 36W / 40W / 48W' },
          { label: 'Verified Brands', value: 'Havells / Crompton / Halonix' },
          { label: 'Frame & Housing', value: 'Extruded Anodized Aluminum with Seamless Edges' },
          { label: 'Glare Rating', value: 'UGR < 19 Low Glare for Eye Comfort' },
          { label: 'Color Temperature', value: '4000K Neutral White / 6500K Cool White' },
          { label: 'Mounting Type', value: 'Recessed False Ceiling / Surface / Suspended' }
        ]
      },
      {
        id: 'lighting-led-linear-lights',
        divisionId: 'other-lighting',
        divisionName: 'Other Lighting Products',
        name: 'LED Linear Lights',
        fullName: 'Architectural Suspended / Surface LED Linear Luminaires',
        category: 'Lighting Products',
        categoryId: 'lighting',
        brand: 'Crompton',
        availableBrands: ['Havells', 'Crompton', 'Halonix'],
        image: '/images/products/lighting/other-lighting/led-linear-light.webp',
        badge: 'Architectural',
        typicalApplication: 'Continuous, uniform lighting for workspaces, corridors and retail areas.',
        description: 'Architectural linear LED pendant fixtures in matte black finish, suspended by aircraft cables. Provides clean continuous runs of seamless illumination for modern workspaces, boardrooms, and upscale retail corridors.',
        applications: [
          'Modern Open-Plan Workspaces',
          'Executive Boardrooms & Conference Rooms',
          'Upscale Retail Corridors & Aisles',
          'Architectural Reception Galleries'
        ],
        specifications: [
          { label: 'Division Group', value: 'Other Lighting Products' },
          { label: 'Wattage Range', value: '24W / 36W / 48W / 60W per section' },
          { label: 'Verified Brands', value: 'Havells / Crompton / Halonix' },
          { label: 'Profile Finish', value: 'Matte Black / Anodized Aluminum / White' },
          { label: 'Length Options', value: '4 Feet (1200mm) / 8 Feet (2400mm) Continuous' },
          { label: 'Optics', value: 'Micro-Prismatic Opal Diffuser Seamless Joint' },
          { label: 'Mounting Type', value: 'Suspended Aircraft Cable / Surface / Recessed' },
          { label: 'Color Rendering', value: 'CRI > 85 High Color Fidelity' }
        ]
      },
      {
        id: 'lighting-led-downlights',
        divisionId: 'other-lighting',
        divisionName: 'Other Lighting Products',
        name: 'LED Downlights',
        fullName: 'Commercial & Architectural Recessed COB LED Downlights',
        category: 'Lighting Products',
        categoryId: 'lighting',
        brand: 'Havells',
        availableBrands: ['Havells', 'Crompton', 'Halonix'],
        image: '/images/products/lighting/other-lighting/led-downlight.webp',
        badge: 'COB Focus',
        typicalApplication: 'Focused and general lighting for homes, offices and commercial interiors.',
        description: 'Recessed circular COB LED downlights with deep reflector optics and grooved aluminum heat sinks. Engineered for warm, glare-free accent and ambient lighting in hospitality, retail, and commercial interiors.',
        applications: [
          'Reception Lobbies & Waiting Areas',
          'Hotel Hospitality & Banquet Spaces',
          'Commercial Retail Boutiques',
          'Premium Residential & Office Interiors'
        ],
        specifications: [
          { label: 'Division Group', value: 'Other Lighting Products' },
          { label: 'Wattage Range', value: '7W / 12W / 15W / 18W / 24W' },
          { label: 'Verified Brands', value: 'Havells / Crompton / Halonix' },
          { label: 'Cut-Out Diameter', value: '75mm / 100mm / 150mm / 200mm' },
          { label: 'Housing & Trim', value: 'Die-Cast Aluminum with Pure White Trim Ring' },
          { label: 'Optics', value: 'Faceted Reflector / Deep Recessed Anti-Glare COB' },
          { label: 'Driver', value: 'High-Efficiency Isolated Constant Current Driver' },
          { label: 'Mounting Type', value: 'Heavy-Duty Spring Loaded Ceiling Clips' }
        ]
      },
      {
        id: 'lighting-landscape-lights',
        divisionId: 'other-lighting',
        divisionName: 'Other Lighting Products',
        name: 'Landscape Lights',
        fullName: 'Architectural Outdoor Landscape LED Bollards & Fixtures',
        category: 'Lighting Products',
        categoryId: 'lighting',
        brand: 'Crompton',
        availableBrands: ['Havells', 'Crompton', 'Halonix'],
        image: '/images/products/lighting/other-lighting/landscape-light.webp',
        badge: 'Outdoor IP65',
        typicalApplication: 'Pathway, garden and outdoor landscape illumination.',
        description: 'Matte black cylindrical architectural LED bollard luminaires designed for ground mounting along walkways, gardens, and resort grounds. Delivers 360-degree radial warm illumination without upward sky glow.',
        applications: [
          'Walkways & Garden Pathways',
          'Resort & Hotel Landscaped Grounds',
          'Corporate Campus Lawns & Entry Paths',
          'Residential Township Courtyards'
        ],
        specifications: [
          { label: 'Division Group', value: 'Other Lighting Products' },
          { label: 'Wattage Range', value: '10W / 15W / 20W / 25W' },
          { label: 'Verified Brands', value: 'Havells / Crompton / Halonix' },
          { label: 'Form Factor', value: 'Cylindrical Architectural Bollard' },
          { label: 'Housing Material', value: 'Extruded Die-Cast Aluminum + UV Coating' },
          { label: 'Light Distribution', value: '360° Radial Downward Illumination' },
          { label: 'Ingress Protection', value: 'IP65 Weatherproof & Anti-Corrosion' },
          { label: 'Color Temperature', value: '3000K Warm White Architectural Glow' }
        ]
      },
      {
        id: 'lighting-led-bulkhead-lights',
        divisionId: 'other-lighting',
        divisionName: 'Other Lighting Products',
        name: 'LED Bulkhead Lights',
        fullName: 'Rugged Weatherproof & Vandal-Resistant LED Bulkheads',
        category: 'Lighting Products',
        categoryId: 'lighting',
        brand: 'Halonix',
        availableBrands: ['Havells', 'Crompton', 'Halonix'],
        image: '/images/products/lighting/other-lighting/led-bulkhead-light.webp',
        badge: 'IK10 Vandal Proof',
        typicalApplication: 'Rugged, weather-resistant lighting for staircases, utility areas and outdoor walls.',
        description: 'Vandal-resistant circular die-cast aluminum bulkhead luminaires with protective cross-hatch wire cages and UV-stabilized opal diffusers. Built for high-traffic stairwells, parking basements, and exterior walls.',
        applications: [
          'Commercial Fire Stairwells & Exit Corridors',
          'Basement Parking Facilities',
          'External Building Perimeter Walls',
          'Underground Utility Tunnels & Walkways'
        ],
        specifications: [
          { label: 'Division Group', value: 'Other Lighting Products' },
          { label: 'Wattage Range', value: '10W / 15W / 20W' },
          { label: 'Verified Brands', value: 'Havells / Crompton / Halonix' },
          { label: 'Shape Options', value: 'Circular & Oval with Protective Die-Cast Cage' },
          { label: 'Impact & Ingress', value: 'IK10 Vandal Resistant & IP65 Weatherproof' },
          { label: 'Diffuser Material', value: 'UV-Stabilized Ribbed Opal Polycarbonate' },
          { label: 'Mounting Type', value: 'Wall / Ceiling Surface Mount' },
          { label: 'Emergency Backup', value: 'Optional Integrated 3-Hour Emergency Kit' }
        ]
      }
    ]
  },
  {
    id: 'cables',
    name: 'Wires & Cables',
    shortName: 'Wires & Cables',
    icon: 'IconCables',
    brands: ['Polycab', 'Grandlay', 'Paragon'],
    description: 'Armoured power cables, HT/LT underground distribution cables, multi-core control cables, and instrumentation wiring.',
    featuredImage: '/images/products/cables/lt-armoured/lt-aluminium-armoured.webp',
    divisions: cableDivisions,
    products: [
      /* =========================================================================
         DIVISION 1: LT ARMOURED POWER CABLES (2 Products)
         ========================================================================= */
      {
        id: 'cables-lt-aluminium-armoured',
        divisionId: 'lt-armoured',
        divisionName: 'LT Armoured Power Cables',
        name: 'LT Aluminium Armoured Power Cables',
        fullName: 'LT Aluminium Conductor XLPE Insulated Armoured Power Cables',
        category: 'Wires & Cables',
        categoryId: 'cables',
        brand: 'Polycab',
        availableBrands: ['Polycab', 'Grandlay', 'Paragon'],
        image: '/images/products/cables/lt-armoured/lt-aluminium-armoured.webp',
        badge: 'IS 7098 (Pt 1)',
        typicalApplication: '4-core XLPE insulated, aluminium conductor, steel armoured power cables for reliable low-tension power distribution.',
        description: 'Heavy-duty LT aluminium armoured power cables manufactured with high-conductivity stranded aluminium conductors, cross-linked polyethylene (XLPE) insulation, galvanized steel round wire / flat strip armouring, and durable outer PVC/FRLS jacketing. Engineered for underground direct burial, industrial power feeders, and main distribution panels.',
        applications: [
          'Underground LT Power Distribution Mains',
          'Industrial Plant & Factory Sub-Feeders',
          'Commercial Building Distribution Panels',
          'Municipal Infrastructure Power Networks'
        ],
        specifications: [
          { label: 'Division Group', value: 'LT Armoured Power Cables' },
          { label: 'Voltage Grade', value: '1100V (1.1 kV)' },
          { label: 'Conductor Material', value: 'High Conductivity Electrolytic H4 Grade Aluminium' },
          { label: 'Insulation', value: 'Cross-Linked Polyethylene (XLPE) 90°C Rated' },
          { label: 'Armouring', value: 'Galvanized Steel Round Wire / Flat Strip (GSWA / GSFA)' },
          { label: 'Outer Sheath', value: 'Heavy Duty PVC Type ST2 / FRLS' },
          { label: 'Core Configuration', value: '1C, 2C, 3C, 3.5C, 4 Core (up to 630 sq.mm)' },
          { label: 'Standard', value: 'IS 7098 (Part 1) / IEC 60502-1' },
          { label: 'Verified Brands', value: 'Polycab / Grandlay / Paragon' }
        ]
      },
      {
        id: 'cables-lt-copper-armoured',
        divisionId: 'lt-armoured',
        divisionName: 'LT Armoured Power Cables',
        name: 'LT Copper Armoured Power Cables',
        fullName: 'LT Annealed Copper Conductor XLPE Armoured Power Cables',
        category: 'Wires & Cables',
        categoryId: 'cables',
        brand: 'Grandlay',
        availableBrands: ['Polycab', 'Grandlay', 'Paragon'],
        image: '/images/products/cables/lt-armoured/lt-copper-armoured.webp',
        badge: 'High Purity Copper',
        typicalApplication: '4-core XLPE insulated, copper conductor, steel armoured power cables for safe and efficient low-tension power supply.',
        description: 'High-performance LT copper armoured power cables designed with 99.97% high-purity electrolytic tough pitch annealed copper conductors, premium XLPE insulation, galvanized steel armour, and robust extruded outer sheath. Ideal for critical installations requiring low electrical resistance, minimal voltage drop, and high mechanical protection.',
        applications: [
          'Critical Industrial Equipment & Machinery Feeders',
          'Data Centers & Tech Park Main Incomers',
          'Hospital & Healthcare Essential Power Circuits',
          'Heavy Duty Motor Control Centers (MCC)'
        ],
        specifications: [
          { label: 'Division Group', value: 'LT Armoured Power Cables' },
          { label: 'Voltage Grade', value: '1100V (1.1 kV)' },
          { label: 'Conductor Material', value: '99.97% Pure Electrolytic Annealed Plain Copper' },
          { label: 'Insulation', value: 'High Dielectric XLPE (Rated up to 90°C continuous)' },
          { label: 'Armouring', value: 'Galvanized Steel Wire / Strip Armoured' },
          { label: 'Outer Sheath', value: 'UV & Moisture Resistant PVC / FRLS' },
          { label: 'Core Configuration', value: '2 Core, 3 Core, 4 Core (1.5 to 400 sq.mm)' },
          { label: 'Standard', value: 'IS 7098 (Part 1) / IS 1554 (Part 1)' },
          { label: 'Verified Brands', value: 'Polycab / Grandlay / Paragon' }
        ]
      },

      /* =========================================================================
         DIVISION 2: HT ARMOURED POWER CABLES (4 Products)
         ========================================================================= */
      {
        id: 'cables-ht-6-6kv-armoured',
        divisionId: 'ht-armoured',
        divisionName: 'HT Armoured Power Cables',
        name: '6.6 kV Armoured Cables',
        fullName: '6.6 kV (E/UE) HT XLPE Insulated Armoured Power Cables',
        category: 'Wires & Cables',
        categoryId: 'cables',
        brand: 'Polycab',
        availableBrands: ['Polycab', 'Grandlay', 'Paragon'],
        image: '/images/products/cables/ht-armoured/ht-6-6kv-armoured.webp',
        badge: '6.6 kV Grade',
        typicalApplication: 'Armoured HT XLPE power cables for 6.6 kV power distribution.',
        description: 'Medium-voltage 6.6 kV HT armoured power cables manufactured with compacted circular stranded aluminium/copper conductors, triple extruded cross-linking (conductor screen, XLPE dielectric insulation, and insulation screen), copper tape screening, galvanized steel wire/strip armouring, and tough PVC/HDPE outer jacket.',
        applications: [
          'Industrial Primary Power Distribution',
          'Captive Power Plant & Cogeneration Units',
          '6.6 kV Medium-Voltage Switchgear Feeders',
          'Heavy Processing Plants & Refineries'
        ],
        specifications: [
          { label: 'Division Group', value: 'HT Armoured Power Cables' },
          { label: 'Voltage Rating', value: '6.6 kV (Earthed / Unearthed)' },
          { label: 'Conductor', value: 'Compacted Stranded Aluminium / Copper' },
          { label: 'Insulation', value: 'Dry Cured Gas Vulcanized XLPE' },
          { label: 'Screening', value: 'Extruded Semi-Conducting Compound + Copper Tape' },
          { label: 'Armouring', value: 'Galvanized Steel Flat Strip / Round Wire' },
          { label: 'Outer Sheath', value: 'Heavy Duty PVC ST2 / Flame Retardant' },
          { label: 'Standard', value: 'IS 7098 (Part 2) / IEC 60502-2' },
          { label: 'Verified Brands', value: 'Polycab / Grandlay / Paragon' }
        ]
      },
      {
        id: 'cables-ht-11kv-armoured',
        divisionId: 'ht-armoured',
        divisionName: 'HT Armoured Power Cables',
        name: '11 kV Armoured Cables',
        fullName: '11 kV (E/UE) HT XLPE Insulated Armoured Power Cables',
        category: 'Wires & Cables',
        categoryId: 'cables',
        brand: 'Paragon',
        availableBrands: ['Polycab', 'Grandlay', 'Paragon'],
        image: '/images/products/cables/ht-armoured/ht-11kv-armoured.webp',
        badge: '11 kV Substation',
        typicalApplication: 'Armoured HT XLPE power cables for 11 kV power distribution.',
        description: 'Utility-grade 11 kV HT armoured power cables designed for primary utility power grids, sub-stations, and heavy industrial plant complexes. Built with triple dry-cured extrusion technology to eliminate voids, micro-contaminants, and partial discharge.',
        applications: [
          '11 kV Power Utility Grid Networks',
          'Substation Step-Down Transformers',
          'Industrial Campus Ring Main Distribution',
          'Renewable Solar & Wind Farm Sub-Feeder Lines'
        ],
        specifications: [
          { label: 'Division Group', value: 'HT Armoured Power Cables' },
          { label: 'Voltage Rating', value: '11 kV (Earthed / Unearthed)' },
          { label: 'Conductor', value: 'Electrolytic Grade Compacted Aluminium / Copper' },
          { label: 'Insulation', value: 'Triple Extruded CCV Cured XLPE' },
          { label: 'Screening', value: 'Metallic Copper Screening Tape per Core' },
          { label: 'Armouring', value: 'Heavy Galvanized Steel Strip / Wire Armour' },
          { label: 'Outer Sheath', value: 'Extruded Black PVC / High-Density Polyethylene' },
          { label: 'Standard', value: 'IS 7098 (Part 2) / BS 6622' },
          { label: 'Verified Brands', value: 'Polycab / Grandlay / Paragon' }
        ]
      },
      {
        id: 'cables-ht-22kv-armoured',
        divisionId: 'ht-armoured',
        divisionName: 'HT Armoured Power Cables',
        name: '22 kV Armoured Cables',
        fullName: '22 kV (E/UE) Heavy-Duty HT XLPE Armoured Power Cables',
        category: 'Wires & Cables',
        categoryId: 'cables',
        brand: 'Polycab',
        availableBrands: ['Polycab', 'Grandlay', 'Paragon'],
        image: '/images/products/cables/ht-armoured/ht-22kv-armoured.webp',
        badge: '22 kV High Voltage',
        typicalApplication: 'Armoured HT XLPE power cables for 22 kV power distribution.',
        description: 'High-voltage 22 kV underground power transmission cables constructed with thick cross-linked dielectric insulation, precision metallic screening, and heavy galvanized steel armouring to deliver dependable high-voltage bulk transmission without transmission loss or line degradation.',
        applications: [
          '22 kV State Electricity Board Transmission Grids',
          'Heavy Steel Mills, Mining & Chemical Complexes',
          'Bulk Power Substation Feeder Interconnects',
          'Metro Rail & Urban Rapid Transit Substations'
        ],
        specifications: [
          { label: 'Division Group', value: 'HT Armoured Power Cables' },
          { label: 'Voltage Rating', value: '22 kV (E / UE Grade)' },
          { label: 'Conductor', value: 'Compacted Aluminium / Copper Strands' },
          { label: 'Insulation', value: 'Ultra-Pure Cross-Linked Polyethylene (XLPE)' },
          { label: 'Dielectric Screen', value: 'Bonded Semi-Conducting Screen + Copper Shield' },
          { label: 'Mechanical Armour', value: 'Heavy Galvanized Steel Wire / Strip' },
          { label: 'Outer Sheath', value: 'Anti-Termite & Moisture-Proof PVC / HDPE' },
          { label: 'Standard', value: 'IS 7098 (Part 2) / IEC 60502-2' },
          { label: 'Verified Brands', value: 'Polycab / Grandlay / Paragon' }
        ]
      },
      {
        id: 'cables-ht-33kv-armoured',
        divisionId: 'ht-armoured',
        divisionName: 'HT Armoured Power Cables',
        name: '33 kV Armoured Cables',
        fullName: '33 kV (E/UE) Extra High Voltage XLPE Armoured Power Cables',
        category: 'Wires & Cables',
        categoryId: 'cables',
        brand: 'Grandlay',
        availableBrands: ['Polycab', 'Grandlay', 'Paragon'],
        image: '/images/products/cables/ht-armoured/ht-33kv-armoured.webp',
        badge: '33 kV Substation',
        typicalApplication: 'Armoured HT XLPE power cables for 33 kV power distribution.',
        description: 'Extra-high-voltage 33 kV HT armoured power cables engineered for critical regional substations, massive solar solar parks, and large-scale industrial infrastructure. Triple extruded continuous vulcanization guarantees extraordinary dielectric endurance, lightning impulse resistance, and long-term durability.',
        applications: [
          '33 kV Sub-Transmission & Substation Interlinks',
          'Large Utility-Scale Solar PV Power Plants',
          'Wind Turbine Generation Grid Interconnections',
          'Heavy Industrial Infrastructure & Mining Lines'
        ],
        specifications: [
          { label: 'Division Group', value: 'HT Armoured Power Cables' },
          { label: 'Voltage Rating', value: '33 kV (Earthed / Unearthed System)' },
          { label: 'Conductor Type', value: 'Compacted Circular Stranded Aluminium / Copper' },
          { label: 'Dielectric Insulation', value: 'Super-Clean XLPE Insulation via Dry Nitrogen Curing' },
          { label: 'Screening Layers', value: 'Triple Extruded Semi-Con + Heavy Copper Tape' },
          { label: 'Armour Protection', value: 'Heavy Duty Galvanized Steel Strip / Wire Armour' },
          { label: 'Outer Jacket', value: 'Tough Anti-Rodent / UV Resisting PVC / HDPE' },
          { label: 'Standard', value: 'IS 7098 (Part 2) / IEC 60502-2' },
          { label: 'Verified Brands', value: 'Polycab / Grandlay / Paragon' }
        ]
      },

      /* =========================================================================
         DIVISION 3: INDUSTRIAL ARMOURED CABLES (3 Products)
         ========================================================================= */
      {
        id: 'cables-industrial-armoured-control',
        divisionId: 'industrial-armoured',
        divisionName: 'Industrial Armoured Cables',
        name: 'Armoured Control Cables',
        fullName: 'Multi-Core Armoured PVC / XLPE Copper Control Cables',
        category: 'Wires & Cables',
        categoryId: 'cables',
        brand: 'Grandlay',
        availableBrands: ['Polycab', 'Grandlay', 'Paragon'],
        image: '/images/products/cables/industrial-armoured/armoured-control-cable.webp',
        badge: 'Numbered Cores',
        typicalApplication: 'Multi-core armoured control cables for reliable transmission of control, signalling and interlocking circuits in industrial plants, process automation, and machinery control panels.',
        description: 'Heavy-duty multi-core armoured control cables featuring high-purity annealed bare copper conductors, premium PVC or XLPE insulation, inner bedding, galvanized steel wire/strip armouring, and durable outer jacket. Cores are distinctly numbered (1 to 61) with clear contrasting markings for error-free wiring and termination in complex industrial switchboards.',
        applications: [
          'Electrical Switchgear & Relay Control Panels',
          'Factory Automation & CNC Machinery Wiring',
          'Thermal & Hydro Power Plant Control Loops',
          'Substation Control & Protective Relaying Circuits'
        ],
        specifications: [
          { label: 'Division Group', value: 'Industrial Armoured Cables' },
          { label: 'Voltage Grade', value: 'Up to 1100 Volts (1.1 kV)' },
          { label: 'Conductor', value: 'High Conductivity Annealed Bare Copper (Class 1 / 2)' },
          { label: 'Core Identification', value: 'White Cores with Black Arabic Numerals (1, 2, 3...)' },
          { label: 'Core Configuration', value: '2 Core to 61 Core (1.5 sq.mm and 2.5 sq.mm)' },
          { label: 'Armouring', value: 'Galvanized Round Steel Wire / Flat Steel Strip' },
          { label: 'Outer Sheath', value: 'Oil & Moisture Resistant PVC / FRLS' },
          { label: 'Standard', value: 'IS 1554 (Part 1) / IS 7098 (Part 1)' },
          { label: 'Verified Brands', value: 'Polycab / Grandlay / Paragon' }
        ]
      },
      {
        id: 'cables-industrial-armoured-instrumentation',
        divisionId: 'industrial-armoured',
        divisionName: 'Industrial Armoured Cables',
        name: 'Armoured Instrumentation Cables',
        fullName: 'Overall & Individual Shielded Armoured Instrumentation Cables',
        category: 'Wires & Cables',
        categoryId: 'cables',
        brand: 'Paragon',
        availableBrands: ['Polycab', 'Grandlay', 'Paragon'],
        image: '/images/products/cables/industrial-armoured/armoured-instrumentation-cable.webp',
        badge: 'Noise Shielded',
        typicalApplication: 'Shielded, armoured instrumentation cables for accurate and noise-resistant transmission of low-level signals in DCS, PLC, SCADA and process control applications across industrial environments.',
        description: 'Precision armoured instrumentation cables designed for transmitting ultra-low level analogue and digital signals in electrically noisy industrial environments. Constructed with paired or triad twisted conductors, individual and overall aluminum-mylar foil shields with tinned copper drain wire (100% electrostatic coverage), and galvanized steel armouring.',
        applications: [
          'Distributed Control Systems (DCS) & PLC Wiring',
          'SCADA Telemetry & Remote RTU Connections',
          'Oil Refineries & Petrochemical Signal Lines',
          'Pharmaceutical & Precision Process Automation'
        ],
        specifications: [
          { label: 'Division Group', value: 'Industrial Armoured Cables' },
          { label: 'Voltage Rating', value: '300V / 500V / 1100V' },
          { label: 'Conductor', value: 'Electrolytic Tinned / Bare Annealed Copper' },
          { label: 'Shielding', value: 'Aluminium-Mylar Foil Shield (100% coverage) + Tinned Drain Wire' },
          { label: 'Pairing', value: 'Color Coded Twisted Pairs / Triads with Low Capacitance' },
          { label: 'Armouring', value: 'Galvanized Round Steel Wire Armour' },
          { label: 'Flame Retardance', value: 'FRLS / Low Smoke Zero Halogen (LSZH) Jacketing' },
          { label: 'Standard', value: 'BS 5308 (Part 1 & 2) / EN 50288-7' },
          { label: 'Verified Brands', value: 'Polycab / Grandlay / Paragon' }
        ]
      },
      {
        id: 'cables-industrial-fr-frls-armoured',
        divisionId: 'industrial-armoured',
        divisionName: 'Industrial Armoured Cables',
        name: 'FR / FRLS Armoured Power Cables',
        fullName: 'Flame Retardant (FR) & Flame Retardant Low Smoke (FRLS) Armoured Cables',
        category: 'Wires & Cables',
        categoryId: 'cables',
        brand: 'Polycab',
        availableBrands: ['Polycab', 'Grandlay', 'Paragon'],
        image: '/images/products/cables/industrial-armoured/fr-frls-armoured-power-cable.webp',
        badge: 'Fire Safe FRLS',
        typicalApplication: 'Flame-retardant (FR) / flame-retardant low smoke (FRLS) armoured power cables for safe and reliable power distribution in industrial, commercial and infrastructure installations.',
        description: 'Specialized fire-safety armoured power cables formulated with fire-retardant low-smoke non-propagating compound. Emits minimal non-toxic, non-corrosive translucent smoke under extreme fire conditions, preventing loss of visibility and acidic corrosion to equipment in enclosed commercial or high-occupancy environments.',
        applications: [
          'Enclosed High-Rise Commercial Complexes & Malls',
          'Underground Metro Stations, Tunnels & Airports',
          'Hazardous Industrial Plants & Chemical Warehouses',
          'Hospitals, Convention Centers & Data Centers'
        ],
        specifications: [
          { label: 'Division Group', value: 'Industrial Armoured Cables' },
          { label: 'Fire Rating', value: 'FR / FRLS / Zero Halogen Flame Retardant' },
          { label: 'Oxygen Index', value: 'Minimum 29% (ASTM D 2863)' },
          { label: 'Temperature Index', value: 'Minimum 250°C (ASTM D 2863)' },
          { label: 'Smoke Density', value: 'Max Smoke Rating < 60% (ASTM D 2843)' },
          { label: 'Armouring', value: 'Galvanized Steel Wire / Strip Armoured' },
          { label: 'Conductor & Insulation', value: 'Annealed Copper / Aluminium with Heavy XLPE' },
          { label: 'Standard', value: 'IS 7098 (Part 1) / IEC 60332-1 / IEC 60754' },
          { label: 'Verified Brands', value: 'Polycab / Grandlay / Paragon' }
        ]
      }
    ]
  },
  {
    id: 'dg-sets',
    name: 'DG Sets',
    shortName: 'DG Sets',
    icon: 'IconDGSet',
    brands: ['Greaves Cotton'],
    description: 'Greaves Cotton soundproof diesel generator sets from 5 kVA to 2500 kVA for prime power and standby emergency backup.',
    featuredImage: '/images/products/dg-sets/commercial-industrial-dg-sets.webp',
    products: dgSetsCategories
  },
    {
  "id": "electrical-enclosures",
  "name": "Electrical Enclosures",
  "shortName": "Electrical Enclosures",
  "subtitle": "Sintex SMC Boxes",
  "icon": "IconEnclosures",
  "brands": [
    "Sintex"
  ],
  "description": "Rugged, moulded SMC insulating junction boxes, meter boxes and distribution enclosures for safe, weatherproof electrical connections.",
  "featuredImage": "/images/products/enclosures/smc-junction-box.webp",
  "products": [
    {
      "id": "enclosures-smc-junction-boxes",
      "name": "SMC Junction Boxes",
      "fullName": "Sintex Moulded SMC Insulating Junction Boxes",
      "category": "Electrical Enclosures",
      "categoryId": "electrical-enclosures",
      "brand": "Sintex",
      "availableBrands": [
        "Sintex"
      ],
      "image": "/images/products/enclosures/smc-junction-box.webp",
      "badge": "Weatherproof",
      "typicalApplication": "Rugged, moulded SMC insulating junction boxes for safe and durable electrical connections in industrial and outdoor applications.",
      "description": "Hot compression moulded Sheet Moulding Compound (SMC) electrical junction boxes offering zero corrosion, 100% rust-proof performance, high electrical insulation, and IP65/IP66 weatherproof outdoor sealing.",
      "applications": [
        "Street Lighting Power Distribution",
        "Outdoor Municipal & Highway Junctions",
        "Chemical & Saline Coastal Environments",
        "Industrial Plant Terminal Enclosures"
      ],
      "specifications": [
        {
          "label": "Category Group",
          "value": "SMC Enclosures"
        },
        {
          "label": "Verified Brand",
          "value": "Sintex"
        },
        {
          "label": "Material",
          "value": "Thermoset Sheet Moulding Compound (SMC)"
        },
        {
          "label": "Protection Rating",
          "value": "IP65 / IP66 Weatherproof & Dust-tight"
        },
        {
          "label": "Impact Strength",
          "value": "IK10 Mechanical Impact Resistant"
        },
        {
          "label": "Temperature Range",
          "value": "-40\u00b0C to +120\u00b0C"
        },
        {
          "label": "Dielectric Strength",
          "value": ">12 kV/mm Shock-Proof"
        }
      ]
    },
    {
      "id": "enclosures-smc-meter-boxes",
      "name": "SMC Meter Boxes",
      "fullName": "Sintex SMC Electric Energy Meter Enclosures",
      "category": "Electrical Enclosures",
      "categoryId": "electrical-enclosures",
      "brand": "Sintex",
      "availableBrands": [
        "Sintex"
      ],
      "image": "/images/products/enclosures/smc-meter-box.webp",
      "badge": "Tamper Evident",
      "typicalApplication": "Weather-resistant SMC meter enclosures with transparent viewing window for safe, long-lasting installation of electricity meters.",
      "description": "Utility-grade composite electric meter boxes designed for Single Phase and Three Phase energy meters. Features UV-stabilized transparent polycarbonate inspection viewports, tamper-evident sealing arrangements, and padlocking facility.",
      "applications": [
        "State Electricity Boards (DISCOMs)",
        "Residential Apartment Complexes",
        "Commercial Complexes & Tech Parks",
        "Industrial Energy Metering Pillars"
      ],
      "specifications": [
        {
          "label": "Category Group",
          "value": "Meter Enclosures"
        },
        {
          "label": "Verified Brand",
          "value": "Sintex"
        },
        {
          "label": "Material",
          "value": "Fire-Retardant SMC (UL94 V-0 Grade)"
        },
        {
          "label": "Viewport Window",
          "value": "Impact-Resistant Polycarbonate Window"
        },
        {
          "label": "Security",
          "value": "Tamper-Evident Sealing & Padlock Facility"
        },
        {
          "label": "Mounting",
          "value": "Wall / Pole Mounting Brackets"
        },
        {
          "label": "Compliance",
          "value": "IS 14772 / DISCOM Technical Specifications"
        }
      ]
    },
    {
      "id": "enclosures-smc-distribution-boxes",
      "name": "SMC Distribution Boxes",
      "fullName": "Sintex Heavy-Duty SMC Electrical Distribution Enclosures",
      "category": "Electrical Enclosures",
      "categoryId": "electrical-enclosures",
      "brand": "Sintex",
      "availableBrands": [
        "Sintex"
      ],
      "image": "/images/products/enclosures/smc-distribution-box.webp",
      "badge": "Heavy Duty",
      "typicalApplication": "Heavy-duty SMC distribution enclosures for housing MCBs, MCCBs and distribution equipment with high electrical insulation and corrosion resistance.",
      "description": "Modular pillar and wall-mounting electrical distribution boxes constructed from compression moulded thermoset composite. Complete with modular DIN-rails, busbars, and 3-point central latching lock for power sub-distribution.",
      "applications": [
        "Power Distribution Feeders",
        "Industrial Plant Sub-Mains Distribution",
        "Highway Lighting Distribution Pillars",
        "Solar PV Array Combiner & Distribution Enclosures"
      ],
      "specifications": [
        {
          "label": "Category Group",
          "value": "Distribution Enclosures"
        },
        {
          "label": "Verified Brand",
          "value": "Sintex"
        },
        {
          "label": "Internal Fitment",
          "value": "Modular DIN-Rail Provision for MCBs/MCCBs"
        },
        {
          "label": "Doors & Locking",
          "value": "Double/Single Door with 3-Point Latching Lock"
        },
        {
          "label": "Protection Rating",
          "value": "IP55 / IP65 Weatherproof Outdoor"
        },
        {
          "label": "Flame Retardancy",
          "value": "Self-Extinguishing Class V-0"
        },
        {
          "label": "Corrosion Rating",
          "value": "100% Rust-Proof & Chemical Resistant"
        }
      ]
    }
  ]
},
  {
  "id": "electrical-installation-support",
  "name": "Electrical Installation & Support",
  "shortName": "Installation & Support",
  "subtitle": "Sintex FRP Solutions",
  "icon": "IconInstallationSupport",
  "brands": [
    "Sintex"
  ],
  "description": "Non-corrosive, electrically insulating FRP cable trays, heavy-duty battery stands, and safety step ladders.",
  "featuredImage": "/images/products/installation-support/frp-cable-tray.webp",
  "products": [
    {
      "id": "installation-frp-cable-trays",
      "name": "FRP Cable Trays",
      "fullName": "Sintex Pultruded FRP Cable Trays & Support Systems",
      "category": "Electrical Installation & Support",
      "categoryId": "electrical-installation-support",
      "brand": "Sintex",
      "availableBrands": [
        "Sintex"
      ],
      "image": "/images/products/installation-support/frp-cable-tray.webp",
      "badge": "Non-Corrosive",
      "typicalApplication": "Non-corrosive, electrically insulating FRP cable trays for safe and durable cable routing in industrial installations.",
      "description": "Continuous pultruded glass fiber reinforced polymer (FRP) cable management trays engineered for corrosive chemical environments, coastal marine zones, and high-voltage substations. Immune to rust, acids, and electrolytic corrosion.",
      "applications": [
        "Chemical & Petrochemical Processing Refineries",
        "Offshore Platforms & Marine Ports",
        "Power Generation Plants & Substations",
        "Water & Wastewater Treatment Facilities"
      ],
      "specifications": [
        {
          "label": "Category Group",
          "value": "Cable Routing & Support"
        },
        {
          "label": "Verified Brand",
          "value": "Sintex"
        },
        {
          "label": "Construction",
          "value": "Pultruded Glass Fiber Reinforced Polymer (FRP)"
        },
        {
          "label": "Configurations",
          "value": "Ladder Type, Perforated & Solid Bottom"
        },
        {
          "label": "Electrical Safety",
          "value": "Non-Conductive (Zero Earthing Required)"
        },
        {
          "label": "Standards",
          "value": "NEMA FG-1 / BS EN 61537 Compliant"
        },
        {
          "label": "Resin Type",
          "value": "UV-Stabilized Fire-Retardant Polyester / Vinyl Ester"
        }
      ]
    },
    {
      "id": "installation-frp-battery-stands",
      "name": "FRP Battery Stands",
      "fullName": "Sintex Acid-Resistant Modular FRP Battery Stands",
      "category": "Electrical Installation & Support",
      "categoryId": "electrical-installation-support",
      "brand": "Sintex",
      "availableBrands": [
        "Sintex"
      ],
      "image": "/images/products/installation-support/frp-battery-stand.webp",
      "badge": "Acid Resistant",
      "typicalApplication": "Robust, corrosion-resistant FRP battery stands designed for safe and stable support of industrial battery banks.",
      "description": "Heavy-duty structural FRP battery rack stands built from pultruded composite sections. Delivers 100% resistance to sulfuric acid and alkali electrolyte spills, ensuring electrical isolation and eliminating short-circuit dangers.",
      "applications": [
        "Substation DC Battery Rooms",
        "Telecom Tower Power Banks",
        "UPS & Inverter Rooms in Tech Parks",
        "Solar Energy Storage Battery Racks"
      ],
      "specifications": [
        {
          "label": "Category Group",
          "value": "Battery Racks & Framework"
        },
        {
          "label": "Verified Brand",
          "value": "Sintex"
        },
        {
          "label": "Material",
          "value": "Acid-Proof Pultruded Structural FRP"
        },
        {
          "label": "Tiers",
          "value": "1-Tier, 2-Tier, and 3-Tier Modular Layouts"
        },
        {
          "label": "Electrical Isolation",
          "value": "100% Non-Conductive Framework"
        },
        {
          "label": "Base Support",
          "value": "Acid-Resistant Leveling Feet Pads"
        },
        {
          "label": "Load Rating",
          "value": "Engineered for Heavy VRLA & Tubular Lead-Acid Cells"
        }
      ]
    },
    {
      "id": "installation-frp-ladders",
      "name": "FRP Ladders",
      "fullName": "Sintex Non-Conductive FRP Industrial Safety Ladders",
      "category": "Electrical Installation & Support",
      "categoryId": "electrical-installation-support",
      "brand": "Sintex",
      "availableBrands": [
        "Sintex"
      ],
      "image": "/images/products/installation-support/frp-ladder.webp",
      "badge": "Non-Conductive",
      "typicalApplication": "Electrically insulated, non-conductive FRP ladders for safe access in electrical and industrial environments.",
      "description": "High-strength non-conductive fiber-reinforced polymer safety ladders built for electricians and industrial maintenance personnel. High dielectric strength protects workers from electrical shock when working near live lines.",
      "applications": [
        "Electrical Substation Maintenance",
        "Overhead Line Inspection & Repair",
        "Industrial Plant Maintenance & Painting",
        "Telecom Pole Erection & Cabling"
      ],
      "specifications": [
        {
          "label": "Category Group",
          "value": "Safety Access Equipment"
        },
        {
          "label": "Verified Brand",
          "value": "Sintex"
        },
        {
          "label": "Electrical Rating",
          "value": "Tested up to 35 kV Dielectric Breakdown"
        },
        {
          "label": "Ladders Available",
          "value": "Self-Supporting Step Ladders & Extension Ladders"
        },
        {
          "label": "Rung Construction",
          "value": "Serrated Anti-Skid Ribbed FRP Steps"
        },
        {
          "label": "Safety Feet",
          "value": "Heavy-Duty Slip-Resistant Rubber Swivel Shoes"
        },
        {
          "label": "Duty Rating",
          "value": "Heavy Duty 150 kg (ANSI A14.5 Compliant)"
        }
      ]
    }
  ]
},
  {
  "id": "industrial-frp-smc",
  "name": "Industrial FRP & SMC Products",
  "shortName": "Industrial FRP & SMC",
  "subtitle": "Sintex Industrial Composite Solutions",
  "icon": "IconIndustrialComposite",
  "brands": [
    "Sintex"
  ],
  "description": "High-strength SMC sheets, FRP structural pultruded sections, anti-slip chequered plates, substation fencing, and walkway gratings.",
  "featuredImage": "/images/products/industrial-frp-smc/smc-sheet.webp",
  "products": [
    {
      "id": "industrial-smc-sheets",
      "name": "SMC Sheets",
      "fullName": "Sintex High-Strength Electrical Grade SMC Sheets",
      "category": "Industrial FRP & SMC Products",
      "categoryId": "industrial-frp-smc",
      "brand": "Sintex",
      "availableBrands": [
        "Sintex"
      ],
      "image": "/images/products/industrial-frp-smc/smc-sheet.webp",
      "badge": "High Strength",
      "typicalApplication": "High-strength, dimensionally stable SMC sheets for industrial and electrical applications.",
      "description": "Compression moulded Sheet Moulding Compound (SMC) flat composite sheets delivering high mechanical strength, zero warpage, exceptional arc resistance, and high comparative tracking index (CTI >600V).",
      "applications": [
        "Electrical Switchboard Phase Barriers",
        "Busbar Supports & Terminal Boards",
        "Transformer & Switchgear Partitions",
        "Corrosion-Resistant Industrial Liners"
      ],
      "specifications": [
        {
          "label": "Category Group",
          "value": "Composite Sheets & Panels"
        },
        {
          "label": "Verified Brand",
          "value": "Sintex"
        },
        {
          "label": "Standard Thickness",
          "value": "2mm to 12mm Standard Options"
        },
        {
          "label": "Arc Resistance",
          "value": ">180 Seconds (ASTM D495)"
        },
        {
          "label": "Tracking Index",
          "value": "CTI >600V (Class 1 Insulating Rating)"
        },
        {
          "label": "Thermal Stability",
          "value": "Class F Insulation Rating (up to 155\u00b0C)"
        },
        {
          "label": "Water Absorption",
          "value": "<0.2% by Weight"
        }
      ]
    },
    {
      "id": "industrial-frp-pultruded-sections",
      "name": "FRP Pultruded Sections",
      "fullName": "Sintex Pultruded FRP Structural Profiles & Sections",
      "category": "Industrial FRP & SMC Products",
      "categoryId": "industrial-frp-smc",
      "brand": "Sintex",
      "availableBrands": [
        "Sintex"
      ],
      "image": "/images/products/industrial-frp-smc/frp-pultruded-sections.webp",
      "badge": "Structural Profiles",
      "typicalApplication": "High-strength, corrosion-resistant FRP structural profiles such as U, I, angle and tubular sections.",
      "description": "Structural pultruded FRP profiles including equal angles, C-channels, I-beams, box tubes, and solid bars. Combining the strength of structural steel with composite corrosion resistance at approximately 30% of the weight.",
      "applications": [
        "Substation Structural Frameworks",
        "Cooling Tower Structural Members",
        "Chemical Plant Pipe Supports & Bridges",
        "Marine Walkways & Platform Handrails"
      ],
      "specifications": [
        {
          "label": "Category Group",
          "value": "Structural Profiles"
        },
        {
          "label": "Verified Brand",
          "value": "Sintex"
        },
        {
          "label": "Available Profiles",
          "value": "Angles, Channels, I-Beams, Tubes & Flats"
        },
        {
          "label": "Reinforcement",
          "value": "Continuous E-Glass Roving, Mat & Surface Veil"
        },
        {
          "label": "Weight Comparison",
          "value": "~70% Lighter than Structural Mild Steel"
        },
        {
          "label": "Corrosion Resistance",
          "value": "100% Rust-Proof (No Galvanizing Required)"
        },
        {
          "label": "Fire Retardance",
          "value": "Class 1 Flame Spread (ASTM E84)"
        }
      ]
    },
    {
      "id": "industrial-smc-chequered-plates",
      "name": "SMC Chequered Plates",
      "fullName": "Sintex Non-Slip SMC Chequered Floor Plates",
      "category": "Industrial FRP & SMC Products",
      "categoryId": "industrial-frp-smc",
      "brand": "Sintex",
      "availableBrands": [
        "Sintex"
      ],
      "image": "/images/products/industrial-frp-smc/smc-chequered-plate.webp",
      "badge": "Anti-Slip",
      "typicalApplication": "Durable, non-slip SMC chequered plates for safe industrial flooring and walkways.",
      "description": "Hot compression moulded raised diamond-tread chequered plates. Engineered for safe, slip-resistant flooring in cable trenches, electrical battery rooms, chemical processing plants, and marine environments.",
      "applications": [
        "Electrical Substation Trench Covers",
        "Battery Room Floor Decking",
        "Factory Mezzanine Walkways",
        "Effluent Treatment Plant Platforms"
      ],
      "specifications": [
        {
          "label": "Category Group",
          "value": "Flooring & Trench Covers"
        },
        {
          "label": "Verified Brand",
          "value": "Sintex"
        },
        {
          "label": "Pattern",
          "value": "Raised Diamond / 5-Bar Non-Slip Pattern"
        },
        {
          "label": "Standard Dimensions",
          "value": "1000mm x 1000mm / 1200mm x 1000mm"
        },
        {
          "label": "Thickness Range",
          "value": "4mm, 6mm, 8mm, 10mm, 12mm"
        },
        {
          "label": "Dielectric Rating",
          "value": "High Electrical Isolation Shock-Proof"
        },
        {
          "label": "Load Capacity",
          "value": "Heavy Pedestrian & Equipment Rolling Loads"
        }
      ]
    },
    {
      "id": "industrial-frp-fencing",
      "name": "FRP Fencing",
      "fullName": "Sintex Non-Conductive FRP Substation Safety Fencing",
      "category": "Industrial FRP & SMC Products",
      "categoryId": "industrial-frp-smc",
      "brand": "Sintex",
      "availableBrands": [
        "Sintex"
      ],
      "image": "/images/products/industrial-frp-smc/frp-fencing.webp",
      "badge": "Safety Barrier",
      "typicalApplication": "Lightweight, non-corrosive FRP fencing for safe and long-lasting industrial enclosures.",
      "description": "Modular non-conductive FRP security fencing system for transformer bays, outdoor switchyards, and solar power plants. Eliminates induced voltage and step-potential hazards inherent with traditional metallic wire mesh.",
      "applications": [
        "Transformer Yard Safety Boundaries",
        "High-Voltage Electrical Switchyards",
        "Solar Park Inverter Enclosures",
        "Chemical Plant Hazard Containment"
      ],
      "specifications": [
        {
          "label": "Category Group",
          "value": "Safety Fencing & Enclosures"
        },
        {
          "label": "Verified Brand",
          "value": "Sintex"
        },
        {
          "label": "Electrical Safety",
          "value": "Zero Induced Voltage & Step-Potential Risks"
        },
        {
          "label": "Color",
          "value": "High-Visibility Safety Yellow (Pigmented Throughout)"
        },
        {
          "label": "Mesh Aperture",
          "value": "50mm x 50mm Heavy-Duty Molded Mesh"
        },
        {
          "label": "Fasteners",
          "value": "Corrosion-Resistant SS316 / FRP Hardware"
        },
        {
          "label": "Maintenance",
          "value": "Zero Painting, Rust-Proof & Weatherproof"
        }
      ]
    },
    {
      "id": "industrial-frp-gratings",
      "name": "FRP Gratings",
      "fullName": "Sintex High-Load Anti-Corrosive FRP Walkway Gratings",
      "category": "Industrial FRP & SMC Products",
      "categoryId": "industrial-frp-smc",
      "brand": "Sintex",
      "availableBrands": [
        "Sintex"
      ],
      "image": "/images/products/industrial-frp-smc/frp-gratings.webp",
      "badge": "High Load",
      "typicalApplication": "High-strength, anti-corrosive FRP gratings for platforms, walkways and industrial flooring.",
      "description": "Moulded and pultruded open-mesh fiber-reinforced polymer walkway gratings with anti-slip silica grit surfaces. Provides superior bidirectional strength, zero corrosion, and long service life in severely aggressive industrial sites.",
      "applications": [
        "Industrial Walkway & Platform Decking",
        "Drainage Trench & Sump Covers",
        "Offshore Marine Rig Platforms",
        "Chemical & Acid Plant Flooring"
      ],
      "specifications": [
        {
          "label": "Category Group",
          "value": "Walkway Decking & Gratings"
        },
        {
          "label": "Verified Brand",
          "value": "Sintex"
        },
        {
          "label": "Mesh Grid",
          "value": "38mm x 38mm Square Mesh"
        },
        {
          "label": "Standard Depth",
          "value": "25mm / 30mm / 38mm / 50mm"
        },
        {
          "label": "Surface Top",
          "value": "Concave Anti-Slip Meniscus / Embedded Silica Grit"
        },
        {
          "label": "Fire Rating",
          "value": "Class 1 Flame Spread (ASTM E84)"
        },
        {
          "label": "Load Capability",
          "value": "Heavy Pedestrian & Forklift Wheel Loads"
        }
      ]
    }
  ]
},
  {
    id: 'accessories',
    name: 'Electrical Accessories',
    shortName: 'Electrical Accessories',
    icon: 'IconAccessories',
    brands: ['ADR Verified Supply'],
    description: 'Industrial sockets, interlocked plugs, brass cable glands, copper lugs and conduit fittings.',
    featuredImage: '/images/products/accessories/industrial-plug-socket.jpg',
    products: [
      {
        id: 'accessories-industrial-sockets-plugs',
        name: 'Industrial Sockets & Plugs',
        fullName: 'Heavy-Duty Industrial Interlocked Plugs & Sockets',
        category: 'Electrical Accessories',
        categoryId: 'accessories',
        brand: 'ADR Verified Supply',
        availableBrands: ['ADR Verified Supply'],
        image: '/images/products/accessories/industrial-plug-socket.jpg',
        badge: 'Industrial Grade',
        description: 'Pin-and-sleeve industrial plugs and mechanically interlocked switched socket outlets (16A, 32A, 63A, 125A) built for heavy machinery, workshops, temporary jobsite power and factories.',
        applications: ['Factory Machinery Hookups', 'Temporary Site Distribution Boards', 'Industrial Maintenance Sockets'],
        specifications: [
          { label: 'Category Group', value: 'Plugs & Sockets' },
          { label: 'Standards', value: 'IEC 60309-1 / IEC 60309-2' },
          { label: 'Current Ratings', value: '16A, 32A, 63A, 125A' },
          { label: 'Pole Configurations', value: '2P+E, 3P+E, 3P+N+E' },
          { label: 'Protection', value: 'IP44 Splashproof / IP67 Watertight' }
        ]
      },
      {
        id: 'accessories-cable-glands-lugs',
        name: 'Cable Glands & Copper Lugs',
        fullName: 'Brass Cable Glands & Tinned Copper Crimping Lugs',
        category: 'Electrical Accessories',
        categoryId: 'accessories',
        brand: 'ADR Verified Supply',
        availableBrands: ['ADR Verified Supply'],
        image: '/images/products/accessories/cable-glands-lugs.jpg',
        badge: 'Precision Hardware',
        description: 'Machined nickel-plated brass double compression weatherproof cable glands and high-conductivity tinned electrolytic copper terminal crimping lugs for secure cable termination.',
        applications: ['Electrical Panel Board Gland Plates', 'Motor Terminal Boxes', 'Substation Transformer Bushing Connections'],
        specifications: [
          { label: 'Category Group', value: 'Termination Hardware' },
          { label: 'Gland Material', value: 'Nickel-Plated Machined Brass' },
          { label: 'Lug Material', value: '100% Electrolytic Tinned Copper' },
          { label: 'Type', value: 'Double Compression Weatherproof (Weather-tight)' },
          { label: 'Application', value: 'Armoured & Unarmoured Cable Sealing' }
        ]
      }
    ]
  },
  {
    id: 'poles',
    name: 'Poles',
    shortName: 'Poles',
    icon: 'IconPoles',
    brands: ['Subham Poles'],
    description: 'Octagonal poles, GI swaged tubular poles and high mast lighting towers with base plates.',
    featuredImage: '/images/products/poles/octagonal-pole.jpg',
    products: [
      {
        id: 'poles-octagonal-lighting',
        name: 'Octagonal Lighting Poles',
        fullName: 'Galvanized Steel Octagonal Street Lighting Poles',
        category: 'Poles',
        categoryId: 'poles',
        brand: 'Subham Poles',
        availableBrands: ['Subham Poles'],
        image: '/images/products/poles/octagonal-pole.jpg',
        badge: 'High Strength',
        description: 'Continuously tapered octagonal hot-dip galvanized steel street lighting poles (3m to 12m height) with integral door junction openings, luminaire brackets, and precision anchor base plates.',
        applications: ['National & State Highway Lighting', 'Smart City Municipal Roadways', 'Industrial IT Campuses & Commercial Parks'],
        specifications: [
          { label: 'Category Group', value: 'Octagonal Poles' },
          { label: 'Verified Brand', value: 'Subham Poles' },
          { label: 'Height Range', value: '3 Meters to 12 Meters' },
          { label: 'Galvanizing', value: 'Hot-Dip Galvanized to BS EN ISO 1461' },
          { label: 'Base Construction', value: 'CNC Precision Flange Plate with J-Bolts' },
          { label: 'Bracket Options', value: 'Single Arm, Double Arm, Custom Decorative' }
        ]
      },
      {
        id: 'poles-gi-tubular-poles',
        name: 'GI Tubular Poles',
        fullName: 'Swaged GI Tubular Steel Poles',
        category: 'Poles',
        categoryId: 'poles',
        brand: 'Subham Poles',
        availableBrands: ['Subham Poles'],
        image: '/images/products/poles/gi-tubular-pole.jpg',
        badge: 'Utility Standard',
        description: 'Swaged tubular steel poles manufactured in stepped sections conforming to IS 2713 specifications, ideal for overhead LT/HT electrical distribution, rural electrification, and street lighting.',
        applications: ['Overhead Power Line Distribution', 'Rural & Urban Electrification Projects', 'Industrial Perimeter Boundary Lighting'],
        specifications: [
          { label: 'Category Group', value: 'GI Tubular Poles' },
          { label: 'Verified Brand', value: 'Subham Poles' },
          { label: 'Standard', value: 'IS 2713 (Part I to III)' },
          { label: 'Construction', value: 'Swaged Multi-Section Welded Tubular Steel' },
          { label: 'Corrosion Protection', value: 'Hot-Dip Galvanized / Red Oxide Primer' }
        ]
      },
      {
        id: 'poles-high-mast-towers',
        name: 'High Mast Lighting Towers',
        fullName: 'Continuously Tapered Polygonal High Mast Towers',
        category: 'Poles',
        categoryId: 'poles',
        brand: 'Subham Poles',
        availableBrands: ['Subham Poles'],
        image: '/images/products/poles/high-mast-tower.jpg',
        badge: 'High Mast',
        description: 'Custom-engineered 15m to 30m high-mast lighting towers complete with double-drum motorized winch lowering system, symmetric luminaire headframe, and aviation obstruction light.',
        applications: ['Highway Toll Plazas & Multi-Level Flyovers', 'Railway Yards & Freight Logistics Terminals', 'Sports Stadiums & Open Storage Yards'],
        specifications: [
          { label: 'Category Group', value: 'High Mast Lighting' },
          { label: 'Verified Brand', value: 'Subham Poles' },
          { label: 'Height Range', value: '15m, 20m, 25m, 30m' },
          { label: 'Mechanism', value: 'Motorized Winch Lowering & Raising System' },
          { label: 'Headframe', value: 'Symmetric Multi-Luminaire Ring with Pulleys' },
          { label: 'Application', value: 'Wide-Area Infrastructure Illumination' }
        ]
      }
    ]
  },
  {
    id: 'switchgear',
    name: 'Switchgear',
    shortName: 'Switchgear',
    icon: 'IconSwitchgear',
    brands: ['IndoAsian', 'C&S', 'L&T'],
    description: 'Air circuit breakers (ACB), vacuum circuit breakers (VCB), MCCBs and protection gear.',
    featuredImage: '/images/products/switchgear/circuit-breaker-acb.jpg',
    products: [
      {
        id: 'switchgear-air-circuit-breakers',
        name: 'Air Circuit Breakers (ACB)',
        fullName: 'Low Voltage Air Circuit Breakers (ACB & VCB)',
        category: 'Switchgear',
        categoryId: 'switchgear',
        brand: 'IndoAsian / C&S / L&T',
        availableBrands: ['IndoAsian', 'C&S', 'L&T'],
        image: '/images/products/switchgear/circuit-breaker-acb.jpg',
        badge: 'Main Incomer',
        description: 'Draw-out and fixed 3-pole / 4-pole Air Circuit Breakers (630A to 6300A) equipped with microprocessor trip releases for incoming mains protection, short-circuit interruption, and earth fault safety.',
        applications: ['Main Substation Power Rooms', 'Industrial Plant Switchboards', 'Commercial Facility Incomer Feeders'],
        specifications: [
          { label: 'Category Group', value: 'Air Circuit Breakers' },
          { label: 'Standards', value: 'IEC 60947-2 / IS 13947-2' },
          { label: 'Current Range', value: '630A to 6300A' },
          { label: 'Trip Unit', value: 'Microprocessor-Based LSIG Protection' },
          { label: 'Mounting', value: 'Draw-Out / Fixed Modular Type' }
        ]
      },
      {
        id: 'switchgear-mccb-breakers',
        name: 'MCCBs & Protection Devices',
        fullName: 'Molded Case Circuit Breakers & Industrial Relays',
        category: 'Switchgear',
        categoryId: 'switchgear',
        brand: 'IndoAsian / C&S / L&T',
        availableBrands: ['IndoAsian', 'C&S', 'L&T'],
        image: '/images/products/switchgear/mccb-breaker.jpg',
        badge: 'Circuit Protection',
        description: 'Compact Molded Case Circuit Breakers (16A to 1250A) with adjustable thermal-magnetic releases, contactors, and motor protection circuit breakers for reliable feeder protection.',
        applications: ['Motor Feeder Circuits', 'Sub-Distribution Panels', 'HVAC & Machine Distribution Boards'],
        specifications: [
          { label: 'Category Group', value: 'Molded Case Circuit Breakers' },
          { label: 'Standards', value: 'IS/IEC 60947-2' },
          { label: 'Breaking Capacity', value: 'Up to 50kA / 70kA Short-Circuit Rating' },
          { label: 'Release Type', value: 'Thermal-Magnetic / Electronic Trip' },
          { label: 'Application', value: 'Feeder & Branch Circuit Protection' }
        ]
      }
    ]
  },
  {
    id: 'panels',
    name: 'Electrical Panels',
    shortName: 'Electrical Panels',
    icon: 'IconElectricalPanels',
    brands: ['ADR Verified Supply'],
    description: 'HT & LT power distribution panels, motor control centers (MCC) and APFC capacitor panels.',
    featuredImage: '/images/products/panels/ht-lt-panel.jpg',
    products: [
      {
        id: 'panels-pcc-distribution',
        name: 'PCC Distribution Panels',
        fullName: 'Power Control Center (PCC) Switchboard Panels',
        category: 'Electrical Panels',
        categoryId: 'panels',
        brand: 'ADR Verified Supply',
        availableBrands: ['ADR Verified Supply'],
        image: '/images/products/panels/ht-lt-panel.jpg',
        badge: 'Main Distribution',
        description: 'Floor-mounted, modular compartmentalized Power Control Center (PCC) panels built with high short-circuit busbars, digital power quality analyzers, and incoming/outgoing feeder compartments.',
        applications: ['Industrial Plant Substations', 'Heavy Manufacturing Power Centers', 'Commercial Real Estate Main Electrical Rooms'],
        specifications: [
          { label: 'Category Group', value: 'Power Control Center (PCC)' },
          { label: 'Assembly Standard', value: 'IEC 61439-1 & 2 Type-Tested Assembly' },
          { label: 'Busbar System', value: 'Electrolytic Grade Aluminum / Copper' },
          { label: 'Enclosure Rating', value: 'IP54 / IP55 Compartmentalized Form 4' },
          { label: 'Metering', value: 'Multifunction Digital Energy Meters & Indicators' }
        ]
      },
      {
        id: 'panels-mcc-apfc',
        name: 'MCC & APFC Panels',
        fullName: 'Motor Control Centers & APFC Capacitor Panels',
        category: 'Electrical Panels',
        categoryId: 'panels',
        brand: 'ADR Verified Supply',
        availableBrands: ['ADR Verified Supply'],
        image: '/images/products/panels/mcc-apfc-panel.jpg',
        badge: 'Automation & Power Factor',
        description: 'Fully compartmentalized Motor Control Center (MCC) panels with DOL, Star-Delta, Soft-Starter, and VFD feeders, paired with Automatic Power Factor Correction (APFC) panels for power factor optimization.',
        applications: ['Industrial Pumping Stations', 'Continuous Manufacturing Lines', 'Substation Power Factor Correction'],
        specifications: [
          { label: 'Category Group', value: 'MCC & APFC Control Panels' },
          { label: 'Starters', value: 'DOL, Star-Delta, Soft Starter, Variable Frequency Drive (VFD)' },
          { label: 'Capacitor Banks', value: 'Heavy Duty MPP Capacitors with Detuned Harmonic Reactors' },
          { label: 'Controller', value: 'Microprocessor Intelligent Power Factor Controller' },
          { label: 'Safety', value: 'Door Interlocking & Padlocking Isolators' }
        ]
      }
    ]
  }
]
