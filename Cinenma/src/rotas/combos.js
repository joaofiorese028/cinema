import express from "express";

export const router = express.Router();

router.get("/", (req, res) => {

  const combos = [

    {
      id: 1,
      nome: "Combo Família"
    },

    {
      id: 2,
      nome: "Combo Pipoca"
    },

    {
      id: 3,
      nome: "Combo Casal"
    }

  ];

  res.json(combos);

});