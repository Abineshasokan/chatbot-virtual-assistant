
export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Critical Alert: Punjab',
    message: 'Groundwater extraction in Punjab has exceeded 160%. Immediate action recommended.',
    timestamp: '2 hours ago',
    read: false,
  },
  {
    id: '2',
    title: 'New Report Available',
    message: 'The Q2 2024 groundwater report for Maharashtra has been uploaded.',
    timestamp: '1 day ago',
    read: false,
  },
  {
    id: '3',
    title: 'System Update',
    message: 'The predictive analysis model has been updated for better accuracy.',
    timestamp: '3 days ago',
    read: true,
  },
  {
    id: '4',
    title: 'Data Anomaly: Goa',
    message: 'Unusual sensor readings detected in North Goa. Please review the data.',
    timestamp: '5 days ago',
    read: true,
  },
];