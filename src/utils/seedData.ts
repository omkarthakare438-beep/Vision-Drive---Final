import { carService } from '../services/carService';

const SAMPLE_CARS = [
  {
    name: 'Tesla Model S',
    model: '2024 Plaid',
    price_per_day: 12000,
    image_url: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800',
    description: 'The quickest accelerating car in production today. 0-60 mph in 1.99s. Experience the future of driving with full self-driving capabilities and premium interior.',
    is_available: true
  },
  {
    name: 'BMW M4 Competition',
    model: '2023 G82',
    price_per_day: 15000,
    image_url: 'https://images.unsplash.com/photo-1617814076367-b759c7d6273c?auto=format&fit=crop&q=80&w=800',
    description: 'Uncompromising performance and bold design. The M4 Competition features a 503-hp twin-turbo inline-six engine and precision handling for the ultimate driving machine.',
    is_available: true
  },
  {
    name: 'Mercedes-Benz G-Class',
    model: '2024 G63 AMG',
    price_per_day: 25000,
    image_url: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=800',
    description: 'The icon of off-road luxury. The G63 combines legendary ruggedness with AMG performance and a handcrafted interior that defines opulence.',
    is_available: true
  },
  {
    name: 'Porsche 911 Carrera',
    model: '2024 992',
    price_per_day: 20000,
    image_url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
    description: 'The timeless sports car. Exceptional handling, iconic silhouette, and a rear-mounted flat-six engine that provides an unmatched connection to the road.',
    is_available: true
  },
  {
    name: 'Audi RS e-tron GT',
    model: '2024 RS',
    price_per_day: 18000,
    image_url: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&q=80&w=800',
    description: 'Electric performance meets grand touring. The RS e-tron GT offers breathtaking acceleration and a sophisticated, tech-forward cabin.',
    is_available: true
  },
  {
    name: 'Range Rover Sport',
    model: '2024 Autobiography',
    price_per_day: 16000,
    image_url: 'https://images.unsplash.com/photo-1606611013016-969c19ba27bb?auto=format&fit=crop&q=80&w=800',
    description: 'Dynamic luxury in every detail. The Range Rover Sport provides a commanding driving position, exceptional refinement, and go-anywhere capability.',
    is_available: true
  }
];

export const seedSampleData = async () => {
  try {
    for (const car of SAMPLE_CARS) {
      await carService.createCar(car);
    }
    return { success: true };
  } catch (error) {
    console.error('Error seeding data:', error);
    return { success: false, error };
  }
};
