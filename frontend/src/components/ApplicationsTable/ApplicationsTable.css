import type {Application} from "../types/application.ts";
interface ApplicationTableProps {
    applications: Application[];
}

function ApplicationsTable({ applications }: ApplicationTableProps) {
    return(
        <table>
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
                            {application.appliedAt ? new Date(application.appliedAt).toLocaleDateString('de-DE')
                            : '-'}
                        </td>
                        <td>{application.status}</td>
                    </tr>
            ))}
            </tbody>
        </table>
    );
}

export default ApplicationsTable;