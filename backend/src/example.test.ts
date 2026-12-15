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
});

after(async () => {
  await app.close();
  await prisma.$disconnect();
});
