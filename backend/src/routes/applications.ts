import type { FastifyPluginAsync } from 'fastify';
import { prisma } from '../lib/prisma.js';
import { createApplicationSchema } from '../schemas/applications.js';

const applicationsRoutes: FastifyPluginAsync = async (app) => {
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
};

export default applicationsRoutes;
