import { Route, TransportSchedule, WeatherInfo } from '../types';

const API_BASE_URL = 'https://api.rideease.com/v1'; // This would be your actual API endpoint

export async function fetchRoutes(from: string, to: string): Promise<Route[]> {
  // In a real app, this would be an actual API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: '1',
          type: 'bus',
          provider: 'TSRTC',
          from,
          to,
          duration: 45,
          fare: 35,
          departureTime: '09:00 AM',
          arrivalTime: '09:45 AM',
          seatsAvailable: 23,
        },
        // ... more routes
      ]);
    }, 1000);
  });
}

export async function fetchSchedule(routeId: string): Promise<TransportSchedule[]> {
  // Simulated API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: '1',
          type: 'bus',
          route: 'Route 101',
          departureTime: '09:00 AM',
          arrivalTime: '09:45 AM',
          fare: 35,
          seatsAvailable: 23,
        },
      ]);
    }, 800);
  });
}

export async function fetchWeather(location: string): Promise<WeatherInfo> {
  // Simulated API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        condition: 'Sunny',
        temperature: 28,
        precipitation: 0,
      });
    }, 500);
  });
}

export async function createBooking(bookingData: any) {
  // Simulated API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        bookingId: Math.random().toString(36).substr(2, 9).toUpperCase(),
        status: 'confirmed',
        ...bookingData,
      });
    }, 1000);
  });
}