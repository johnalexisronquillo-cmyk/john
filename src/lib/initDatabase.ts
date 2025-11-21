import { supabase } from './supabase';

export async function initializeDatabase() {
  try {
    const { data: existingStudents } = await supabase
      .from('students')
      .select('id')
      .limit(1);

    if (existingStudents && existingStudents.length > 0) {
      return { success: true, message: 'Database already initialized' };
    }

    const courses = [
      {
        name: 'Bachelor of Information Technology',
        description: 'Comprehensive IT program'
      },
      {
        name: 'Bachelor of Computer Science',
        description: 'Advanced computer science degree'
      },
      {
        name: 'Bachelor of Software Engineering',
        description: 'Professional software engineering program'
      }
    ];

    const { data: insertedCourses, error: courseError } = await supabase
      .from('courses')
      .insert(courses)
      .select();

    if (courseError) throw courseError;

    const students = [
      { name: 'Erwin Abaco', email: 'erwin.abaco@example.com' },
      { name: 'John Alexis Ronquillo', email: 'john.ronquillo@example.com' },
      { name: 'Bryan Manipon', email: 'bryan.manipon@example.com' },
      { name: 'Mark Joseph Farro', email: 'mark.farro@example.com' },
      { name: 'Jhon Benedict Pabillo', email: 'jhon.pabillo@example.com' }
    ];

    const { data: insertedStudents, error: studentError } = await supabase
      .from('students')
      .insert(students)
      .select();

    if (studentError) throw studentError;

    if (insertedStudents && insertedCourses && insertedCourses.length > 0) {
      const enrollments = [
        { student_id: insertedStudents[0].id, course_id: insertedCourses[0].id, status: 'active' },
        { student_id: insertedStudents[1].id, course_id: insertedCourses[0].id, status: 'completed' },
        { student_id: insertedStudents[2].id, course_id: insertedCourses[0].id, status: 'pending' },
        { student_id: insertedStudents[3].id, course_id: insertedCourses[0].id, status: 'active' },
        { student_id: insertedStudents[4].id, course_id: insertedCourses[0].id, status: 'active' }
      ];

      const { error: enrollmentError } = await supabase
        .from('enrollments')
        .insert(enrollments);

      if (enrollmentError) throw enrollmentError;
    }

    return { success: true, message: 'Database initialized successfully' };
  } catch (error) {
    console.error('Database initialization error:', error);
    return { success: false, message: 'Failed to initialize database', error };
  }
}
