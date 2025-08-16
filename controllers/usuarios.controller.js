const { createClient } = require("@supabase/supabase-js");
require("dotenv").config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_API_KEY
);

const logearse = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("Usuarios")
      .select("*")
      .eq("email", req.body.email)
      .eq("password", req.body.password);

    if (error) {
      console.error("Error al obtener usuario", error);
      return res
        .status(500)
        .json({ error: "Error al consultar la base de datos" });
    }

    if (data.length === 0) {
      return res.status(401).json({ error: "Usuario o contraseña incorrecto" });
    }

    const user = data[0];

    if (req.body.password !== user.password) {
      return res.status(401).json({ error: "Contraseña incorrecta" });
    }

    const { password, ...userData } = user;
    res.json(userData);

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const obtenerUsuarios = async (req, res) => {
  try {
    const { data, error } = await supabase.from("Usuarios").select("*");

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const obtenerUsuariosId = async (req, res) => {
  try {
    const { data, error } = await supabase.from("Usuarios").select("id");

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const obtenerUsuario = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("Usuarios")
      .select("*")
      .eq("id", req.params.id);

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const agregarUsuario = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("Usuarios")
      .insert([
        {
          email: req.body.email,
          nombre: req.body.nombre,
          apellido: req.body.apellido,
          password: req.body.password,
          telefono: req.body.telefono,
          intereses: req.body.intereses,
        },
      ])
      .select();

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const eliminarUsuario = async (req, res) => {
  try {
    const { error } = await supabase
      .from("Usuarios")
      .delete()
      .eq("id", req.params.id);

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const actualizarContrasenia = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("Usuarios")
      .update({ password: req.body.password })
      .eq("id", req.params.id)
      .select();

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  obtenerUsuarios,
  obtenerUsuariosId,
  obtenerUsuario,
  agregarUsuario,
  logearse,
  eliminarUsuario,
  actualizarContrasenia,
};
