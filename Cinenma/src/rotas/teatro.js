import express from "express";

export const router = express.Router();

router.get("/", (req, res) => {

  const pecas = [

    {
      id: 1,
      nome: "O Fantasma da Ópera"
    },

    {
      id: 2,
      nome: "Romeu e Julieta"
    },

    {
      id: 3,
      nome: "A Bela e a Fera"
    }

  ];

  res.json(pecas);

});