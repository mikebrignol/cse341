const swaggerAutogen = require('swagger-autogen')();

const doc = { 
    info: {
        title: 'contacts API',
        description: 'A simple API to manage contacts'
    },
    host: 'cse341-z9gc.onrender.com',
    servers: [
    {
      url: 'https://cse341-project.onrender.com'
    }
    ],
    schemes: ['http', 'https']
 };
const outputFile = './swagger_output.json';
const endpointsFiles = ['./server.js'];

swaggerAutogen(outputFile, endpointsFiles, doc);