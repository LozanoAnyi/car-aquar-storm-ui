import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
  duration_minutes: number;
}

interface Booking {
  id: number;
  user_id: number;
  service_id: number;
  vehicle_type: string;
  license_plate: string;
  appointment_date: string;
  appointment_time: string;
  payment_method: string;
  notes?: string;
  service?: Service;
  created_at: string;
  updated_at: string;
}

export function useBookingDetail(bookingId?: number) {
  const location = useLocation();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const state = location.state as { booking?: Booking } | null;

        if (state?.booking) {
          console.log('Using booking from state:', state.booking);
          setBooking(state.booking);
          setIsLoading(false);
          return;
        }

        const savedId = localStorage.getItem('bookingId');
        const savedBooking = localStorage.getItem('lastBooking');

        console.log('Saved ID:', savedId);
        console.log('Saved Booking:', savedBooking);

        const id = bookingId || parseInt(savedId || '0') || (savedBooking ? JSON.parse(savedBooking)?.id : null);

        console.log('Final ID to fetch:', id);

        if (!id) {
          setError('No booking found');
          setIsLoading(false);
          return;
        }

        const token = localStorage.getItem('token');
        console.log('Fetching from:', `http://localhost:8000/api/booking/${id}`);

        const response = await fetch(`http://localhost:8000/api/booking/${id}`, {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error(`Error fetching booking details: ${response.status}`);
        }

        const data = await response.json();
        console.log('Booking detail from API:', data.data.booking);
        setBooking(data.data.booking);
        localStorage.setItem('lastBooking', JSON.stringify(data.data.booking));
        setError(null);
      } catch (err) {
        console.error('Error in useBookingDetail:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setIsLoading(false);
      }
    };

    fetchBooking();
  }, [location.state, bookingId]);

  return { booking, isLoading, error };
}
