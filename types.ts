// type.ts จะสร้าง type ขึ้นมาใหม่ที่แมปกับตารางในฐานข้อมูล Supabase

export type CoffeeShop = {
  id: string;
  name: string;
  district: string;
  description: string;
  latitude: number;
  longitude: number;
  image_url: string;
  phone: string;
  created_at: string;
};
