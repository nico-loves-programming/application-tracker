import type { FastifyPluginAsync } from 'fastify';
import { prisma } from '../lib/prisma.js';
import {
  applicationIdSchema,
  createApplicationSchema,
  updateApplicationSchema,
} from '../schemas/applications.js';

const applicationsRoutes: FastifyPluginAsync = async (app) => {
  // create application
  app.post('/', async (request, reply) => {
    const result = createApplicationSchema.safeParse(request.body);

    if (!result.success) {
      return reply.status(400).send({
        error: 'Invalid application data',
        details: result.error.issues,
      });
    }

    try {
      const application = await prisma.application.create({
        data: result.data,
      });

      return reply.status(201).send(application);
    } catch (error) {
      app.log.error(error);
      return reply.status(500).send({
        error: 'Internal server error',
      });
    }
  });

  // get all applications
  app.get('/', async (request, reply) => {
    try {
      const applications = await prisma.application.findMany();
      return reply.status(200).send(applications);
    } catch (error) {
      app.log.error(error);
      return reply.status(500).send({
        error: 'Internal server error',
      });
    }
  });

  // get application by id
  app.get('/:id', async (request, reply) => {
    const params = applicationIdSchema.safeParse(request.params);

    if (!params.success) {
      return reply.status(400).send({
        error: 'Invalid application ID',
        details: params.error.issues,
      });
    }

    try {
      const application = await prisma.application.findUnique({
        where: { id: params.data.id },
      });

      if (!application) {
        return reply.status(404).send({
          error: 'Application not found',
        });
      }

      return reply.status(200).send(application);
    } catch (error) {
      app.log.error(error);
      return reply.status(500).send({
        error: 'Internal server error',
      });
    }
  });

  // update application
  app.patch('/:id', async (request, reply) => {
    const params = applicationIdSchema.safeParse(request.params);

    if (!params.success) {
      return reply.status(400).send({
        error: 'Invalid application ID',
        details: params.error.issues,
      });
    }

    const result = updateApplicationSchema.safeParse(request.body);

    if (!result.success) {
      return reply.status(400).send({
        error: 'Invalid application data',
        details: result.error.issues,
      });
    }

    try {
      const application = await prisma.application.update({
        where: { id: params.data.id },
        data: result.data,
      });

      return reply.status(200).send(application);
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 'P2025'
      ) {
        return reply.status(404).send({
          error: 'Application not found',
        });
      }

      app.log.error(error);
      return reply.status(500).send({
        error: 'Internal server error',
      });
    }
  });

  // delete application
  app.delete('/:id', async (request, reply) => {
    const params = applicationIdSchema.safeParse(request.params);

    if (!params.success) {
      return reply.status(400).send({
        error: 'Invalid application ID',
        details: params.error.issues,
      });
    }

    try {
      await prisma.application.delete({
        where: { id: params.data.id },
      });

      return reply.status(204).send();
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 'P2025'
      ) {
        return reply.status(404).send({
          error: 'Application not found',
        });
      }

      app.log.error(error);
      return reply.status(500).send({
        error: 'Internal server error',
      });
    }
  });
};

export default applicationsRoutes;
