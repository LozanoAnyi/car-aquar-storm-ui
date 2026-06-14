import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface CreateBookingData {
  service_id: number;
  vehicle_type: string;
  appointment_date: string;
  appointment_time: string;
  payment_method: string;
  notes?: string;
}

export function useCreateBooking() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const convertTo24HourFormat = (time: string): string => {
    const [timePart, period] = time.split(' ');
    let [hours, minutes] = timePart.split(':').map(Number);

    if (period === 'PM' && hours !== 12) {
      hours += 12;
    } else if (period === 'AM' && hours === 12) {
      hours = 0;
    }

    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };

  const createBooking = async (data: CreateBookingData) => {
    setIsLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      const convertedData = {
        ...data,
        appointment_time: convertTo24HourFormat(data.appointment_time),
      };

      const response = await fetch('http://localhost:8000/api/booking', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(convertedData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error creating booking');
      }

      const result = await response.json();
      localStorage.setItem('bookingId', result.data.booking.id.toString());
      localStorage.setItem('lastBooking', JSON.stringify(result.data.booking));
      navigate('/reservation', { state: { booking: result.data.booking } });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setIsLoading(false);
    }
  };

  return { createBooking, isLoading, error };
}
