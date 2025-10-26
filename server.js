import express from "express";
import fetch from "node-fetch";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());

// 🔐 optionnel : protège avec un token simple pour éviter les abus
const SECURITY_KEY = "secret123";

// ✅ Route d'accueil pour test
app.get("/", (req, res) => {
  res.send("🚀 Serveur SMS en ligne sur Render !");
});

// 🔔 Route appelée à chaque nouvelle réservation
app.post("/send-sms", async (req, res) => {
  const { key, nom, date } = req.body;

  if (key !== SECURITY_KEY) {
    return res.status(403).json({ success: false, error: "Clé invalide" });
  }

  const message = `Nouvelle réservation : ${nom} pour le ${date}`;

  try {
    const response = await fetch("https://textbelt.com/text", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        phone: "+33781241620", // ton numéro perso ici
        message,
        key: "textbelt", // clé gratuite (1 SMS/jour)
      }),
    });

    const result = await response.json();
    console.log(result);

    if (result.success) {
      res.json({ success: true, message: "SMS envoyé ✅" });
    } else {
      res.json({ success: false, message: "Échec de l'envoi", details: result });
    }
  } catch (error) {
    console.error("Erreur d'envoi :", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// 🌐 Port Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Serveur démarré sur le port ${PORT}`));
