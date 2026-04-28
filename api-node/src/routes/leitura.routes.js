const express = require("express");
const router = express.Router();
const leituraController = require("../controllers/leitura.controller");

router.post("/", leituraController.criar);
router.get("/", leituraController.listar);

module.exports = router;