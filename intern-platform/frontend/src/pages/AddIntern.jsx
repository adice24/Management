import PageWrapper from '../components/layout/PageWrapper';
import InternForm from '../components/interns/InternForm';
import { useInterns } from '../hooks/useInterns';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

const AddIntern = () => {
  const { addIntern, loading } = useInterns();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    const success = await addIntern({
      ...data,
      skills: data.skills?.split(',').map(s => s.trim()).filter(Boolean) || []
    });
    if (success) navigate('/interns');
  };

  return (
    <PageWrapper>
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="btn-ghost flex items-center gap-1.5 text-sm mb-6"
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </button>

        <div className="mb-8">
          <p className="section-title mb-1">New Entry</p>
          <h1 className="page-title">Add Intern</h1>
          <p className="text-text-secondary text-sm mt-1">Register a new intern in the system.</p>
        </div>

        <div className="card p-6 md:p-8">
          <InternForm onSubmit={onSubmit} loading={loading} />
        </div>
      </div>
    </PageWrapper>
  );
};

export default AddIntern;
