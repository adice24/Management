import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const TaskCompletionChart = ({ data }) => {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
          <XAxis dataKey="name" stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} dy={8} />
          <YAxis stroke="#52525b" fontSize={11} tickLine={false} axisLine={false} dx={-8} />
          <Tooltip
            cursor={{ fill: 'rgba(255,255,255,0.03)' }}
            contentStyle={{
              backgroundColor: '#18181d',
              border: '1px solid #27272a',
              borderRadius: '10px',
              fontSize: '12px',
              color: '#fafafa',
            }}
          />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ paddingTop: '16px', fontSize: '11px' }} />
          <Bar dataKey="assigned" fill="#27272a" radius={[4, 4, 0, 0]} name="Capacity" />
          <Bar dataKey="completed" fill="#f97316" radius={[4, 4, 0, 0]} name="Achieved" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TaskCompletionChart;
