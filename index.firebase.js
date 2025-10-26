const functions = require("firebase-functions");
const fetch = require("node-fetch");

// Fonction exécutée quand une nouvelle réservation est ajoutée dans Firestore
exports.sendReservationSMS = functions.firestore
  .document("reservations/{reservationId}")
  .onCreate(async (snap, context) => {
    const data = snap.data();

    // Personnalise le message envoyé
    const message = `Nouvelle réservation : ${data.nom} pour le ${data.date}`;

    try {
      const response = await fetch("https://textbelt.com/text", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          phone: "+33781241620", // remplace par ton numéro, format +33...
          message: message,
          key: "textbelt", // clé gratuite (1 SMS par jour)
        }),
      });

      const result = await response.json();

      if (result.success) {
        console.log("✅ SMS envoyé avec succès !");
      } else {
        console.error("⚠️ Échec de l'envoi du SMS :", result);
      }
    } catch (error) {
      console.error("❌ Erreur d'envoi du SMS :", error);
    }
  });
