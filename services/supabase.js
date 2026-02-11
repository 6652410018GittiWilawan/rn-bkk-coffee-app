//ตั้งค่าการเชื่อมต่อกับ Supabase
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://scmljracnougygaekogz.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNjbWxqcmFjbm91Z3lnYWVrb2d6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAxODM1NTAsImV4cCI6MjA4NTc1OTU1MH0.MeCjb7lPP_klhPa3w-zBsMm4s5lVTrK7gNn0sZo44aY";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
