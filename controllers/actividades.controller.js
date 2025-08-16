const { createClient } = require("@supabase/supabase-js");
require("dotenv").config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_API_KEY
);

const obtenerActividades = async (req, res) => {
  try {
    const { data, error } = await supabase.from("Actividades").select("*");

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const nuevaActividad = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("Actividades")
      .insert([
        {
          anfitrion_id: req.params.id,
          titulo: req.body.titulo,
          descripcion: req.body.descripcion,
          categoria: req.body.categoria,
          latitud: req.body.latitud,
          longitud: req.body.longitud,
          precio: req.body.precio,
          capacidad: req.body.capacidad,
          fecha_inicio: req.body.fecha_inicio,
          fecha_fin: req.body.fecha_fin,
          hora_inicio: req.body.hora_inicio,
          hora_fin: req.body.hora_fin,
        },
      ])
      .select();

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { obtenerActividades, nuevaActividad };
