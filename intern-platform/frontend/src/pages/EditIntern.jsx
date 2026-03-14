import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageWrapper from '../components/layout/PageWrapper';
import InternForm from '../components/interns/InternForm';
import { useInterns } from '../hooks/useInterns';
import axios from '../api/axios';
import { ChevronLeft } from 'lucide-react';

const EditIntern = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [internData, setInternData] = useState(null);
  const { updateIntern, loading } = useInterns();

  useEffect(() => {
    const fetchIntern = async () => {
      try {
        const { data } = await axios.get(`/interns/${id}`);
        setInternData(data.data);
      } catch (err) {
        navigate('/interns');
      }
    };
    fetchIntern();
  }, [id, navigate]);

  const onSubmit = async (data) => {
    const success = await updateIntern(id, {
      ...data,
      skills: data.skills?.split(',').map(s => s.trim()).filter(Boolean) || []
    });
    if (success) navigate('/interns');
  };

  if (!internData) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-6 h-6 border-2 border-accent-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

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
          <p className="section-title mb-1">Editing</p>
          <h1 className="page-title">Edit {internData.name}</h1>
          <p className="text-text-secondary text-sm mt-1">Update intern information.</p>
        </div>

        <div className="card p-6 md:p-8">
          <InternForm initialData={internData} onSubmit={onSubmit} loading={loading} />
        </div>
      </div>
    </PageWrapper>
  );
};

export default EditIntern;
