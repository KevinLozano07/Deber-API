const express = require('express');
const router = express.Router();
const repo = require('../data/TareasRepo');

/**
 * @swagger
 * /tareas:
 *   get:
 *     summary: Obtener todas las tareas
 *     responses:
 *       200:
 *         description: Lista de tareas
 */
router.get('/', (req, res) => {
  res.json(repo.obtenerTodas());
});

/**
 * @swagger
 * /tareas/{id}:
 *   get:
 *     summary: Obtener una tarea por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tarea encontrada
 *       404:
 *         description: Tarea no encontrada
 */
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const tarea = repo.consultarPorId(id);
  if (!tarea) return res.status(404).send(`Tarea de id ${id} no existe`);
  res.json(tarea);
});

/**
 * @swagger
 * /tareas:
 *   post:
 *     summary: Crear una nueva tarea
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               descripcion:
 *                 type: string
 *     responses:
 *       201:
 *         description: Tarea creada
 */
router.post('/', (req, res) => {
  const nuevaTarea = {
    nombre: req.body.nombre,
    descripcion: req.body.descripcion,
    fecha: new Date(),
    estaCompleta: false
  };
  const tareas = repo.crearTarea(nuevaTarea);
  res.status(201).json(tareas);
});

/**
 * @swagger
 * /tareas/{id}:
 *   put:
 *     summary: Actualizar una tarea existente
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               descripcion:
 *                 type: string
 *               estaCompleta:
 *                 type: boolean
 *     responses:
 *       202:
 *         description: Tarea actualizada
 *       404:
 *         description: Tarea no encontrada
 */
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const tareaExistente = repo.consultarPorId(id);
  if (!tareaExistente) return res.status(404).send(`Tarea de id ${id} no existe`);

  const tareas = repo.actualizarTarea(id, req.body);
  res.status(202).json(tareas);
});

/**
 * @swagger
 * /tareas/{id}:
 *   delete:
 *     summary: Eliminar una tarea por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tarea eliminada
 *       404:
 *         description: Tarea no encontrada
 */
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const tareaExistente = repo.consultarPorId(id);
  if (!tareaExistente) return res.status(404).send(`Tarea de id ${id} no existe`);

  const tareas = repo.eliminarTarea(id);
  res.status(200).json(tareas);
});

module.exports = router;