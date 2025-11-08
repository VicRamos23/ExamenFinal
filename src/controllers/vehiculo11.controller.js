import { Vehiculo11Model } from '../models/vehiculo11.js';

export const Vehiculo11Controller = {
  // Listar
  async index(req, res) {
    try {
      const vehiculos = await Vehiculo11Model.findAll();
      res.render('index11', { vehiculos });
    } catch (err) {
      res.status(500).send('Error al listar: ' + err.message);
    }
  },

  // Form crear
  newForm(req, res) {
    res.render('vehiculo11', { vehiculo: null, action: '/vehiculos', method: 'POST', title: 'Nuevo Vehículo' });
  },

  // Guardar en BD
  async create(req, res) {
    try {
      const { marca, modelo, precio, cantidad } = req.body;
      await Vehiculo11Model.create({
        marca,
        modelo,
        precio: Number(precio),
        cantidad: Number(cantidad)
      });
      res.redirect('/vehiculos');
    } catch (err) {
      res.status(500).send('Error al crear: ' + err.message);
    }
  },

  // Ver detalle
  async show(req, res) {
    try {
      const vehiculo = await Vehiculo11Model.findById(req.params.id);
      if (!vehiculo) return res.status(404).send('No encontrado');
      res.render('show11', { vehiculo });
    } catch (err) {
      res.status(500).send('Error al mostrar: ' + err.message);
    }
  },

  // Form editar
  async editForm(req, res) {
    try {
      const vehiculo = await Vehiculo11Model.findById(req.params.id);
      if (!vehiculo) return res.status(404).send('No encontrado');
      res.render('vehiculo11', {
        vehiculo,
        action: `/vehiculos/${vehiculo.ID_VEHICULO_11}?_method=PUT`,
        method: 'POST',
        title: 'Editar Vehículo'
      });
    } catch (err) {
      res.status(500).send('Error al cargar edición: ' + err.message);
    }
  },

  // Modificar en BD
  async update(req, res) {
    try {
      const { marca, modelo, precio, cantidad } = req.body;
      const ok = await Vehiculo11Model.update(req.params.id, {
        marca, modelo, precio: Number(precio), cantidad: Number(cantidad)
      });
      if (!ok) return res.status(404).send('No encontrado');
      res.redirect('/vehiculos');
    } catch (err) {
      res.status(500).send('Error al actualizar: ' + err.message);
    }
  },

  // Eliminar en BD
  async remove(req, res) {
    try {
      const ok = await Vehiculo11Model.remove(req.params.id);
      if (!ok) return res.status(404).send('No encontrado');
      res.redirect('/vehiculos');
    } catch (err) {
      res.status(500).send('Error al eliminar: ' + err.message);
    }
  }
};
