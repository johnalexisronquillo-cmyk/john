import { useEffect, useState } from 'react';
import { supabase, Enrollment, User } from '../lib/supabase';

interface DashboardProps {
  user: User;
  onSignOut: () => void;
}

export function Dashboard({ user, onSignOut }: DashboardProps) {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalStudents, setTotalStudents] = useState(0);
  const [pendingApprovals, setPendingApprovals] = useState(0);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const { data: enrollmentsData } = await supabase
        .from('enrollments')
        .select(`
          *,
          students (id, name, email),
          courses (id, name, description)
        `)
        .order('enrolled_at', { ascending: false });

      if (enrollmentsData) {
        setEnrollments(enrollmentsData);
        setPendingApprovals(enrollmentsData.filter(e => e.status === 'pending').length);
      }

      const { count } = await supabase
        .from('students')
        .select('*', { count: 'exact', head: true });

      if (count !== null) {
        setTotalStudents(count);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateEnrollmentStatus = async (id: string, status: 'active' | 'pending' | 'completed') => {
    try {
      const { error } = await supabase
        .from('enrollments')
        .update({ status })
        .eq('id', id);

      if (error) throw error;
      await loadData();
    } catch (error) {
      console.error('Error updating enrollment:', error);
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'active':
        return 'status-active';
      case 'pending':
        return 'status-pending';
      case 'completed':
        return 'status-completed';
      default:
        return '';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getUserInitials = (email: string) => {
    return email.charAt(0).toUpperCase();
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">AcadEnroll</div>
        <ul className="nav-menu">
          <li className="nav-item">Manage Enrollment</li>
          <li className="nav-item">Manage Users</li>
          <li className="nav-item">Grades</li>
        </ul>
        <button className="sign-out-btn" onClick={onSignOut}>
          Sign Out
        </button>
      </aside>

      <main className="main-content">
        <header className="header">
          <div className="welcome-text">
            Welcome, {user.email?.split('@')[0].replace('.', ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          </div>
          <div className="user-avatar">{getUserInitials(user.email || 'U')}</div>
        </header>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-title">Total Students</div>
            <div className="stat-value">{totalStudents}</div>
          </div>
          <div className="stat-card">
            <div className="stat-title">Pending Approvals</div>
            <div className="stat-value">{pendingApprovals}</div>
          </div>
        </div>

        <section className="enrollments-section">
          <h2 className="section-title">Recent Enrollments</h2>
          <table className="enrollments-table">
            <thead>
              <tr>
                <th>Students</th>
                <th>Courses</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {enrollments.map((enrollment) => (
                <tr key={enrollment.id}>
                  <td>{enrollment.students?.name || 'Unknown'}</td>
                  <td>{enrollment.courses?.name || 'Unknown'}</td>
                  <td>{formatDate(enrollment.enrolled_at)}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(enrollment.status)}`}>
                      {enrollment.status.charAt(0).toUpperCase() + enrollment.status.slice(1)}
                    </span>
                  </td>
                  <td>
                    {enrollment.status === 'active' ? (
                      <button
                        className="action-btn active"
                        disabled
                      >
                        Active
                      </button>
                    ) : enrollment.status === 'completed' ? (
                      <button
                        className="action-btn"
                        disabled
                      >
                        Completed
                      </button>
                    ) : (
                      <button
                        className="action-btn active"
                        onClick={() => updateEnrollmentStatus(enrollment.id, 'active')}
                      >
                        Approve
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
