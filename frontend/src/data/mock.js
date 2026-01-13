// Mock data per Pizzeria Da Carlo
// Modifica facilmente questi dati per personalizzare il sito

export const pizzeriaConfig = {
  // Informazioni base
  nome: "Pizzeria Da Carlo",
  slogan: "Pizza artigianale dal forno a legna",
  logo: "https://customer-assets.emergentagent.com/job_c93a797f-a5e2-463d-9763-4619590e4707/artifacts/zao1zuvg_image.png",
  
  // Contatti
  telefono: "+39 02 1234567",
  whatsapp: "+39 333 1234567",
  email: "info@pizzeriadacarlo.it",
  
  // Indirizzo
  indirizzo: "Via Roma 123",
  citta: "Milano",
  cap: "20100",
  googleMapsUrl: "https://maps.google.com/?q=Via+Roma+123+Milano",
  
  // Orari
  orari: [
    { giorno: "Lunedì", orario: "Chiuso" },
    { giorno: "Martedì", orario: "18:00 - 23:00" },
    { giorno: "Mercoledì", orario: "18:00 - 23:00" },
    { giorno: "Giovedì", orario: "18:00 - 23:00" },
    { giorno: "Venerdì", orario: "18:00 - 24:00" },
    { giorno: "Sabato", orario: "12:00 - 15:00, 18:00 - 24:00" },
    { giorno: "Domenica", orario: "12:00 - 15:00, 18:00 - 23:00" },
  ],
  
  // Social e link
  linkPrivacy: "/privacy",
  linkCookie: "/cookie",
};

export const menuPizze = [
  {
    id: 1,
    nome: "Margherita",
    ingredienti: "Pomodoro, mozzarella, basilico",
    prezzo: 7.00,
    categoria: "classiche",
  },
  {
    id: 2,
    nome: "Marinara",
    ingredienti: "Pomodoro, aglio, origano",
    prezzo: 6.00,
    categoria: "classiche",
  },
  {
    id: 3,
    nome: "Diavola",
    ingredienti: "Pomodoro, mozzarella, salame piccante",
    prezzo: 9.00,
    categoria: "classiche",
  },
  {
    id: 4,
    nome: "Quattro Formaggi",
    ingredienti: "Mozzarella, gorgonzola, fontina, parmigiano",
    prezzo: 10.00,
    categoria: "classiche",
  },
  {
    id: 5,
    nome: "Capricciosa",
    ingredienti: "Pomodoro, mozzarella, prosciutto cotto, funghi, carciofi, olive",
    prezzo: 11.00,
    categoria: "classiche",
  },
  {
    id: 6,
    nome: "Prosciutto e Funghi",
    ingredienti: "Pomodoro, mozzarella, prosciutto cotto, funghi",
    prezzo: 9.50,
    categoria: "classiche",
  },
  {
    id: 7,
    nome: "Bufalina",
    ingredienti: "Pomodoro San Marzano, mozzarella di bufala, basilico fresco",
    prezzo: 12.00,
    categoria: "speciali",
  },
  {
    id: 8,
    nome: "Tartufo",
    ingredienti: "Mozzarella, funghi porcini, crema di tartufo, scaglie di parmigiano",
    prezzo: 14.00,
    categoria: "speciali",
  },
  {
    id: 9,
    nome: "Ortolana",
    ingredienti: "Pomodoro, mozzarella, melanzane, zucchine, peperoni, cipolla",
    prezzo: 10.00,
    categoria: "speciali",
  },
  {
    id: 10,
    nome: "Tonno e Cipolla",
    ingredienti: "Pomodoro, mozzarella, tonno, cipolla rossa",
    prezzo: 9.50,
    categoria: "classiche",
  },
];
