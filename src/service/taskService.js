const repo = require('../persistence/taskRepository');
const TaskDto = require('../dto/taskDto');

const getAll = () => repo.getAll();

const getById = (id) => repo.getAll().find(t => t.id === parseInt(id));

const create = (name, statut = 'todo') => {
    const tasks = repo.getAll();
    const newTask = new TaskDto(Date.now(), name, statut);
    tasks.push(newTask);
    repo.save(tasks);
    return newTask;
};

const update = (id, name, statut) => {
    const tasks = repo.getAll();
    const index = tasks.findIndex(t => t.id === parseInt(id));
    if (index === -1) return null;
    tasks[index] = { ...tasks[index], name, statut };
    repo.save(tasks);
    return tasks[index];
};

const remove = (id) => {
    const tasks = repo.getAll();
    const filtered = tasks.filter(t => t.id !== parseInt(id));
    repo.save(filtered);
};

module.exports = { getAll, getById, create, update, remove };