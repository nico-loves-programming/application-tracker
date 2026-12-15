import Fastify from 'fastify';
import applicationsRoutes from './routes/applications.js';

const app = Fastify({
  logger: true,
});

app.get('/health', async () => {
  return {
    status: 'ok',
    message: 'backend is running',
  };
});

app.register(applicationsRoutes, {
  prefix: '/applications',
});

export default app;
