const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

const randomNumber = () => {
  const rand = Math.floor(Math.random() * 11) + 1;
  return rand;
};


app.post("/check", (req, res) => {
  console.log("Request received:", req.body);
  let {p1Score, deskScore} = req.body;

  // Ajouter un nombre aléatoire seulement si le joueur n'a pas dépassé 21
  if (p1Score < 21 && deskScore < 21) {
    p1Score = p1Score + randomNumber();
    deskScore = deskScore + randomNumber();
  }

  const result = { p1Score, deskScore };
  
  // Vérifier les conditions de victoire
  if (p1Score > 21 && deskScore > 21) {
    result.message = "Égalité! Les deux ont dépassé 21!";
  } else if (p1Score > 21) {
    result.message = "Le robot gagne! Le joueur a dépassé 21!";
  } else if (deskScore > 21) {
    result.message = "Le joueur gagne! Le robot a dépassé 21!";
  } else if (p1Score === 21 && deskScore !== 21) {
    result.message = "Le joueur gagne! Blackjack!";
  } else if (deskScore === 21 && p1Score !== 21) {
    result.message = "Le robot gagne! Blackjack!";
  } else if (p1Score === deskScore) {
    result.message = "Égalité!";
  } else if (p1Score > deskScore) {
    result.message = "Le joueur gagne!";  
  } else {
    result.message = "Le robot gagne!";
  }
  return res.json(result);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
