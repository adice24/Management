import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, Save } from 'lucide-react';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().optional(),
  college: z.string().min(2, 'College is required'),
  department: z.enum(['Engineering', 'Design', 'Marketing', 'Finance', 'HR', 'Sales', 'Operations']),
  role: z.string().min(2, 'Role is required'),
  mentor: z.string().optional(),
  startDate: z.string().min(1, 'Required'),
  endDate: z.string().min(1, 'Required'),
  status: z.enum(['Active', 'Completed', 'Terminated']),
  tasksAssigned: z.number().min(0),
  tasksCompleted: z.number().min(0),
  performanceScore: z.number().min(0).max(100),
  skills: z.string().optional(),
  notes: z.string().optional(),
});

const InternForm = ({ initialData, onSubmit, loading }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: initialData ? {
      ...initialData,
      startDate: initialData.startDate?.split('T')[0],
      endDate: initialData.endDate?.split('T')[0],
      skills: Array.isArray(initialData.skills) ? initialData.skills.join(', ') : initialData.skills
    } : {
      status: 'Active',
      tasksAssigned: 0,
      tasksCompleted: 0,
      performanceScore: 0,
      department: 'Engineering'
    }
  });

  const departments = ['Engineering', 'Design', 'Marketing', 'Finance', 'HR', 'Sales', 'Operations'];

  const Field = ({ label, error, children }) => (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-text-tertiary">{label}</label>
      {children}
      {error && <p className="text-[11px] text-accent-danger">{error.message}</p>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Personal Info */}
      <div>
        <h3 className="section-title mb-4 text-accent-primary">Personal & Academic</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Full Name" error={errors.name}>
            <input {...register('name')} className="input-field" placeholder="John Doe" />
          </Field>
          <Field label="Email" error={errors.email}>
            <input {...register('email')} className="input-field" placeholder="name@company.com" />
          </Field>
          <Field label="Phone">
            <input {...register('phone')} className="input-field" placeholder="+91 98765 43210" />
          </Field>
          <Field label="College" error={errors.college}>
            <input {...register('college')} className="input-field" placeholder="IIT Bombay" />
          </Field>
        </div>
      </div>

      {/* Role & Status */}
      <div>
        <h3 className="section-title mb-4 text-accent-primary">Role & Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Department">
            <select {...register('department')} className="input-field appearance-none cursor-pointer">
              {departments.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </Field>
          <Field label="Role" error={errors.role}>
            <input {...register('role')} className="input-field" placeholder="Frontend Developer" />
          </Field>
          <Field label="Mentor">
            <input {...register('mentor')} className="input-field" placeholder="Mentor name" />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Status">
              <select {...register('status')} className="input-field appearance-none cursor-pointer">
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
                <option value="Terminated">Terminated</option>
              </select>
            </Field>
            <Field label="Score (0-100)">
              <input type="number" {...register('performanceScore', { valueAsNumber: true })} className="input-field" />
            </Field>
          </div>
        </div>
      </div>

      {/* Timeline & Tasks */}
      <div>
        <h3 className="section-title mb-4 text-accent-primary">Timeline & Tasks</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Field label="Start Date" error={errors.startDate}>
            <input type="date" {...register('startDate')} className="input-field" />
          </Field>
          <Field label="End Date" error={errors.endDate}>
            <input type="date" {...register('endDate')} className="input-field" />
          </Field>
          <Field label="Tasks Assigned">
            <input type="number" {...register('tasksAssigned', { valueAsNumber: true })} className="input-field" />
          </Field>
          <Field label="Tasks Completed">
            <input type="number" {...register('tasksCompleted', { valueAsNumber: true })} className="input-field" />
          </Field>
        </div>
      </div>

      {/* Skills & Notes */}
      <div className="space-y-4">
        <Field label="Skills (comma separated)">
          <input {...register('skills')} className="input-field" placeholder="React, Node.js, MongoDB..." />
        </Field>
        <Field label="Notes">
          <textarea {...register('notes')} rows="3" className="input-field resize-none" placeholder="Observations about the intern..." />
        </Field>
      </div>

      {/* Submit */}
      <div className="flex justify-end pt-4 border-t border-border">
        <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {initialData ? 'Update Profile' : 'Register Intern'}
        </button>
      </div>
    </form>
  );
};

export default InternForm;
