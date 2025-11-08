import { Router } from 'express';
import { Vehiculo11Controller as C } from '../controllers/vehiculo11.controller.js';

const router = Router();

// Mostrar listado
router.get('/', C.index);

// Crear
router.get('/nuevo', C.newForm);
router.post('/', C.create);

// Mostrar detalle
router.get('/:id', C.show);

// Editar
router.get('/:id/editar', C.editForm);
router.put('/:id', C.update);

// Eliminar
router.delete('/:id', C.remove);

export default router;
