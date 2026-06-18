import express from "express";

export const router = express.Router();

router.get("/", (req, res) => {

  const cinemas = [

    {
      id: 1,
      nome: "Cinema Center",
      local: "Centro"
    },

    {
      id: 2,
      nome: "Movie Star",
      local: "Shopping Sul"
    },

    {
      id: 3,
      nome: "Cine Premium",
      local: "Gilberto Machado"
    }

  ];

  res.json(cinemas);

});