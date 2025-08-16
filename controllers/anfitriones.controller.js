const { createClient } = require("@supabase/supabase-js");
const { json } = require("express");
require("dotenv").config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_API_KEY
);

const obtenerAnfitriones = async (req, res) => {
  try {
    const { data, error } = await supabase.from("Anfitriones").select("*");

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const ctaPagoAnfitrion = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("Anfitriones")
      .select("cta_pago")
      .eq("id", req.params.id);

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const infoAnfitriones = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("Anfitriones")
      .select(`*, Usuarios(*)`);

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.nessage });
  }
};

const infoAnfitrion = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("Anfitriones")
      .select(`*, Usuarios(*)`)
      .eq("user_id", req.params.id);

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.nessage });
  }
};

const nuevoAnfitrion = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("Anfitriones")
      .insert([
        {
          user_id: req.params.id,
          info_pago: req.body.info_pago,
          cta_pago: req.body.cta_pago,
          verificado: req.body.verificado,
        },
      ])
      .select();

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const eliminarAnfitrion = async (req, res) => {
  try {
    const { error } = await supabase
      .from("Anfitriones")
      .delete()
      .eq("id", req.params.id);

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  obtenerAnfitriones,
  ctaPagoAnfitrion,
  infoAnfitriones,
  infoAnfitrion,
  nuevoAnfitrion,
  eliminarAnfitrion,
};
