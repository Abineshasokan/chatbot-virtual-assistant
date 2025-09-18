
// This file contains mock data to simulate a dynamic backend for the dashboard.
// Data is structured by state to allow for interactive filtering.

export const kpiDataByState: { [key: string]: any } = {
    Default: { 
        recharge: { value: '449 BCM', trend: 2.5 }, 
        extraction: { value: '241 BCM', trend: 1.8 }, 
        stageOfDevelopment: { value: '60.1%', trend: -1.2 } 
    },
    Goa: { 
        recharge: { value: '0.2 BCM', trend: 8 }, 
        extraction: { value: '0.1 BCM', trend: 3 }, 
        stageOfDevelopment: { value: '45%', trend: -1 } 
    },
    Maharashtra: { 
        recharge: { value: '35 BCM', trend: 15 }, 
        extraction: { value: '19.2 BCM', trend: -2 }, 
        stageOfDevelopment: { value: '55%', trend: 4 } 
    },
    Delhi: { 
        recharge: { value: '0.3 BCM', trend: -10 }, 
        extraction: { value: '0.33 BCM', trend: -8 }, 
        stageOfDevelopment: { value: '110%', trend: 5 } 
    },
    Rajasthan: { 
        recharge: { value: '12.1 BCM', trend: -5 }, 
        extraction: { value: '18.1 BCM', trend: 3 }, 
        stageOfDevelopment: { value: '150%', trend: 2 } 
    },
    Punjab: {
        recharge: { value: '19.5 BCM', trend: -8 },
        extraction: { value: '30.6 BCM', trend: 4 },
        stageOfDevelopment: { value: '157%', trend: 3 }
    },
    Haryana: {
        recharge: { value: '9.8 BCM', trend: -6 },
        extraction: { value: '13.3 BCM', trend: 2 },
        stageOfDevelopment: { value: '136%', trend: 1.5 }
    },
    "Tamil Nadu": {
        recharge: { value: '18.2 BCM', trend: 5 },
        extraction: { value: '15.5 BCM', trend: -1 },
        stageOfDevelopment: { value: '85%', trend: -2 }
    },
    Karnataka: {
        recharge: { value: '15.1 BCM', trend: 3 },
        extraction: { value: '10.9 BCM', trend: 1 },
        stageOfDevelopment: { value: '72%', trend: -0.5 }
    },
    "Uttar Pradesh": {
        recharge: { value: '72.5 BCM', trend: 7 },
        extraction: { value: '50.0 BCM', trend: -3 },
        stageOfDevelopment: { value: '69%', trend: -1.5 }
    },
    "West Bengal": {
        recharge: { value: '29.0 BCM', trend: 11 },
        extraction: { value: '13.1 BCM', trend: 2 },
        stageOfDevelopment: { value: '45%', trend: 0.5 }
    }
};

export const categoryDataByState: { [key: string]: any[] } = {
    Default: [
        { name: 'Safe', value: 72, color: '#34d399' },
        { name: 'Semi-Critical', value: 10, color: '#facc15' },
        { name: 'Critical', value: 4, color: '#f97316' },
        { name: 'Over-Exploited', value: 12, color: '#ef4444' },
    ],
    Goa: [
        { name: 'Safe', value: 85, color: '#34d399' },
        { name: 'Semi-Critical', value: 10, color: '#facc15' },
        { name: 'Critical', value: 5, color: '#f97316' },
        { name: 'Over-Exploited', value: 0, color: '#ef4444' },
    ],
    Maharashtra: [
        { name: 'Safe', value: 70, color: '#34d399' },
        { name: 'Semi-Critical', value: 22, color: '#facc15' },
        { name: 'Critical', value: 6, color: '#f97316' },
        { name: 'Over-Exploited', value: 2, color: '#ef4444' },
    ],
    Delhi: [
        { name: 'Safe', value: 5, color: '#34d399' },
        { name: 'Semi-Critical', value: 15, color: '#facc15' },
        { name: 'Critical', value: 30, color: '#f97316' },
        { name: 'Over-Exploited', value: 50, color: '#ef4444' },
    ],
    Rajasthan: [
        { name: 'Safe', value: 10, color: '#34d399' },
        { name: 'Semi-Critical', value: 20, color: '#facc15' },
        { name: 'Critical', value: 25, color: '#f97316' },
        { name: 'Over-Exploited', value: 45, color: '#ef4444' },
    ],
    Punjab: [
        { name: 'Safe', value: 2, color: '#34d399' },
        { name: 'Semi-Critical', value: 5, color: '#facc15' },
        { name: 'Critical', value: 18, color: '#f97316' },
        { name: 'Over-Exploited', value: 75, color: '#ef4444' },
    ],
    Haryana: [
        { name: 'Safe', value: 10, color: '#34d399' },
        { name: 'Semi-Critical', value: 15, color: '#facc15' },
        { name: 'Critical', value: 25, color: '#f97316' },
        { name: 'Over-Exploited', value: 50, color: '#ef4444' },
    ],
    "Tamil Nadu": [
        { name: 'Safe', value: 30, color: '#34d399' },
        { name: 'Semi-Critical', value: 45, color: '#facc15' },
        { name: 'Critical', value: 15, color: '#f97316' },
        { name: 'Over-Exploited', value: 10, color: '#ef4444' },
    ],
    Karnataka: [
        { name: 'Safe', value: 40, color: '#34d399' },
        { name: 'Semi-Critical', value: 35, color: '#facc15' },
        { name: 'Critical', value: 18, color: '#f97316' },
        { name: 'Over-Exploited', value: 7, color: '#ef4444' },
    ],
    "Uttar Pradesh": [
        { name: 'Safe', value: 65, color: '#34d399' },
        { name: 'Semi-Critical', value: 25, color: '#facc15' },
        { name: 'Critical', value: 8, color: '#f97316' },
        { name: 'Over-Exploited', value: 2, color: '#ef4444' },
    ],
    "West Bengal": [
        { name: 'Safe', value: 80, color: '#34d399' },
        { name: 'Semi-Critical', value: 15, color: '#facc15' },
        { name: 'Critical', value: 5, color: '#f97316' },
        { name: 'Over-Exploited', value: 0, color: '#ef4444' },
    ]
};

export const districtSamplingDataByState: { [key: string]: any[] } = {
    Default: [
        { name: 'Mumbai', samples: 510 },
        { name: 'Delhi', samples: 480 },
        { name: 'Bangalore', samples: 450 },
        { name: 'Kolkata', samples: 390 },
        { name: 'Chennai', samples: 350 },
    ],
    Goa: [
        { name: 'North Goa', samples: 450 },
        { name: 'South Goa', samples: 320 },
    ],
    Maharashtra: [
        { name: 'Pune', samples: 620 },
        { name: 'Mumbai', samples: 580 },
        { name: 'Nagpur', samples: 450 },
        { name: 'Nashik', samples: 410 },
        { name: 'Thane', samples: 380 },
    ],
    Delhi: [
        { name: 'South Delhi', samples: 350 },
        { name: 'North Delhi', samples: 280 },
        { name: 'West Delhi', samples: 250 },
        { name: 'East Delhi', samples: 210 },
    ],
    Rajasthan: [
        { name: 'Jaipur', samples: 550 },
        { name: 'Jodhpur', samples: 480 },
        { name: 'Udaipur', samples: 420 },
        { name: 'Kota', samples: 380 },
        { name: 'Bikaner', samples: 310 },
    ],
    Punjab: [
        { name: 'Ludhiana', samples: 720 },
        { name: 'Amritsar', samples: 680 },
        { name: 'Jalandhar', samples: 650 },
        { name: 'Patiala', samples: 610 },
    ],
    Haryana: [
        { name: 'Gurugram', samples: 680 },
        { name: 'Faridabad', samples: 650 },
        { name: 'Panipat', samples: 590 },
        { name: 'Karnal', samples: 550 },
    ],
    "Tamil Nadu": [
        { name: 'Chennai', samples: 690 },
        { name: 'Coimbatore', samples: 650 },
        { name: 'Madurai', samples: 620 },
        { name: 'Salem', samples: 580 },
    ],
    Karnataka: [
        { name: 'Bengaluru', samples: 710 },
        { name: 'Mysuru', samples: 660 },
        { name: 'Mangaluru', samples: 610 },
        { name: 'Hubli', samples: 570 },
    ],
    "Uttar Pradesh": [
        { name: 'Lucknow', samples: 820 },
        { name: 'Kanpur', samples: 780 },
        { name: 'Ghaziabad', samples: 750 },
        { name: 'Varanasi', samples: 720 },
    ],
    "West Bengal": [
        { name: 'Kolkata', samples: 650 },
        { name: 'Howrah', samples: 610 },
        { name: 'Asansol', samples: 580 },
        { name: 'Siliguri', samples: 540 },
    ]
};

export const stateContributionDataByState: { [key: string]: any[] } = {
    Default: [
        { state: 'Goa', value: 85 },
        { state: 'Maharashtra', value: 70 },
        { state: 'Karnataka', value: 60 },
        { state: 'Kerala', value: 75 },
        { state: 'Tamil Nadu', value: 50 },
        { state: 'Andhra Pradesh', value: 65 },
    ],
    Goa: [
        { state: 'WRD', value: 90 },
        { state: 'Agri Dept', value: 75 },
        { state: 'Forest Dept', value: 60 },
        { state: 'Tourism', value: 80 },
        { state: 'Industries', value: 65 },
        { state: 'Local Bodies', value: 70 },
    ],
    Maharashtra: [
        { state: 'GSDA', value: 88 },
        { state: 'Agri Dept', value: 80 },
        { state: 'MIDC', value: 70 },
        { state: 'MJP', value: 75 },
        { state: 'Forests', value: 65 },
    ],
    "Uttar Pradesh": [
        { state: 'Groundwater Dept', value: 92 },
        { state: 'Irrigation', value: 85 },
        { state: 'Agriculture', value: 78 },
        { state: 'Urban Dev', value: 70 },
        { state: 'Industries', value: 68 },
    ],
};

export const districtRankingDataByState: { [key: string]: any[] } = {
    Default: [
        { rank: 1, name: 'North Goa', level: 5.2, status: 'Normal' },
        { rank: 2, name: 'South Goa', level: 6.1, status: 'Normal' },
        { rank: 3, name: 'Ponda', level: 8.5, status: 'Slight Decline' },
        { rank: 4, name: 'Panaji', level: 9.3, status: 'Moderate Decline' },
    ],
    Goa: [
        { rank: 1, name: 'Pernem', level: 4.8, status: 'Normal' },
        { rank: 2, name: 'Canacona', level: 5.5, status: 'Normal' },
        { rank: 3, name: 'Bicholim', level: 6.2, status: 'Normal' },
        { rank: 4, name: 'Salcete', level: 7.0, status: 'Slight Decline' },
    ],
    Maharashtra: [
        { rank: 1, name: 'Sindhudurg', level: 4.5, status: 'Normal' },
        { rank: 2, name: 'Ratnagiri', level: 5.1, status: 'Normal' },
        { rank: 3, name: 'Gondia', level: 5.8, status: 'Normal' },
        { rank: 4, name: 'Gadchiroli', level: 6.5, status: 'Normal' },
    ],
    Delhi: [
        { rank: 1, name: 'New Delhi', level: 12.1, status: 'Decline' },
        { rank: 2, name: 'South West', level: 15.8, status: 'Critical' },
        { rank: 3, name: 'North West', level: 18.2, status: 'Critical' },
        { rank: 4, name: 'West Delhi', level: 20.5, status: 'Over-exploited' },
    ],
    Punjab: [
        { rank: 1, name: 'Mansa', level: 45.2, status: 'Over-exploited' },
        { rank: 2, name: 'Sangrur', level: 42.8, status: 'Over-exploited' },
        { rank: 3, name: 'Barnala', level: 40.1, status: 'Over-exploited' },
        { rank: 4, name: 'Ludhiana', level: 38.5, status: 'Critical' },
    ],
    Haryana: [
        { rank: 1, name: 'Mahendragarh', level: 35.1, status: 'Over-exploited' },
        { rank: 2, name: 'Kaithal', level: 32.5, status: 'Critical' },
        { rank: 3, name: 'Gurugram', level: 30.2, status: 'Critical' },
        { rank: 4, name: 'Karnal', level: 28.9, status: 'Critical' },
    ],
    "Tamil Nadu": [
        { rank: 1, name: 'Coimbatore', level: 15.2, status: 'Critical' },
        { rank: 2, name: 'Salem', level: 14.8, status: 'Critical' },
        { rank: 3, name: 'Karur', level: 12.5, status: 'Slight Decline' },
        { rank: 4, name: 'Chennai', level: 11.1, status: 'Slight Decline' },
    ],
    Karnataka: [
        { rank: 1, name: 'Kolar', level: 22.1, status: 'Critical' },
        { rank: 2, name: 'Chikballapur', level: 20.5, status: 'Critical' },
        { rank: 3, name: 'Bengaluru Rural', level: 18.2, status: 'Slight Decline' },
        { rank: 4, name: 'Gadag', level: 16.9, status: 'Slight Decline' },
    ],
    "Uttar Pradesh": [
        { rank: 1, name: 'Agra', level: 10.5, status: 'Slight Decline' },
        { rank: 2, name: 'Meerut', level: 9.8, status: 'Slight Decline' },
        { rank: 3, name: 'Lucknow', level: 8.1, status: 'Normal' },
        { rank: 4, name: 'Gorakhpur', level: 6.2, status: 'Normal' },
    ],
    "West Bengal": [
        { rank: 1, name: 'Purulia', level: 7.5, status: 'Normal' },
        { rank: 2, name: 'Bankura', level: 6.8, status: 'Normal' },
        { rank: 3, 'name': 'Nadia', 'level': 5.2, 'status': 'Normal' },
        { rank: 4, name: 'Howrah', level: 4.5, status: 'Normal' },
    ]
};
// FIX: Export 'availableStates' to be used in dashboard components for state filtering.
export const availableStates = Object.keys(kpiDataByState).filter(key => key !== 'Default').sort();