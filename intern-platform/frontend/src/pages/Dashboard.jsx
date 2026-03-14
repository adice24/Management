import { useEffect, useState } from 'react';
import { useInternStore } from '../store/internStore';
import PageWrapper from '../components/layout/PageWrapper';
import StatCard from '../components/ui/StatCard';
import PerformanceChart from '../components/charts/PerformanceChart';
import TaskCompletionChart from '../components/charts/TaskCompletionChart';
import InternTable from '../components/interns/InternTable';
import Modal from '../components/ui/Modal';
import InternProfile from '../components/interns/InternProfile';
import { Users, UserCheck, Award, TrendingUp, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { analytics, fetchAnalytics, interns, fetchInterns } = useInternStore();
  const [selectedIntern, setSelectedIntern] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAnalytics();
    fetchInterns({ limit: 5 });
  }, []);

  if (!analytics) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-accent-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-text-tertiary text-sm">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <PageWrapper>
      <div className="flex justify-between items-end mb-8">
        <div>
          <p className="section-title mb-1">Overview</p>
          <h1 className="page-title">Dashboard</h1>
        </div>
        <Link to="/interns" className="btn-ghost text-accent-primary flex items-center gap-1.5 text-sm font-medium">
          View all interns <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard title="Total Interns" value={analytics.totalInterns} icon={Users} color="primary" index={0} />
        <StatCard title="Active" value={analytics.activeInterns} icon={UserCheck} color="success" index={1} />
        <StatCard title="Graduated" value={analytics.completedInterns} icon={Award} color="warning" index={2} />
        <StatCard title="Avg. Score" value={`${Math.round(analytics.avgPerformanceScore)}%`} delta={12} icon={TrendingUp} color="primary" index={3} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
        <div className="card p-6">
          <h3 className="text-sm font-semibold mb-6">Performance Trend</h3>
          <PerformanceChart data={[
            { name: 'Jan', score: 65 },
            { name: 'Feb', score: 68 },
            { name: 'Mar', score: 72 },
            { name: 'Apr', score: 70 },
            { name: 'May', score: 75 },
            { name: 'Jun', score: Math.round(analytics.avgPerformanceScore) },
          ]} />
        </div>
        <div className="card p-6">
          <h3 className="text-sm font-semibold mb-6">Workload by Department</h3>
          <TaskCompletionChart data={analytics.departmentBreakdown.map(d => ({
            name: d._id,
            assigned: 100,
            completed: Math.round(d.avgScore)
          }))} />
        </div>
      </div>

      {/* Recent */}
      <div>
        <h3 className="text-sm font-semibold mb-4">Recent Interns</h3>
        <InternTable
          interns={interns}
          onView={setSelectedIntern}
          onEdit={(id) => navigate(`/interns/edit/${id}`)}
          onDelete={() => {}}
        />
      </div>

      <Modal isOpen={!!selectedIntern} onClose={() => setSelectedIntern(null)} title="Intern Profile">
        <InternProfile intern={selectedIntern} />
      </Modal>
    </PageWrapper>
  );
};

export default Dashboard;
