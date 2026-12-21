import type { Application } from '../types/application.ts';

const API_URL = '/api/applications';

export async function getApplications(): Promise<Application[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Failed to fetch applications');
  }

  return response.json() as Promise<Application[]>;
}
