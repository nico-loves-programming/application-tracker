export type ApplicationStatus =
  'PLANNED' | 'APPLIED' | 'INTERVIEW' | 'OFFER' | 'REJECTED' | 'WITHDRAW';

export interface Application {
  id: string;
  company: string;
  position: string;
  jobUrl: string | null;
  location: string | null;
  appliedAt: string | null;
  notes: string | null;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
}
