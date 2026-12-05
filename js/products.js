// ===== EDIT HERE =====
// WhatsApp number in international format, digits only (Curaçao starts with 5999).
const WHATSAPP = "59995137819";
// Products: change names, sizes and prices here. Leave price empty ("") to hide it.
// photo (optional): path to a product photo in the images folder, e.g. "images/baobab-oil.jpg".
// text_pap, text_nl, text_es: the short text in Papiamentu, Dutch and Spanish (optional; English is used when empty).
// stock: "" (in stock), "Few left", "Sold out" or "Coming soon". Sold out / Coming soon change the button to "Ask".
// This list is updated by the Product agent from the master product sheet.
const PRODUCTS = [
  { name: "Baobab Oil", size: "[size]", price: "", tag: "Hero", text: "Light, fast-absorbing oil for face, body and hair.", stock: "", text_pap: "Zeta lijé ku ta penetrá lihé, pa kara, kurpa i kabei.", text_nl: "Lichte, snel intrekkende olie voor gezicht, lichaam en haar.", text_es: "Aceite ligero de rápida absorción para rostro, cuerpo y cabello." },
  { name: "African Black Soap", size: "[weight]", price: "", tag: "Cleansing", text: "Traditional raw black soap, wrapped by hand in kraft paper.", text_pap: "Habon pretu tradishonal i krudo, wòlfi na man den papel kraft.", text_nl: "Traditionele rauwe zwarte zeep, met de hand verpakt in kraftpapier.", text_es: "Jabón negro crudo tradicional, envuelto a mano en papel kraft." },
  { name: "Raw Shea Butter", size: "[size]", price: "", tag: "Moisture", text: "Unrefined shea for dry skin, elbows, heels and hair ends.", text_pap: "Shea no refiná pa kueru seku, elbo, hilchi i punta di kabei.", text_nl: "Ongeraffineerde shea voor droge huid, ellebogen, hielen en haarpunten.", text_es: "Karité sin refinar para piel seca, codos, talones y puntas del cabello." },
  { name: "Whipped Shea Body Butter", size: "[size]", price: "", tag: "Moisture", text: "Soft, whipped shea that melts into the skin.", text_pap: "Shea suave i bati ku ta derití riba bo kueru.", text_nl: "Zachte, opgeklopte shea die smelt op de huid.", text_es: "Karité batido y suave que se funde en la piel." },
  { name: "Hair & Scalp Oil", size: "[size]", price: "", tag: "Hair", text: "A nourishing oil blend for scalp and lengths.", text_pap: "Un mezcla di zeta nutritivo pa kueru di kabes i largura di kabei.", text_nl: "Een voedende oliemix voor hoofdhuid en lengtes.", text_es: "Una mezcla nutritiva de aceites para el cuero cabelludo y el largo del cabello." },
  { name: "Baobab Gift Set", size: "3 pieces", price: "", tag: "Gifts", text: "Black soap, shea and baobab oil in travel sizes.", text_pap: "Habon pretu, shea i zeta di baobab den tamaño di biaha.", text_nl: "Zwarte zeep, shea en baobabolie in reisformaat.", text_es: "Jabón negro, karité y aceite de baobab en tamaño de viaje." }
];
// =====================
