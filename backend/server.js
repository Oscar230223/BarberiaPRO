require("dotenv").config();

const app = require("./app");

const conectarDB = require("./config/database");

const PORT = process.env.PORT || 5000;

conectarDB();

app.listen(PORT,()=>{

    console.log(`Servidor iniciado en puerto ${PORT}`);

});