window.TEXTS = {
  es: {
    lang: "Español", welcome: "Bienvenido", ask: "¿Qué necesita?", hint: "Escríbalo o dígalo. Le atendemos a cualquier hora.",
    actions: [["bed", "Pedir algo para la habitación", "Necesito algo para la habitación."], ["dish", "Pedir comida", "Quiero pedir comida a la habitación."], ["table", "Reservar mesa", "Quiero reservar una mesa en el restaurante."], ["car", "Traslado o taxi", "Necesito un traslado al aeropuerto."]],
    info: "Información del hotel", offer: "Esta semana", book: "Reservar",
    placeholder: "Escriba su mensaje", send: "Enviar", talk: "Hablar", back: "Volver", change: "Cambiar idioma",
    title: "Recepcionista virtual", sub: "Asistente de IA. Recepción confirma cada solicitud.",
    hello: "Hola, soy el recepcionista virtual. ¿En qué puedo ayudarle?",
    connecting: "Conectando", listening: "Le escucho", speaking: "Hablando", hang: "Terminar", window: "Le escucho. Se cierra si no habla", ended: "Conversación de voz terminada. Pulse el micrófono para volver a hablar.",
    sent: "Enviado a recepción", confirmed: "Recepción ha confirmado su solicitud", declined: "Recepción no puede ofrecerlo tal como lo ha pedido. Puede proponer otra opción aquí o marcar el 0.", attended: "Recepción ha visto su aviso y se ocupa de ello",
    error: "El recepcionista virtual no está disponible ahora. Marque el 0 para hablar con recepción.", mic: "No hay acceso al micrófono. Permítalo en el navegador o escriba su mensaje."
  },
  en: {
    lang: "English", welcome: "Welcome", ask: "What do you need?", hint: "Type it or say it. We are here at any hour.",
    actions: [["bed", "Something for the room", "I need something for my room."], ["dish", "Order food", "I would like to order food to my room."], ["table", "Book a table", "I would like to book a table at the restaurant."], ["car", "Transfer or taxi", "I need a transfer to the airport."]],
    info: "Hotel information", offer: "This week", book: "Book",
    placeholder: "Type your message", send: "Send", talk: "Talk", back: "Back", change: "Change language",
    title: "Virtual receptionist", sub: "AI assistant. Reception confirms every request.",
    hello: "Hello, I am the virtual receptionist. How can I help you?",
    connecting: "Connecting", listening: "Listening", speaking: "Speaking", hang: "End", window: "Listening. Closes if you stay silent", ended: "Voice conversation ended. Tap the microphone to talk again.",
    sent: "Sent to reception", confirmed: "Reception has confirmed your request", declined: "Reception cannot offer this as requested. You can suggest another option here or dial 0.", attended: "Reception has seen your message and is dealing with it",
    error: "The virtual receptionist is not available right now. Please dial 0 for reception.", mic: "There is no access to the microphone. Allow it in the browser or type your message."
  },
  fr: {
    lang: "Français", welcome: "Bienvenue", ask: "De quoi avez-vous besoin ?", hint: "Écrivez ou parlez. Nous vous répondons à toute heure.",
    actions: [["bed", "Quelque chose pour la chambre", "J’ai besoin de quelque chose pour ma chambre."], ["dish", "Commander à manger", "Je voudrais commander à manger dans ma chambre."], ["table", "Réserver une table", "Je voudrais réserver une table au restaurant."], ["car", "Transfert ou taxi", "J’ai besoin d’un transfert à l’aéroport."]],
    info: "Informations sur l’hôtel", offer: "Cette semaine", book: "Réserver",
    placeholder: "Écrivez votre message", send: "Envoyer", talk: "Parler", back: "Retour", change: "Changer de langue",
    title: "Réceptionniste virtuel", sub: "Assistant IA. La réception confirme chaque demande.",
    hello: "Bonjour, je suis le réceptionniste virtuel. Comment puis-je vous aider ?",
    connecting: "Connexion", listening: "Je vous écoute", speaking: "Je parle", hang: "Terminer", window: "Je vous écoute. Se ferme sans réponse", ended: "Conversation vocale terminée. Touchez le micro pour parler à nouveau.",
    sent: "Transmis à la réception", confirmed: "La réception a confirmé votre demande", declined: "La réception ne peut pas le proposer tel quel. Vous pouvez suggérer une autre option ici ou composer le 0.", attended: "La réception a vu votre message et s’en occupe",
    error: "Le réceptionniste virtuel n’est pas disponible pour le moment. Composez le 0 pour joindre la réception.", mic: "Le micro n’est pas accessible. Autorisez-le dans le navigateur ou écrivez votre message."
  }
};
window.DESK = {
  es: {
    guest: "Huésped", desk: "Recepción", title: "Recepción", guestLine: "Lo que ve el huésped en su móvil", line: "Lo que recibe el hotel en su ordenador", reset: "Empezar de nuevo",
    pending: "Por atender", urgent: "Urgentes", done: "Resueltas", room: "Habitación", example: "Ejemplo", isUrgent: "Urgente",
    confirm: "Confirmar", decline: "No disponible", attend: "Me ocupo", s_confirmed: "Confirmada", s_declined: "No disponible", s_attended: "En manos del equipo", unanswered: "Sin respuesta en la información del hotel", note: "Hotel inventado. No escribas datos personales reales.",
    langs: { es: "Español", en: "Inglés", fr: "Francés", other: "Otro idioma" },
    types: { restaurant: "Restaurante", spa: "Spa", transfer: "Traslado", room_service: "Comida a la habitación", housekeeping: "Limpieza y habitación", maintenance: "Avería", checkout: "Entrada o salida", complaint: "Queja", emergency: "Emergencia", person: "Quiere hablar con una persona", other: "Otra solicitud" },
    samples: [["transfer", "305", "fr", "Traslado al aeropuerto a las 06:00", "Dos personas, tres maletas. Un coche, precio orientativo 35 euros.", "NORMAL"], ["housekeeping", "112", "en", "Una almohada extra, firme", "Para esta noche, antes de las 22:00.", "NORMAL", "confirmed"]]
  },
  en: {
    guest: "Guest", desk: "Reception", title: "Reception", guestLine: "What the guest sees on their phone", line: "What the hotel receives on its computer", reset: "Start again",
    pending: "To handle", urgent: "Urgent", done: "Resolved", room: "Room", example: "Example", isUrgent: "Urgent",
    confirm: "Confirm", decline: "Not available", attend: "I’ll handle it", s_confirmed: "Confirmed", s_declined: "Not available", s_attended: "With the team", unanswered: "Not covered by the hotel information", note: "Invented hotel. Do not type real personal data.",
    langs: { es: "Spanish", en: "English", fr: "French", other: "Other language" },
    types: { restaurant: "Restaurant", spa: "Spa", transfer: "Transfer", room_service: "Room service", housekeeping: "Housekeeping", maintenance: "Repair", checkout: "Check-in or check-out", complaint: "Complaint", emergency: "Emergency", person: "Wants to speak to a person", other: "Other request" },
    samples: [["transfer", "305", "fr", "Airport transfer at 06:00", "Two people, three suitcases. One car, indicative price 35 euros.", "NORMAL"], ["housekeeping", "112", "en", "One extra pillow, firm", "For tonight, before 22:00.", "NORMAL", "confirmed"]]
  },
  fr: {
    guest: "Client", desk: "Réception", title: "Réception", guestLine: "Ce que le client voit sur son téléphone", line: "Ce que l’hôtel reçoit sur son ordinateur", reset: "Recommencer",
    pending: "À traiter", urgent: "Urgentes", done: "Traitées", room: "Chambre", example: "Exemple", isUrgent: "Urgent",
    confirm: "Confirmer", decline: "Indisponible", attend: "Je m’en occupe", s_confirmed: "Confirmée", s_declined: "Indisponible", s_attended: "Prise en charge", unanswered: "Absent des informations de l’hôtel", note: "Hôtel fictif. N’écrivez pas de vraies données personnelles.",
    langs: { es: "Espagnol", en: "Anglais", fr: "Français", other: "Autre langue" },
    types: { restaurant: "Restaurant", spa: "Spa", transfer: "Transfert", room_service: "Repas en chambre", housekeeping: "Ménage et chambre", maintenance: "Panne", checkout: "Arrivée ou départ", complaint: "Réclamation", emergency: "Urgence", person: "Souhaite parler à une personne", other: "Autre demande" },
    samples: [["transfer", "305", "fr", "Transfert à l’aéroport à 06:00", "Deux personnes, trois valises. Une voiture, prix indicatif 35 euros.", "NORMAL"], ["housekeeping", "112", "en", "Un oreiller supplémentaire, ferme", "Pour ce soir, avant 22:00.", "NORMAL", "confirmed"]]
  }
};
