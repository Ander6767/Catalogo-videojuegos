const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Conexión MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB conectado"))
.catch(err => console.log(err));

// Esquema
const VideojuegoSchema = new mongoose.Schema({
    nombreJuego: String,
    creador: String,
    precio: Number
});

const Videojuego = mongoose.model(
    "Videojuego",
    VideojuegoSchema
);

// Obtener todos
app.get("/videojuegos", async (req,res) => {
    const videojuegos = await Videojuego.find();
    res.json(videojuegos);
});

// Guardar
app.post("/videojuegos", async (req,res) => {

    const nuevoVideojuego =
    new Videojuego(req.body);

    await nuevoVideojuego.save();

    res.json({
        mensaje:"Videojuego guardado",
        nuevoVideojuego
    });
});

// Editar
app.put("/videojuegos/:id", async (req,res) => {

    const videojuegoActualizado =
    await Videojuego.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new:true }
    );

    res.json(videojuegoActualizado);
});

// Eliminar
app.delete("/videojuegos/:id", async (req,res) => {

    await Videojuego.findByIdAndDelete(
        req.params.id
    );

    res.json({
        mensaje:"Videojuego eliminado"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(
        `Servidor ejecutándose en puerto ${PORT}`
    );
});