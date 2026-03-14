import { useEffect, useState } from 'react';
import { useInternStore } from '../store/internStore';
import { useInterns } from '../hooks/useInterns';
import PageWrapper from '../components/layout/PageWrapper';
import InternTable from '../components/interns/InternTable';
import Modal from '../components/ui/Modal';
import InternProfile from '../components/interns/InternProfile';
import { Search, Filter, Plus, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const InternList = () => {
  const { interns, fetchInterns, loading } = useInternStore();
  const { deleteIntern } = useInterns();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIntern, setSelectedIntern] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    const params = { page, limit: 10 };
    if (statusFilter) params.status = statusFilter;
    fetchInterns(params);
  }, [searchTerm, page, statusFilter]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this intern?')) {
      const success = await deleteIntern(id);
      if (success) fetchInterns({ page });
    }
  };

  const filteredInterns = searchTerm
    ? interns.filter(i =>
        i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        i.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        i.department.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : interns;

  return (
    <PageWrapper>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-6">
        <div>
          <p className="section-title mb-1">Registry</p>
          <h1 className="page-title">Interns</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary flex items-center gap-2 text-sm">
            <Download className="w-4 h-4" /> Export
          </button>
          <button
            onClick={() => navigate('/interns/add')}
            className="btn-primary flex items-center gap-2 text-sm"
          >
            <Plus className="w-4 h-4" /> Add Intern
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
        <div className="relative md:col-span-3">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search by name, email, or department..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="input-field pl-10 appearance-none cursor-pointer"
          >
            <option value="">All Status</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
            <option value="Terminated">Terminated</option>
          </select>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="card h-48 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-accent-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          <InternTable
            interns={filteredInterns}
            onView={setSelectedIntern}
            onEdit={(id) => navigate(`/interns/edit/${id}`)}
            onDelete={handleDelete}
          />

          {/* Pagination */}
          <div className="mt-6 flex justify-between items-center text-sm text-text-tertiary">
            <p>Showing {filteredInterns.length} entries</p>
            <div className="flex gap-2">
              <button
                disabled={page === 1}
                onClick={() => setPage(p => p - 1)}
                className="btn-secondary !p-2 disabled:opacity-30"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="bg-bg-elevated border border-border px-4 py-2 rounded-xl font-mono text-sm">
                {page}
              </div>
              <button
                onClick={() => setPage(p => p + 1)}
                className="btn-secondary !p-2"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      )}

      <Modal isOpen={!!selectedIntern} onClose={() => setSelectedIntern(null)} title="Intern Profile">
        <InternProfile intern={selectedIntern} />
      </Modal>
    </PageWrapper>
  );
};

export default InternList;
