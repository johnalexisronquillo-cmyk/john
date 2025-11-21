import { createClient, User } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type { User };

export interface Student {
  id: string;
  name: string;
  email: string;
  created_at: string;
}

export interface Course {
  id: string;
  name: string;
  description: string;
  created_at: string;
}

export interface Enrollment {
  id: string;
  student_id: string;
  course_id: string;
  status: 'active' | 'pending' | 'completed';
  enrolled_at: string;
  created_at: string;
  students?: Student;
  courses?: Course;
}
