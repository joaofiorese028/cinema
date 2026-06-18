import express from "express";

export const router = express.Router();

router.get("/", (req, res) => {

  const filmes = [

    {
      id: 1,
      nome: "Minecraft"
    },

    {
      id: 2,
      nome: "Mario"
    }

  ];

  res.json(filmes);

});