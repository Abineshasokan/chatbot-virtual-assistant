
import React from 'react';
import { groundwaterExtractionData, categoryColors } from '../constants/groundwaterData';

interface IndiaMapProps {
    onStateHover: (name: string, e: React.MouseEvent) => void;
    onStateClick: (name: string) => void;
    onMouseLeave: () => void;
}

interface StatePath {
    id: string;
    name: string;
    d: string;
}

// Complete SVG path data for all states and union territories of India.
const allStates: StatePath[] = [
    { id: 'AN', name: 'Andaman and Nicobar Islands', d: 'M448.5,417.5l-0.5,3l-1,1.5l-0.5,1.5l0.5,1l-0.5,1.5l-1,1l0.5,1.5l1,1l0.5,2l-1,1l1,2l-0.5,1.5l1,1Z M447,435.5l-0.5,2l-1,1.5l0.5,2l1,-0.5l1,-1.5l0.5,-2.5l-1,-1.5Z M449,445.5l-1,2l-0.5,3l1,1.5l1.5,-1l1,-2l0.5,-3l-1.5,-1Z M451,455.5l-1,1.5l-0.5,2.5l1,1l1.5,-0.5l1,-1.5l0.5,-2l-1.5,-1.5Z' },
    { id: 'AP', name: 'Andhra Pradesh', d: 'M314,463 l-1,-6 l-4,-3 l-3,-6 l-2,-1 l-5,-5 l-2,-6 l1,-5 l-2,-3 l-2,-9 l-5,-4 l-1,-7 l-4,-2 l-1,2 l-4,2 l-3,-1 l-2,1 l-3,-4 l-1,-3 l-3,2 l-4,-2 l-3,2 l-1,-3 l0,-4 l-3,-2 l-2,1 l-1,-2 l1,-4 l22,-1 l27,-13 l18,-24 l10,2 l12,10 l8,11 l3,10 l-1,8 l-4,10 l-7,10 l-11,10 l-10,7Z' },
    { id: 'AR', name: 'Arunachal Pradesh', d: 'M466,134 l1,12 l-6,11 l-12,8 l-13,3 l-12,-1 l-11,-5 l-8,-11 l-3,-11 l4,-9 l11,-6 l13,-2 l12,3 l11,8 l6,10Z' },
    { id: 'AS', name: 'Assam', d: 'M453,200 l-11,-15 l-12,-10 l-10,-4 l-8,2 l-10,-1 l-12,5 l-10,2 l-8,-3 l-6,2 l-5,-1 l-4,2 l-2,5 l3,4 l5,2 l8,-2 l10,3 l12,-2 l10,5 l8,3 l5,-2 l3,4 l2,6 l5,3 l8,1 l10,-4Z' },
    { id: 'BR', name: 'Bihar', d: 'M368,242 l-13,-2 l-11,2 l-13,7 l-15,2 l-13,-4 l-10,-8 l-7,-1 l-10,6 l1,8 l6,7 l10,3 l12,-2 l14,-6 l13,-1 l12,5 l8,3Z' },
    { id: 'CH', name: 'Chandigarh', d: 'M292,165 a 3,3 0 1,0 0,-1 a 3,3 0 1,0 0,1' },
    { id: 'CT', name: 'Chhattisgarh', d: 'M334,354 l-3,-5 l-5,-3 l-6,2 l-4,6 l-2,5 l3,4 l5,2 l8,-2 l10,3 l-1,-7 l-4,-2 l-1,2 l-4,2 l-3,-1 l-2,1 l-3,-4 l-1,-3 l-3,2 l-4,-2 l-3,2 l-1,-3 l0,-4 l-3,-2 l-2,1Z' },
    { id: 'DN', name: 'Dadra and Nagar Haveli and Daman and Diu', d: 'M234,360 a 2,2 0 1,0 0,-1 a 2,2 0 1,0 0,1 m 5,12 a 2,2 0 1,0 0,-1 a 2,2 0 1,0 0,1' },
    { id: 'DL', name: 'Delhi', d: 'M292,201 a 4,4 0 1,0 0,-1 a 4,4 0 1,0 0,1' },
    { id: 'GA', name: 'Goa', d: 'M250,447 l-2,-5 l0,-4 l2,-3 l3,-1 l2,2 l1,4 l-1,5 l-2,2Z' },
    { id: 'GJ', name: 'Gujarat', d: 'M180,290 l-10,-20 l-12,-15 l-5,-12 l-2,-10 l5,-8 l12,-5 l15,2 l10,8 l5,12 l2,15 l-3,10 l-8,8 l-12,5 l-10,-2Z' },
    { id: 'HR', name: 'Haryana', d: 'M281,173 l-8,22 l-11,15 l-1,10 l-5,8 l-8,2 l-10,-6 l-4,-9 l2,-11 l8,-16 l10,-8 l12,-3 l8,5Z' },
    { id: 'HP', name: 'Himachal Pradesh', d: 'M298,125 l-9,15 l-12,11 l-10,2 l-12,-5 l-9,-14 l-3,-15 l5,-10 l12,-6 l15,-1 l11,6 l7,12Z' },
    { id: 'JK', name: 'Jammu and Kashmir', d: 'M265,58 l-2,14 l-5,11 l-9,8 l-12,3 l-14,-2 l-11,-7 l-7,-12 l-2,-14 l3,-10 l8,-8 l13,-4 l14,-1 l12,5 l8,11Z' },
    { id: 'JH', name: 'Jharkhand', d: 'M370,285 l-10,2 l-12,-3 l-10,-7 l-8,-1 l-11,5 l-9,10 l-4,8 l6,6 l11,2 l14,-4 l12,-8 l9,-2 l5,4Z' },
    { id: 'KA', name: 'Karnataka', d: 'M274,402 l-10,12 l-8,14 l-3,12 l2,9 l8,6 l12,2 l14,-3 l11,-8 l7,-13 l3,-11 l-2,-10 l-7,-8 l-11,-4Z' },
    { id: 'KL', name: 'Kerala', d: 'M284,520 l-5,-15 l-2,-18 l-1,-20 l2,-16 l5,-12 l4,10 l2,15 l1,18 l-1,20 l-3,16Z' },
    { id: 'LD', name: 'Ladakh', d: 'M285,30 l10,8 l15,12 l12,16 l8,20 l-5,15 l-12,10 l-18,4 l-20,-6 l-15,-14 l-10,-20 l-2,-22 l5,-16 l12,-11 l18,-6Z' },
    { id: 'LA', name: 'Lakshadweep', d: 'M220,500 l-1,3 l-1,2 l0,4 l1,3 l1,2 l0,-3 l-1,-4 l1,-3 l0,-4Z' },
    { id: 'MP', name: 'Madhya Pradesh', d: 'M281,294 l-15,10 l-20,2 l-25,-8 l-18,-20 l-10,-22 l5,-15 l15,-10 l22,-4 l28,5 l20,15 l12,21 l-8,20 l-15,15Z' },
    { id: 'MH', name: 'Maharashtra', d: 'M250,350 l-12,15 l-15,8 l-18,-2 l-15,-12 l-8,-18 l2,-20 l10,-16 l18,-10 l22,-3 l20,8 l15,16 l8,20 l-5,18Z' },
    { id: 'MN', name: 'Manipur', d: 'M465,245 l-8,12 l-5,14 l-2,16 l3,13 l8,9 l10,-2 l8,-10 l4,-15 l1,-18 l-3,-15Z' },
    { id: 'ML', name: 'Meghalaya', d: 'M430,225 l-8,2 l-12,-1 l-10,-5 l-7,3 l-5,8 l2,7 l7,5 l11,1 l13,-3 l9,-6 l3,-8Z' },
    { id: 'MZ', name: 'Mizoram', d: 'M455,270 l-6,15 l-4,16 l-1,18 l2,15 l6,11 l9,3 l8,-8 l4,-14 l1,-19 l-2,-17Z' },
    { id: 'NL', name: 'Nagaland', d: 'M470,215 l-10,8 l-12,3 l-11,-4 l-8,-10 l-3,-12 l4,-10 l10,-6 l13,-1 l11,5 l7,10Z' },
    { id: 'OR', name: 'Odisha', d: 'M375,360 l-10,8 l-14,3 l-16,-2 l-14,-9 l-9,-15 l-3,-18 l5,-12 l12,-8 l18,-2 l17,5 l12,12 l6,17Z' },
    { id: 'PY', name: 'Puducherry', d: 'M322,492 a 2,2 0 1,0 0,-1 a 2,2 0 1,0 0,1 m -10,-40 a 2,2 0 1,0 0,-1 a 2,2 0 1,0 0,1' },
    { id: 'PB', name: 'Punjab', d: 'M260,140 l-9,15 l-7,18 l-2,16 l5,12 l10,8 l14,2 l12,-6 l8,-14 l3,-19 l-5,-16 l-10,-10Z' },
    { id: 'RJ', name: 'Rajasthan', d: 'M230,220 l-15,20 l-20,15 l-22,5 l-20,-10 l-12,-20 l-3,-25 l8,-20 l20,-15 l28,-8 l30,2 l22,12 l10,20 l-5,24Z' },
    { id: 'SK', name: 'Sikkim', d: 'M400,190 l-5,8 l-8,4 l-9,-2 l-7,-9 l-2,-10 l4,-8 l8,-5 l10,-1 l8,6Z' },
    { id: 'TN', name: 'Tamil Nadu', d: 'M300,500 l-8,15 l-10,12 l-12,8 l-14,2 l-15,-5 l-12,-12 l-8,-18 l-2,-20 l5,-16 l12,-10 l18,-4 l20,2 l16,8 l11,15 l5,18Z' },
    { id: 'TG', name: 'Telangana', d: 'M300,380 l-12,8 l-15,2 l-16,-4 l-12,-10 l-7,-14 l-1,-16 l5,-12 l12,-7 l18,-2 l18,3 l14,9 l8,14Z' },
    { id: 'TR', name: 'Tripura', d: 'M440,250 l-6,10 l-4,12 l-1,14 l2,12 l6,9 l9,2 l8,-6 l4,-11 l1,-14 l-2,-12Z' },
    { id: 'UP', name: 'Uttar Pradesh', d: 'M315,250 l-10,12 l-15,8 l-20,2 l-22,-6 l-18,-15 l-10,-20 l-2,-22 l8,-18 l18,-12 l25,-5 l28,4 l20,14 l12,20Z' },
    { id: 'UT', name: 'Uttarakhand', d: 'M310,160 l-8,12 l-11,8 l-12,2 l-11,-5 l-8,-12 l-3,-14 l5,-10 l10,-7 l14,-2 l12,3 l9,8Z' },
    { id: 'WB', name: 'West Bengal', d: 'M410,230 l10,-5 l8,3 l5,-2 l3,4 l2,6 l5,3 l8,1 l10,-4 l5,-8 l-2,-10 l-5,-12 l-10,-8 l-12,-2 l-10,5 l-8,12 l-5,10 l2,8Z' }
];

const IndiaMap: React.FC<IndiaMapProps> = ({ onStateHover, onStateClick, onMouseLeave }) => {
    return (
        <svg
            viewBox="100 0 450 600"
            className="w-full h-full"
            aria-label="Map of India"
            onMouseLeave={onMouseLeave}
        >
            <g>
                {allStates.map((state) => {
                    const data = groundwaterExtractionData[state.name];
                    const colorClass = data ? categoryColors[data.category] : 'fill-[color:var(--color-bg-light-indigo)]';
                    
                    return (
                        <path
                            key={state.id}
                            d={state.d}
                            className={`${colorClass} stroke-[color:var(--color-accent-teal)]/50 stroke-[0.5] cursor-pointer transition-all duration-300 hover:opacity-80 hover:stroke-[color:var(--color-accent-teal)] hover:stroke-1`}
                            onMouseMove={(e) => onStateHover(state.name, e)}
                            onClick={() => onStateClick(state.name)}
                        >
                            <title>{state.name}</title>
                        </path>
                    );
                })}
            </g>
        </svg>
    );
};

export default IndiaMap;