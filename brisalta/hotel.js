/* The hotel. For another hotel, change this file, the photo and the knowledge base. */
window.HOTEL = {
  name: "Hotel Brisalta",
  town: "Puerto Claro",
  photo: "img/lobby.jpg",
  agentId: "agent_8301mb0j9x3xe7macs9kw1kyxrgv", // ElevenLabs agent
  timeZone: "Europe/Madrid",
  // Fixed answers shown without using the AI. Keep them equal to the knowledge base.
  info: {
    es: [
      ["wifi", "Wi-Fi", "Gratis en todo el hotel. Red: Brisalta-Guest. La contraseña está en la tarjeta de su habitación."],
      ["cup", "Desayuno", "Bufé de 07:30 a 10:30, fines de semana hasta las 11:00, en el Restaurante Marea, planta baja."],
      ["clock", "Entrada y salida", "Entrada desde las 15:00 y salida hasta las 12:00. La salida tardía la confirma recepción."],
      ["pool", "Piscina, spa y gimnasio", "Piscina de 09:00 a 20:00, planta 4. Spa de 10:00 a 20:00, con reserva. Gimnasio de 06:00 a 23:00. Spa y gimnasio, planta -1."],
      ["pin", "Cerca del hotel", "Playa del Faro, a 3 minutos a pie. Puerto viejo, a 10 minutos. Mercado de Puerto Claro, a 12 minutos, de lunes a sábado de 08:00 a 14:00."]
    ],
    en: [
      ["wifi", "Wi-Fi", "Free in the whole hotel. Network: Brisalta-Guest. The password is on the card in your room."],
      ["cup", "Breakfast", "Buffet from 07:30 to 10:30, until 11:00 at weekends, in Restaurante Marea on the ground floor."],
      ["clock", "Check-in and check-out", "Check-in from 15:00 and check-out until 12:00. Reception confirms any late check-out."],
      ["pool", "Pool, spa and gym", "Pool 09:00 to 20:00, 4th floor. Spa 10:00 to 20:00, booking required. Gym 06:00 to 23:00. Spa and gym are on floor -1."],
      ["pin", "Near the hotel", "Playa del Faro beach, 3 minutes on foot. Old harbour, 10 minutes. Puerto Claro market, 12 minutes, Monday to Saturday 08:00 to 14:00."]
    ],
    fr: [
      ["wifi", "Wi-Fi", "Gratuit dans tout l’hôtel. Réseau : Brisalta-Guest. Le mot de passe est sur la carte dans votre chambre."],
      ["cup", "Petit-déjeuner", "Buffet de 07:30 à 10:30, jusqu’à 11:00 le week-end, au Restaurante Marea, au rez-de-chaussée."],
      ["clock", "Arrivée et départ", "Arrivée à partir de 15:00 et départ jusqu’à 12:00. La réception confirme tout départ tardif."],
      ["pool", "Piscine, spa et sport", "Piscine de 09:00 à 20:00, 4e étage. Spa de 10:00 à 20:00, sur réservation. Salle de sport de 06:00 à 23:00. Spa et salle de sport au niveau -1."],
      ["pin", "Près de l’hôtel", "Plage Playa del Faro, à 3 minutes à pied. Vieux port, à 10 minutes. Marché de Puerto Claro, à 12 minutes, du lundi au samedi de 08:00 à 14:00."]
    ]
  },
  offer: {
    es: ["Cena al atardecer", "Tres platos y una copa de vino, 32 € por persona. De domingo a jueves, de 19:30 a 20:30.", "Quiero reservar la cena al atardecer."],
    en: ["Sunset dinner", "Three courses and a glass of wine, €32 per person. Sunday to Thursday, 19:30 to 20:30.", "I would like to book the sunset dinner."],
    fr: ["Dîner au coucher du soleil", "Trois plats et un verre de vin, 32 € par personne. Du dimanche au jeudi, de 19:30 à 20:30.", "Je voudrais réserver le dîner au coucher du soleil."]
  }
};
