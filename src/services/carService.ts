import { supabase } from '../lib/supabase';

export interface Car {
  id: string;
  owner_id?: string;
  name: string;
  model: string;
  price_per_day: number;
  image_url: string;
  is_available: boolean;
  description?: string;
}

export const carService = {
  async getAllCars() {
    const { data, error } = await supabase
      .from('cars')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data as Car[];
  },

  async getCarsByOwner(ownerId: string) {
    const { data, error } = await supabase
      .from('cars')
      .select('*')
      .eq('owner_id', ownerId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data as Car[];
  },

  async getCarById(id: string) {
    const { data, error } = await supabase
      .from('cars')
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data as Car;
  },

  async createCar(car: Omit<Car, 'id'>) {
    const { data, error } = await supabase
      .from('cars')
      .insert(car)
      .select()
      .single();
    if (error) throw error;
    return data as Car;
  },

  async updateCar(id: string, updates: Partial<Car>) {
    const { data, error } = await supabase
      .from('cars')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data as Car;
  },

  async deleteCar(id: string) {
    const { error } = await supabase
      .from('cars')
      .delete()
      .eq('id', id);
    if (error) throw error;
  },

  async uploadCarImage(file: File) {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `car-images/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('cars')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from('cars')
      .getPublicUrl(filePath);

    return data.publicUrl;
  }
};
