import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Loader2, ArrowRight, Hexagon, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const login = useAuthStore(state => state.login);
  const loading = useAuthStore(state => state.loading);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await login(email, password);
    if (res.success) {
      navigate('/');
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="min-h-screen flex bg-bg-base">
      {/* Left Branding */}
      <div className="hidden lg:flex w-1/2 bg-bg-surface border-r border-border p-16 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/5 via-transparent to-transparent" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent-primary/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 bg-accent-primary rounded-xl flex items-center justify-center">
              <Hexagon className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl">InternOS</span>
          </div>
          
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Manage Your
            <br />
            <span className="text-accent-primary">Intern Workforce</span>
          </h1>
          <p className="text-text-secondary text-lg max-w-md leading-relaxed">
            The all-in-one platform for tracking, managing, and growing your intern talent pipeline.
          </p>
        </div>

        <div className="relative z-10 space-y-6">
          <div className="card p-6 max-w-sm">
            <p className="text-text-secondary text-sm leading-relaxed mb-4">
              "InternOS transformed how we manage our 50+ interns. The analytics and tracking are incredible."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-accent-primary/20 flex items-center justify-center text-accent-primary text-xs font-bold">SC</div>
              <div>
                <p className="text-sm font-semibold">Sarah Chen</p>
                <p className="text-xs text-text-tertiary">HR Director, TechScale</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-6 text-text-tertiary text-xs">
            <div className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" />
              <span>Enterprise Security</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-success" />
              <span>99.9% Uptime</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Login Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-12 justify-center">
            <div className="w-10 h-10 bg-accent-primary rounded-xl flex items-center justify-center">
              <Hexagon className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl">InternOS</span>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Welcome back</h2>
            <p className="text-text-secondary text-sm">Sign in to your admin console</p>
          </div>

          {error && (
            <div className="mb-6 p-3 bg-accent-danger/10 border border-accent-danger/20 rounded-xl text-accent-danger text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-text-tertiary uppercase tracking-wider">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="input-field pl-11"
                  placeholder="admin@company.com"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-text-tertiary uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  className="input-field pl-11"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 !py-3.5 !rounded-xl text-sm"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  Sign In <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-text-muted">
            Demo: admin@company.com / Admin@123
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
