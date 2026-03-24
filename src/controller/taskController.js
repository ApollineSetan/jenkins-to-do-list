const express = require('express');
const router = express.Router();
const service = require('../service/taskService');

/**
 * @swagger
 * /tasks:
 *   get:
 *     summary: Récupérer toutes les tâches
 *     responses:
 *       200:
 *         description: Liste des tâches
 */
router.get('/', (req, res) => res.json(service.getAll()));

/**
 * @swagger
 * /tasks/{id}:
 *   get:
 *     summary: Récupérer une tâche par id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: La tâche
 *       404:
 *         description: Not found
 */
router.get('/:id', (req, res) => {
    const task = service.getById(req.params.id);
    task ? res.json(task) : res.status(404).json({ message: 'Not found' });
});

/**
 * @swagger
 * /tasks:
 *   post:
 *     summary: Créer une tâche
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               statut:
 *                 type: string
 *     responses:
 *       201:
 *         description: Tâche créée
 */
router.post('/', (req, res) => {
    const { name, statut } = req.body;
    res.status(201).json(service.create(name, statut));
});

/**
 * @swagger
 * /tasks/{id}:
 *   put:
 *     summary: Modifier une tâche
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               statut:
 *                 type: string
 *     responses:
 *       200:
 *         description: Tâche modifiée
 */
router.put('/:id', (req, res) => {
    const { name, statut } = req.body;
    const updated = service.update(req.params.id, name, statut);
    updated ? res.json(updated) : res.status(404).json({ message: 'Not found' });
});

/**
 * @swagger
 * /tasks/{id}:
 *   delete:
 *     summary: Supprimer une tâche
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Tâche supprimée
 */
router.delete('/:id', (req, res) => {
    service.remove(req.params.id);
    res.status(204).send();
});

module.exports = router;