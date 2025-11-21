-- Academic Enrollment Management System
-- Run this SQL in your Supabase SQL Editor to set up the database

-- Create students table
CREATE TABLE IF NOT EXISTS students (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create courses table
CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create enrollments table
CREATE TABLE IF NOT EXISTS enrollments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course_id uuid NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  status text DEFAULT 'pending' CHECK (status IN ('active', 'pending', 'completed')),
  enrolled_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  UNIQUE(student_id, course_id)
);

-- Enable Row Level Security
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for students
CREATE POLICY "Authenticated users can view students"
  ON students FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert students"
  ON students FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update students"
  ON students FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create RLS policies for courses
CREATE POLICY "Authenticated users can view courses"
  ON courses FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert courses"
  ON courses FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create RLS policies for enrollments
CREATE POLICY "Authenticated users can view enrollments"
  ON enrollments FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert enrollments"
  ON enrollments FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update enrollments"
  ON enrollments FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete enrollments"
  ON enrollments FOR DELETE
  TO authenticated
  USING (true);

-- Insert sample data
INSERT INTO courses (name, description) VALUES
  ('Bachelor of Information Technology', 'Comprehensive IT program covering software development, networking, and systems administration'),
  ('Bachelor of Computer Science', 'Advanced computer science degree focusing on algorithms, data structures, and theoretical foundations'),
  ('Bachelor of Software Engineering', 'Professional software engineering program emphasizing design patterns and best practices')
ON CONFLICT DO NOTHING;

INSERT INTO students (name, email) VALUES
  ('Erwin Abaco', 'erwin.abaco@example.com'),
  ('John Alexis Ronquillo', 'john.ronquillo@example.com'),
  ('Bryan Manipon', 'bryan.manipon@example.com'),
  ('Mark Joseph Farro', 'mark.farro@example.com'),
  ('Jhon Benedict Pabillo', 'jhon.pabillo@example.com')
ON CONFLICT DO NOTHING;
