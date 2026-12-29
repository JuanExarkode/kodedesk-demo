/* The hotel. For another hotel, change this file, the photos and the knowledge base. */
window.HOTEL = {
  name: "Hotel Brisalta",
  town: "Puerto Claro",
  photo: "img/lobby.jpg",
  agentId: "agent_8301mb0j9x3xe7macs9kw1kyxrgv", // ElevenLabs agent
  // Fixed answers shown without using the AI. Keep them equal to the knowledge base.
  // Each one: icon, title, short line, information, button, what the button says to the receptionist
  info: {
    es: [
      ["wifi", "Wi-Fi", "Cómo conectarse", ["Gratis en todo el hotel.", "Red: Brisalta-Guest", "La contraseña está en la tarjeta de su habitación."], "Necesito ayuda", "Necesito ayuda con el Wi-Fi."],
      ["table", "Desayuno y restaurante", "Horarios y mesas", ["Desayuno bufé: 07:30 a 10:30, fines de semana hasta las 11:00.", "Restaurante Marea, planta baja: comidas de 13:00 a 15:30, cenas de 19:30 a 22:30.", "Terraza Bar, planta 4: de 12:00 a 00:00."], "Reservar mesa", "Quiero reservar una mesa en el restaurante."],
      ["clock", "Entrada y salida", "Horas y equipaje", ["Entrada desde las 15:00. Salida hasta las 12:00.", "Salida tardía hasta las 14:00, precio orientativo 25 €. La confirma recepción.", "Consigna de equipaje gratis."], "Pedir salida tardía", "Quiero pedir una salida tardía."],
      ["dish", "Comida a la habitación", "Carta y pedidos", ["De 07:30 a 23:00. Suele tardar de 30 a 40 minutos, sin coste de entrega.", "Hamburguesa Brisalta 17 €. Sándwich club 14 €. Pizza margarita 13 €. Lubina a la plancha 23 €.", "Pregunte por la carta completa y las alergias."], "Pedir comida", "Quiero pedir comida a la habitación."],
      ["car", "Traslados", "Aeropuerto y taxi", ["Aeropuerto: todos los días, con 6 horas de antelación. Unos 30 minutos.", "Coche hasta 3 personas, 35 €. Furgoneta hasta 7, 55 €. Precios orientativos.", "Taxi: suele llegar en 10 minutos."], "Pedir traslado", "Necesito un traslado al aeropuerto."],
      ["pool", "Piscina, spa y gimnasio", "Horarios y reservas", ["Piscina en la azotea, planta 4: de 09:00 a 20:00.", "Spa Sal, planta -1: de 10:00 a 20:00, con reserva. Masaje relajante de 50 minutos, 65 €.", "Gimnasio, planta -1: de 06:00 a 23:00."], "Reservar en el spa", "Quiero reservar un tratamiento en el spa."],
      ["bed", "Limpieza y averías", "Avise a recepción", ["Limpieza diaria de 09:00 a 14:00.", "Gratis si lo pide: toallas, almohadas, mantas, artículos de baño, plancha y cargador.", "Díganos si algo no funciona."], "Pedir algo", "Necesito algo para la habitación."],
      ["pin", "Cerca del hotel", "Qué visitar", ["Playa del Faro, a 3 minutos a pie.", "Puerto viejo, con restaurantes de marisco, a 10 minutos.", "Mercado de Puerto Claro, a 12 minutos, de lunes a sábado de 08:00 a 14:00.", "Camino del faro, 4 km fáciles con vistas al mar."], "Pedir consejo", "¿Qué me recomienda visitar cerca del hotel?"]
    ],
    en: [
      ["wifi", "Wi-Fi", "How to connect", ["Free in the whole hotel.", "Network: Brisalta-Guest", "The password is on the card in your room."], "I need help", "I need help with the Wi-Fi."],
      ["table", "Breakfast & restaurant", "Hours and tables", ["Breakfast buffet: 07:30 to 10:30, until 11:00 at weekends.", "Restaurante Marea, ground floor: lunch 13:00 to 15:30, dinner 19:30 to 22:30.", "Terraza Bar, 4th floor: 12:00 to 00:00."], "Book a table", "I would like to book a table at the restaurant."],
      ["clock", "Check-in & check-out", "Times and luggage", ["Check-in from 15:00. Check-out until 12:00.", "Late check-out until 14:00, indicative price €25. Reception confirms.", "Free luggage storage."], "Ask for late check-out", "I would like to ask for a late check-out."],
      ["dish", "Room service", "Menu and orders", ["07:30 to 23:00. Usually 30 to 40 minutes, no delivery charge.", "Brisalta burger €17. Club sandwich €14. Margherita pizza €13. Grilled sea bass €23.", "Ask about the full menu and allergies."], "Order food", "I would like to order food to my room."],
      ["car", "Transfers", "Airport and taxi", ["Airport: every day, booked 6 hours ahead. About 30 minutes.", "Car for up to 3 people, €35. Van for up to 7, €55. Indicative prices.", "Taxi: usually arrives in 10 minutes."], "Request a transfer", "I need a transfer to the airport."],
      ["pool", "Pool, spa & gym", "Hours and bookings", ["Rooftop pool, 4th floor: 09:00 to 20:00.", "Spa Sal, floor -1: 10:00 to 20:00, booking required. Relaxing massage, 50 minutes, €65.", "Gym, floor -1: 06:00 to 23:00."], "Book the spa", "I would like to book a spa treatment."],
      ["bed", "Cleaning & repairs", "Tell reception", ["Daily cleaning 09:00 to 14:00.", "Free on request: towels, pillows, blankets, toiletries, iron and charger.", "Tell us if something is not working."], "Ask for something", "I need something for my room."],
      ["pin", "Near the hotel", "What to visit", ["Playa del Faro beach, 3 minutes on foot.", "Old harbour, with seafood restaurants, 10 minutes.", "Puerto Claro market, 12 minutes, Monday to Saturday 08:00 to 14:00.", "Lighthouse path, an easy 4 km walk with sea views."], "Ask for advice", "What do you recommend visiting near the hotel?"]
    ],
    fr: [
      ["wifi", "Wi-Fi", "Comment se connecter", ["Gratuit dans tout l’hôtel.", "Réseau : Brisalta-Guest", "Le mot de passe est sur la carte dans votre chambre."], "J’ai besoin d’aide", "J’ai besoin d’aide avec le Wi-Fi."],
      ["table", "Petit-déjeuner et restaurant", "Horaires et tables", ["Petit-déjeuner buffet : 07:30 à 10:30, jusqu’à 11:00 le week-end.", "Restaurante Marea, rez-de-chaussée : déjeuner de 13:00 à 15:30, dîner de 19:30 à 22:30.", "Terraza Bar, 4e étage : de 12:00 à 00:00."], "Réserver une table", "Je voudrais réserver une table au restaurant."],
      ["clock", "Arrivée et départ", "Heures et bagages", ["Arrivée à partir de 15:00. Départ jusqu’à 12:00.", "Départ tardif jusqu’à 14:00, prix indicatif 25 €. La réception confirme.", "Consigne à bagages gratuite."], "Demander un départ tardif", "Je voudrais demander un départ tardif."],
      ["dish", "Repas en chambre", "Carte et commandes", ["De 07:30 à 23:00. En général 30 à 40 minutes, livraison gratuite.", "Burger Brisalta 17 €. Club sandwich 14 €. Pizza margherita 13 €. Bar grillé 23 €.", "Demandez la carte complète et signalez vos allergies."], "Commander", "Je voudrais commander à manger dans ma chambre."],
      ["car", "Transferts", "Aéroport et taxi", ["Aéroport : tous les jours, à réserver 6 heures avant. Environ 30 minutes.", "Voiture jusqu’à 3 personnes, 35 €. Van jusqu’à 7, 55 €. Prix indicatifs.", "Taxi : arrive en général en 10 minutes."], "Demander un transfert", "J’ai besoin d’un transfert à l’aéroport."],
      ["pool", "Piscine, spa et sport", "Horaires et réservations", ["Piscine sur le toit, 4e étage : de 09:00 à 20:00.", "Spa Sal, niveau -1 : de 10:00 à 20:00, sur réservation. Massage relaxant de 50 minutes, 65 €.", "Salle de sport, niveau -1 : de 06:00 à 23:00."], "Réserver au spa", "Je voudrais réserver un soin au spa."],
      ["bed", "Ménage et pannes", "Prévenir la réception", ["Ménage tous les jours de 09:00 à 14:00.", "Gratuit sur demande : serviettes, oreillers, couvertures, articles de toilette, fer et chargeur.", "Dites-nous si quelque chose ne fonctionne pas."], "Demander quelque chose", "J’ai besoin de quelque chose pour ma chambre."],
      ["pin", "Près de l’hôtel", "À visiter", ["Plage Playa del Faro, à 3 minutes à pied.", "Vieux port et ses restaurants de fruits de mer, à 10 minutes.", "Marché de Puerto Claro, à 12 minutes, du lundi au samedi de 08:00 à 14:00.", "Sentier du phare, 4 km faciles avec vue sur la mer."], "Demander conseil", "Que me recommandez-vous de visiter près de l’hôtel ?"]
    ]
  },
  // Each offer: photo, title, text, what the button says to the receptionist
  offers: {
    es: [["img/offer-dinner.jpg", "Cena al atardecer", "Tres platos y una copa de vino, 32 € por persona. De domingo a jueves, de 19:30 a 20:30.", "Quiero reservar la cena al atardecer."], ["img/offer-spa.jpg", "15 % menos en masajes", "Masajes de 50 minutos en Spa Sal, de lunes a jueves, de 10:00 a 13:00.", "Quiero reservar un masaje con la oferta del 15 %."]],
    en: [["img/offer-dinner.jpg", "Sunset dinner", "Three courses and a glass of wine, €32 per person. Sunday to Thursday, 19:30 to 20:30.", "I would like to book the sunset dinner."], ["img/offer-spa.jpg", "15% off massages", "50-minute massages at Spa Sal, Monday to Thursday, 10:00 to 13:00.", "I would like to book a massage with the 15% offer."]],
    fr: [["img/offer-dinner.jpg", "Dîner au coucher du soleil", "Trois plats et un verre de vin, 32 € par personne. Du dimanche au jeudi, de 19:30 à 20:30.", "Je voudrais réserver le dîner au coucher du soleil."], ["img/offer-spa.jpg", "15 % de réduction sur les massages", "Massages de 50 minutes au Spa Sal, du lundi au jeudi, de 10:00 à 13:00.", "Je voudrais réserver un massage avec l’offre de 15 %."]]
  }
};
