import { describe, it, after } from 'node:test';
import assert from 'node:assert/strict';
import app from './app.js';
import { prisma } from './lib/prisma.js';

describe('Application Tracker API', () => {
  it('should return 200 for the health endpoint', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/health',
    });

    const body = response.json();

    assert.equal(response.statusCode, 200);
    assert.equal(body.status, 'ok');
    assert.equal(body.message, 'backend is running');
  });

  it('should create an application', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/applications',
      payload: {
        company: 'Test GmbH',
        position: 'Junior Developer',
        location: 'Halle',
        status: 'APPLIED',
      },
    });

    const body = response.json();

    assert.equal(response.statusCode, 201);
    assert.equal(body.company, 'Test GmbH');
    assert.equal(body.position, 'Junior Developer');
    assert.equal(body.status, 'APPLIED');
    assert.ok(body.id);

    await prisma.application.delete({
      where: { id: body.id },
    });
  });

  it('should reject an application without a company', async () => {
    const response = await app.inject({
      method: 'POST',
      url: '/applications',
      payload: {
        company: '',
        position: 'Junior Developer',
      },
    });

    const body = response.json();

    assert.equal(response.statusCode, 400);
    assert.equal(body.error, 'Invalid application data');
  });

  it('should return all applications', async () => {
    const application = await prisma.application.create({
      data: {
        company: 'GET Test GmbH',
        position: 'Backend Developer',
      },
    });

    const response = await app.inject({
      method: 'GET',
      url: '/applications',
    });

    const body = response.json();

    assert.equal(response.statusCode, 200);
    assert.ok(Array.isArray(body));
    assert.ok(body.some((item: { id: string }) => item.id === application.id));

    await prisma.application.delete({
      where: { id: application.id },
    });
  });

  it('should return an application by id', async () => {
    const application = await prisma.application.create({
      data: {
        company: 'Single GET Test GmbH',
        position: 'Frontend Developer',
      },
    });

    const response = await app.inject({
      method: 'GET',
      url: `/applications/${application.id}`,
    });

    const body = response.json();

    assert.equal(response.statusCode, 200);
    assert.equal(body.id, application.id);
    assert.equal(body.company, 'Single GET Test GmbH');
    assert.equal(body.position, 'Frontend Developer');

    await prisma.application.delete({
      where: { id: application.id },
    });
  });

  it('should reject an invalid application id', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/applications/invalid-id',
    });

    assert.equal(response.statusCode, 400);
  });

  it('should return 404 for a non existing application', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/applications/00000000-0000-4000-8000-000000000000',
    });

    assert.equal(response.statusCode, 404);
  });

  it('should update an application', async () => {
    const application = await prisma.application.create({
      data: {
        company: 'Update Test GmbH',
        position: 'Junior Developer',
      },
    });

    const response = await app.inject({
      method: 'PATCH',
      url: `/applications/${application.id}`,
      payload: {
        position: 'Senior Developer',
      },
    });

    const body = response.json();

    assert.equal(response.statusCode, 200);
    assert.equal(body.id, application.id);
    assert.equal(body.company, 'Update Test GmbH');
    assert.equal(body.position, 'Senior Developer');

    await prisma.application.delete({
      where: { id: application.id },
    });
  });

  it('should reject an empty update request', async () => {
    const application = await prisma.application.create({
      data: {
        company: 'Empty Update GmbH',
        position: 'Developer',
      },
    });

    const response = await app.inject({
      method: 'PATCH',
      url: `/applications/${application.id}`,
      payload: {},
    });

    assert.equal(response.statusCode, 400);

    await prisma.application.delete({
      where: { id: application.id },
    });
  });

  it('should return 404 when updating a non existing application', async () => {
    const response = await app.inject({
      method: 'PATCH',
      url: '/applications/00000000-0000-4000-8000-000000000000',
      payload: {
        position: 'Senior Developer',
      },
    });

    assert.equal(response.statusCode, 404);
  });

  it('should delete an application', async () => {
    const application = await prisma.application.create({
      data: {
        company: 'Delete Test GmbH',
        position: 'Backend Developer',
      },
    });

    const response = await app.inject({
      method: 'DELETE',
      url: `/applications/${application.id}`,
    });

    assert.equal(response.statusCode, 204);

    const deletedApplication = await prisma.application.findUnique({
      where: { id: application.id },
    });

    assert.equal(deletedApplication, null);
  });

  it('should return 404 when deleting a non existing application', async () => {
    const response = await app.inject({
      method: 'DELETE',
      url: '/applications/00000000-0000-4000-8000-000000000000',
    });

    assert.equal(response.statusCode, 404);
  });
});

after(async () => {
  await app.close();
  await prisma.$disconnect();
});
