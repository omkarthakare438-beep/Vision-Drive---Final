import { supabase } from '../lib/supabase';

export interface Booking {
  id: string;
  user_id: string;
  car_id: string;
  start_date: string;
  end_date: string;
  total_price: number;
  status: 'confirmed' | 'cancelled' | 'completed';
  created_at: string;
  car?: {
    name: string;
    model: string;
    image_url: string;
  };
  profile?: {
    name: string;
    phone?: string;
  };
}

export const bookingService = {
  async createBooking(booking: Omit<Booking, 'id' | 'created_at' | 'car' | 'profile'>) {
    // Check for overlapping confirmed bookings before creating
    const { data: existing, error: overlapError } = await supabase
      .from('bookings')
      .select('id')
      .eq('car_id', booking.car_id)
      .eq('status', 'confirmed')
      .lt('start_date', booking.end_date)
      .gt('end_date', booking.start_date);

    if (overlapError) throw overlapError;
    if (existing && existing.length > 0) {
      throw new Error('Car is already booked for the selected dates');
    }

    const { data, error } = await supabase
      .from('bookings')
      .insert(booking)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getUserBookings(userId: string) {
    const { data, error } = await supabase
      .from('bookings')
      .select(`
        *,
        car:cars(name, model, image_url)
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data as Booking[];
  },

  async getAllBookings() {
    const { data, error } = await supabase
      .from('bookings')
      .select(`
        *,
        car:cars(name, model, image_url),
        profile:profiles(name, phone)
      `)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data as Booking[];
  },

  async cancelBooking(bookingId: string, carId: string) {
    const { error } = await supabase
      .from('bookings')
      .update({ status: 'cancelled' })
      .eq('id', bookingId);
    
    if (error) throw error;

    // Only mark car available again if no other confirmed bookings exist for it
    const { data: remaining } = await supabase
      .from('bookings')
      .select('id')
      .eq('car_id', carId)
      .eq('status', 'confirmed')
      .neq('id', bookingId);

    if (!remaining || remaining.length === 0) {
      await supabase
        .from('cars')
        .update({ is_available: true })
        .eq('id', carId);
    }
  }
};
