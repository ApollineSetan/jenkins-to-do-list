const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '../../data/tasks.json');

const getAll = () => JSON.parse(fs.readFileSync(FILE, 'utf-8'));

const save = (tasks) => fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2));

module.exports = { getAll, save };