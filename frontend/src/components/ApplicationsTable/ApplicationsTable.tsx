import type { Application, ApplicationStatus } from '../../types/application.ts';
import './ApplicationsTable.css';

interface ApplicationTableProps {
  applications: Application[];
}

const statusLabels: Record<ApplicationStatus, string> = {
  PLANNED: 'Geplant',
  APPLIED: 'Beworben',
  INTERVIEW: 'Vorstellungsgespräch',
  OFFER: 'Angebot',
  REJECTED: 'Abgelehnt',
  WITHDRAW: 'Zurückgezogen',
};

function ApplicationsTable({ applications }: ApplicationTableProps) {
  return (
    <div className="applications-table-wrapper">
      <table className="applications-table">
        <thead>
          <tr>
            <th>Unternehmen</th>
            <th>Position</th>
            <th>Standort</th>
            <th>Bewerbungsdatum</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {applications.map((application) => (
            <tr key={application.id}>
              <td>{application.company}</td>
              <td>{application.position}</td>
              <td>{application.location ?? '-'}</td>
              <td>
                {application.appliedAt
                  ? new Date(application.appliedAt).toLocaleDateString('de-DE')
                  : '-'}
              </td>
              <td>
                <span className={`status-badge status-${application.status.toLowerCase()}`}>
                  {statusLabels[application.status]}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ApplicationsTable;
