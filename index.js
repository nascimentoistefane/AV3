const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors()); 
app.use(express.json());

const funcionarioRoutes = require("./backend/controller/funcionarioController");
app.use("/", funcionarioRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Servidor rodando na porta ${process.env.PORT}`);
});