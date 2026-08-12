const swaggerAutogen = require('swagger-autogen')();

const outputFile = './swagger-output.json';
const routes = ['./app.js'];

const doc = {
  info: {
    title: 'Polytechnic Library API',
    description: 'API for managing book borrowing and user accounts at the Polytechnic Library.',
  },
  host: 'localhost:3000',
  schemes: ['http'],
  securityDefinitions: {
    bearerAuth: {
      type: 'apiKey',
      name: 'Authorization',
      in: 'header',
      description: 'Enter your JWT token as: Bearer <token>',
    },
  },
};

swaggerAutogen(outputFile, routes, doc);