import PageWrapper from '../components/layout/PageWrapper';
import { useAnalytics } from '../hooks/useAnalytics';
import PerformanceChart from '../components/charts/PerformanceChart';
import DepartmentChart from '../components/charts/DepartmentChart';
import TaskCompletionChart from '../components/charts/TaskCompletionChart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Analytics = () => {
  const { data, loading } = useAnalytics();

  if (loading || !data) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-6 h-6 border-2 border-accent-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const kpis = [
    { label: 'Total', value: data.totalInterns },
    { label: 'Active', value: data.activeInterns },
    { label: 'Avg Score', value: `${Math.round(data.avgPerformanceScore)}%` },
    { label: 'Task Rate', value: `${Math.round(data.avgTaskRate)}%` },
    { label: 'Graduated', value: data.completedInterns },
    { label: 'Terminated', value: data.terminatedInterns },
  ];

  return (
    <PageWrapper>
      <div className="mb-8">
        <p className="section-title mb-1">Insights</p>
        <h1 className="page-title">Analytics</h1>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
        {kpis.map((kpi, i) => (
          <div key={i} className="card p-4 text-center">
            <p className="text-[10px] text-text-tertiary uppercase tracking-wider mb-1">{kpi.label}</p>
            <p className="text-xl font-bold tabular-nums">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <div className="card p-6">
          <h3 className="text-sm font-semibold mb-6">Monthly Intake</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.monthlyJoins}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
                <XAxis dataKey="month" stroke="#52525b" fontSize={11} axisLine={false} tickLine={false} dy={8} />
                <YAxis stroke="#52525b" fontSize={11} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                  contentStyle={{ backgroundColor: '#18181d', border: '1px solid #27272a', borderRadius: '10px', fontSize: '12px' }}
                />
                <Bar dataKey="count" fill="#f97316" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-sm font-semibold mb-6">Department Distribution</h3>
          <DepartmentChart data={data.departmentBreakdown.map(d => ({ name: d._id, value: d.count }))} />
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-6">
          <h3 className="text-sm font-semibold mb-6">Department Performance</h3>
          <TaskCompletionChart data={data.departmentBreakdown.map(d => ({
            name: d._id,
            assigned: 100,
            completed: Math.round(d.avgScore)
          }))} />
        </div>

        <div className="card p-6">
          <h3 className="text-sm font-semibold mb-6">Top Performers</h3>
          <div className="space-y-3">
            {data.topPerformers.map((p, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-bg-elevated rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-accent-primary/15 flex items-center justify-center font-bold text-accent-primary text-xs">
                    #{i + 1}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="text-[11px] text-text-tertiary">{p.department}</p>
                  </div>
                </div>
                <span className="text-sm font-mono font-semibold text-accent-success">{Math.round(p.performanceScore)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Analytics;
