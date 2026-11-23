import swaggerJSDoc from 'swagger-jsdoc';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Personal Finance Tracker',
            version: '1.0.0',
            description: 'API documentation for our Personal Finance Tracker backend'
        },
        servers: [
            {
                url: 'http://localhost:3000'
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            }
        },
        security: [
            {
                bearerAuth: []
            }
        ]
    },
    apis: ['./Routes/*.js'] // Where your route files live
};

export const swaggerSpec = swaggerJSDoc(options);
