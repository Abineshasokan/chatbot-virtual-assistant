
import React, { useEffect, useRef, useState } from 'react';
import { groundwaterExtractionData, categoryColors } from '../constants/groundwaterData';

// Add google to the window interface to avoid TypeScript errors.
declare global {
  interface Window {
    google: any;
  }
}

interface GoogleGeoChartProps {
  onStateSelect: (stateName: string) => void;
}

const GoogleGeoChart: React.FC<GoogleGeoChartProps> = ({ onStateSelect }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const [chartError, setChartError] = useState<string | null>(null);

  useEffect(() => {
    const mapsApiKey = process.env.API_KEY;
    if (!mapsApiKey) {
      setChartError(
        'Configuration Error: The Google Maps API key is missing. The map cannot be loaded. Please ensure the API_KEY is set in your environment.'
      );
      return;
    }

    const drawChart = () => {
        if (!chartRef.current || !window.google?.visualization) {
            // It might be called on resize before library is ready, so just return
            return;
        }

      setChartError(null);
      
      const dataArray: (string | number | { role: string; type: string; p: { html: boolean } } | { [key: string]: any })[] = [
          ['State', 'Extraction Stage', { role: 'tooltip', type: 'string', p: { html: true } }]
      ];

      Object.entries(groundwaterExtractionData).forEach(([state, details]) => {
          if (details.category !== 'No Data') {
              const tooltipContent = `
                  <div style="padding:10px; font-family: Inter, sans-serif; background-color: #0F0C29; color: #E6E6FA; border-radius: 5px; box-shadow: 0 2px 10px rgba(0, 242, 254, 0.3);">
                      <strong style="color: #00F2FE;">${state}</strong><br/>
                      Extraction: <strong>${details.stage}%</strong><br/>
                      Category: <strong>${details.category}</strong>
                  </div>`;
              dataArray.push([state, details.stage, tooltipContent]);
          }
      });
      
      const data = window.google.visualization.arrayToDataTable(dataArray as any);

      const options = {
        region: 'IN',
        displayMode: 'regions',
        resolution: 'provinces',
        colorAxis: {
            colors: [
                categoryColors['Safe'], 
                categoryColors['Semi-critical'], 
                categoryColors['Critical'], 
                categoryColors['Over-exploited']
            ],
            values: [0, 70, 90, 100]
        },
        backgroundColor: 'transparent',
        datalessRegionColor: categoryColors['No Data'],
        legend: 'none',
        tooltip: { isHtml: true, trigger: 'focus' },
        enableRegionInteractivity: true,
      };

      const chart = new window.google.visualization.GeoChart(chartRef.current);
      
      window.google.visualization.events.addListener(chart, 'error', (error: any) => {
        console.error('Google Chart Error:', error);
        // This error is commonly InvalidKeyMapError. Provide a very specific, actionable message.
        setChartError(
          'Map Loading Failed: The provided API key is invalid or lacks the required permissions. Please go to your Google Cloud Console, verify the key, and ensure both "Maps JavaScript API" and "Geocoding API" are enabled.'
        );
      });
      
      window.google.visualization.events.addListener(chart, 'select', () => {
        const selection = chart.getSelection();
        if (selection.length > 0) {
          const selectedItem = selection[0];
          if (selectedItem.row != null) {
            const stateName = data.getValue(selectedItem.row, 0);
            if (stateName) {
                onStateSelect(stateName);
            }
          }
        }
      });

      chart.draw(data, options);
    };
    
    const initializeAndDraw = () => {
        if (window.google && window.google.charts) {
            window.google.charts.load('current', { 'packages': ['geochart'], 'mapsApiKey': mapsApiKey });
            window.google.charts.setOnLoadCallback(drawChart);
        } else {
             setChartError("Initialization Error: Google Charts library failed to load, even though the script was requested. This may be due to a network issue or ad-blocker interference.");
        }
    };
    
    // Check if the script is already on the page
    if (!document.querySelector('script[src="https://www.gstatic.com/charts/loader.js"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.gstatic.com/charts/loader.js';
      script.id = 'google-charts-loader';
      script.async = true;
      script.defer = true;
      // Set the onload callback directly to avoid global scope issues.
      script.onload = initializeAndDraw;
      script.onerror = () => {
        setChartError("Network Error: Failed to load the Google Charts script. Please check your internet connection and firewall settings.");
      };
      document.head.appendChild(script);
    } else {
        // If the script tag is already there, the library might be loading or loaded.
        initializeAndDraw();
    }
    
    window.addEventListener('resize', drawChart);

    return () => {
      window.removeEventListener('resize', drawChart);
    };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onStateSelect]); 

  if (chartError) {
    const isApiKeyError = chartError.includes("API key");
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-red-900/30 text-red-200 p-4 rounded-lg text-center border border-red-500/50">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-3 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="font-semibold text-base">Map Error</p>
        <p className="text-xs mt-1">{chartError}</p>
        {isApiKeyError && (
            <a 
                href="https://console.cloud.google.com/apis/credentials"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 px-3 py-1 text-xs bg-sky-500/50 text-white rounded-md hover:bg-sky-500/70 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-400"
            >
                Go to Google Cloud Console
            </a>
        )}
      </div>
    );
  }

  return <div ref={chartRef} className="w-full h-full" />;
};

export default GoogleGeoChart;