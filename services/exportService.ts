
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * Captures a DOM element by its ID, renders it to a canvas, and saves it as a PDF.
 * @param elementId The ID of the DOM element to export.
 * @param fileName The desired name of the output PDF file (without extension).
 */
export const exportDashboardToPDF = async (elementId: string, fileName: string): Promise<void> => {
  const input = document.getElementById(elementId);
  if (!input) {
    console.error(`Element with id ${elementId} not found.`);
    throw new Error("Dashboard element not found for export.");
  }

  // Use html2canvas to render the element into a canvas
  const canvas = await html2canvas(input, {
    scale: 2, // Improve resolution
    useCORS: true, // For any external images if they exist
    backgroundColor: '#0F0C29', // Match the app's background for consistency
    // Allow rendering of elements that are partially scrolled out of view
    scrollX: -window.scrollX,
    scrollY: -window.scrollY,
    windowWidth: document.documentElement.offsetWidth,
    windowHeight: document.documentElement.offsetHeight,
  });
  
  const imgData = canvas.toDataURL('image/png');
  
  // Create a new jsPDF instance with dimensions matching the canvas
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'px',
    format: [canvas.width, canvas.height]
  });

  // Add the canvas image to the PDF
  pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
  
  // Save the PDF
  pdf.save(`${fileName}.pdf`);
};