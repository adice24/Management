import InternRow from './InternRow';

const InternTable = ({ interns, onView, onEdit, onDelete }) => {
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border bg-bg-elevated/50">
              <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Intern</th>
              <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Dept & Role</th>
              <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Status</th>
              <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Tasks</th>
              <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Score</th>
              <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">Start Date</th>
              <th className="px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-text-tertiary text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {interns.length > 0 ? (
              interns.map((intern) => (
                <InternRow
                  key={intern._id}
                  intern={intern}
                  onView={onView}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))
            ) : (
              <tr>
                <td colSpan="7" className="px-5 py-16 text-center text-text-tertiary text-sm">
                  No interns found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InternTable;
