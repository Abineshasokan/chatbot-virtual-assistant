
interface PredictionPoint {
  date: string;
  historical?: number;
  forecast?: number;
  confidence?: [number, number];
}

const generatePrediction = (
    startValue: number, 
    trend: number, 
    seasonality: number[], 
    noise: number
): PredictionPoint[] => {
    const data: PredictionPoint[] = [];
    let currentValue = startValue;
    // Generate 24 months of historical data
    for (let i = 23; i >= 0; i--) {
        const date = new Date(2024, 6 - i, 15);
        const seasonalEffect = seasonality[date.getMonth()];
        const randomNoise = (Math.random() - 0.5) * noise;
        currentValue += trend / 24 + randomNoise + seasonalEffect / 12;
        data.push({
            date: date.toLocaleDateString('en-CA', { year: 'numeric', month: 'short' }),
            historical: currentValue,
        });
    }

    // Generate 12 months of forecast data
    let forecastValue = currentValue;
    for (let i = 1; i <= 12; i++) {
        const date = new Date(2024, 6 + i, 15);
        const seasonalEffect = seasonality[date.getMonth()];
        forecastValue += trend / 12 + seasonalEffect / 6; // Less noise in forecast
        const confidenceRange = i * 0.1;
        data.push({
            date: date.toLocaleDateString('en-CA', { year: 'numeric', month: 'short' }),
            forecast: forecastValue,
            confidence: [forecastValue - confidenceRange, forecastValue + confidenceRange]
        });
    }

    return data;
};

const seasonalityPatterns = {
    monsoon: [0.5, 0.4, 0.2, 0, -0.2, -0.8, -1.2, -1.0, -0.5, 0.3, 0.6, 0.7], // Recharge effect
    steady: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
};


export const wellPredictionData: { [key: string]: PredictionPoint[] } = {
    'W114437079382503': generatePrediction(-106, -2.5, seasonalityPatterns.steady, 0.2), // Steady decline
    'W111436079321701': generatePrediction(-16, 0.5, seasonalityPatterns.monsoon, 0.5), // Seasonal
    'W112331079422601': generatePrediction(-43, 3, seasonalityPatterns.steady, 0.3), // Recovery
    'W114613079440301': generatePrediction(-16, -1.5, seasonalityPatterns.steady, 0.1), // Slow decline
    'W113900079390002': generatePrediction(-8, -0.5, seasonalityPatterns.monsoon, 0.8), // Sharp drop pattern
    'W130120080133002': generatePrediction(-10, -1, seasonalityPatterns.steady, 0.2), // Long-term depletion
    'W105710076551801': generatePrediction(-15.5, -1.2, seasonalityPatterns.steady, 0.1), // Pudukkottai steady decline
};

export const wellIds = Object.keys(wellPredictionData);