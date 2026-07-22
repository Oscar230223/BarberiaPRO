const Usuario = require("../models/Usuario");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generarToken = (id) => {
  return jwt.sign(
    {
      id,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

// =====================
// REGISTRO
// =====================

const registrar = async (req, res) => {
  try {
    const { nombre, apellido, telefono, correo, password } = req.body;

    const existe = await Usuario.findOne({ correo });

    if (existe) {
      return res.status(400).json({
        ok: false,
        mensaje: "El correo ya está registrado",
      });
    }

    const salt = await bcrypt.genSalt(10);

    const passwordHash = await bcrypt.hash(password, salt);

    const usuario = await Usuario.create({
      nombre,
      apellido,
      telefono,
      correo,
      password: passwordHash,
    });

    res.status(201).json({
      ok: true,
      mensaje: "Usuario registrado",
      token: generarToken(usuario._id),
      usuario,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      ok: false,
      mensaje: "Error del servidor",
    });
  }
};

// =====================
// LOGIN
// =====================

const login = async (req, res) => {
  try {
    const { correo, password } = req.body;

    const usuario = await Usuario.findOne({ correo });

    if (!usuario) {
      return res.status(400).json({
        ok: false,
        mensaje: "Correo o contraseña incorrectos",
      });
    }

    const valido = await bcrypt.compare(password, usuario.password);

    if (!valido) {
      return res.status(400).json({
        ok: false,
        mensaje: "Correo o contraseña incorrectos",
      });
    }

    res.json({
      ok: true,
      token: generarToken(usuario._id),
      usuario,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      ok: false,
      mensaje: "Error del servidor",
    });
  }
};

module.exports = {
  registrar,
  login,
};