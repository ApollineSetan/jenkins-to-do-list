const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./src/swagger');
const app = express();

app.use(express.json());
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const taskController = require('./src/controller/taskController');
app.use('/tasks', taskController);

app.listen(3000, () => console.log('API running on port 3000'));