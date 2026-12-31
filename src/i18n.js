/* Traducciones locales: conservar los nombres propios y los precios de DATA. */

(function () {

  "use strict";



  const translations = {

    "Panadería & Confitería La Unión — Menú": ["La Unión Bakery & Café — Menu", "La Unión Padaria & Confeitaria — Cardápio"],

    "Menú digital de Panadería & Confitería La Unión (Tolhuin, Tierra del Fuego, Argentina).": ["Digital menu for La Unión Bakery & Café in Tolhuin, Tierra del Fuego, Argentina.", "Cardápio digital da Padaria & Confeitaria La Unión em Tolhuin, Terra do Fogo, Argentina."],

    "Inicio — Panadería La Unión": ["Home — La Unión Bakery", "Início — Padaria La Unión"],

    "Panadería La Unión": ["La Unión Bakery", "Padaria La Unión"],

    "Menú de Panadería y Confitería La Unión": ["La Unión Bakery & Café menu", "Cardápio da Padaria e Confeitaria La Unión"],

    "Idioma del menú": ["Menu language", "Idioma do cardápio"],

    "Idioma seleccionado: Español": ["Selected language: English", "Idioma selecionado: Português"],

    "Precios en pesos argentinos (ARS).": ["Prices in Argentine pesos (ARS).", "Preços em pesos argentinos (ARS)."],

    "Categorías": ["Categories", "Categorias"],

    "Panadería": ["Bakery", "Padaria"],

    "Confitería": ["Savory menu", "Lanches"],

    "Pastelería": ["Cakes & desserts", "Confeitaria"],

    "Regionales": ["Regional specialties", "Produtos regionais"],

    "Cafetería": ["Coffee & hot drinks", "Cafeteria"],

    "Bebidas": ["Drinks", "Bebidas"],

    "Sin TACC": ["Gluten-free", "Sem glúten"],

    "SIN TACC": ["Gluten-free", "Sem glúten"],

    "Productos sujetos a stock.": ["Products subject to availability.", "Produtos sujeitos à disponibilidade de estoque."],

    "Redes sociales": ["Social media", "Redes sociais"],

    "Instagram de La Unión": ["La Unión on Instagram", "Instagram da La Unión"],

    "Facebook de La Unión": ["La Unión on Facebook", "Facebook da La Unión"],

    "Pedí por WhatsApp al delivery de La Unión, 2964 658500": ["Order delivery from La Unión on WhatsApp: 2964 658500", "Peça pelo delivery da La Unión no WhatsApp: 2964 658500"],



    "Facturas": ["Facturas · Argentine pastries","Facturas"],

    "Churros": ["Churros", "Churros"],

    "Pan": ["Bread", "Pão"],

    "Bizcocho – Criollito": ["Criollito · savory biscuit","Biscoito salgado argentino"],

    "Palmeritas": ["Palmiers · puff pastry cookies", "Palmiers · biscoitos folhados"],

    "Chipa – Pan de queso": ["Chipá · cheese bread","Pão de queijo"],

    "Combo Sandwich de Milanesa": ["Milanesa sandwich combo","Combo de sanduíche de milanesa bovina"],

    "Combo Sandwich de Lomo": ["Lomo steak sandwich combo","Combo de sanduíche de filé mignon"],

    "Combo Hamburguesa": ["Burger combo", "Combo de hambúrguer"],

    "Sandwich de Lomo": ["Lomo steak sandwich","Sanduíche de filé mignon"],

    "Sandwich de Milanesa": ["Milanesa · breaded cutlet sandwich","Sanduíche de milanesa bovina"],

    "Sandwich de Hamburguesa Paty": ["Paty burger sandwich", "Sanduíche de hambúrguer Paty"],

    "La Unión con Queso": ["La Unión with cheese", "La Unión com queijo"],

    "La Unión con Panceta": ["La Unión with bacon", "La Unión com bacon"],

    "Sandwich de Fiambre": ["Cold cuts sandwich", "Sanduíche de frios"],

    "Sandwich de Crudo": ["Cured ham sandwich", "Sanduíche de presunto cru"],

    "Sándwiches de miga": ["Sándwiches de miga · crustless sandwiches", "Sándwiches de miga · sanduíches de pão de forma sem casca"],

    "Betitas": ["Betitas sandwiches", "Sanduíches Betitas"],

    "Chips": ["Chips · mini sandwich rolls", "Chips · minissanduíches"],

    "Medialuna con jamón y queso": ["Medialuna · ham & cheese croissant", "Medialuna com presunto e queijo"],

    "Sandwich Vegetariano": ["Vegetarian sandwich", "Sanduíche vegetariano"],

    "Pizza Muzzarella": ["Mozzarella pizza","Pizza de mussarela"],

    "Pizza Especial": ["Special pizza", "Pizza especial"],

    "Papas Fritas": ["French fries", "Batatas fritas"],

    "Empanadas": ["Empanadas · savory turnovers", "Empanadas · pastéis argentinos"],

    "Alfajores": ["Alfajores · filled sandwich cookies", "Alfajores"],

    "Chocolates": ["Chocolates", "Chocolates"],

    "Arrollado": ["Rolled cake", "Rocambole"],

    "Brownie": ["Brownie", "Brownie"],

    "Brownie Lingote": ["Brownie bar", "Brownie em barra"],

    "Chocotorta": ["Chocotorta · Argentine chocolate biscuit cake", "Chocotorta · torta argentina de biscoito de chocolate"],

    "Crumble": ["Crumble", "Crumble"],

    "Cheesecake": ["Cheesecake", "Cheesecake"],

    "Imperial": ["Imperial cake","Bolo imperial"],

    "Lemon Pie": ["Lemon pie", "Torta de limão"],

    "Milhoja": ["Mille-feuille", "Mil-folhas"],

    "Pastaflora": ["Pastafrola · lattice tart", "Pastafrola · torta argentina com massa trançada"],

    "Red Velvet": ["Red velvet cake", "Bolo red velvet"],

    "Tartita de Ricota": ["Individual ricotta tart", "Tortinha de ricota"],

    "Torta Galesa": ["Torta galesa · Patagonian Welsh cake", "Torta galesa · bolo galês da Patagônia"],

    "Torta Kg": ["Cake by weight", "Bolo por quilo"],

    "Macaron": ["Macaron", "Macaron"],

    "Cookies NY": ["New York-style cookies", "Cookies estilo Nova York"],

    "Nestlé: Café": ["Nestlé coffee", "Café Nestlé"],

    "Cabrales: Café": ["Cabrales coffee", "Café Cabrales"],

    "Cabrales: Submarino": ["Cabrales Submarino", "Submarino Cabrales"],

    "Exprimido Naranja 180cc": ["Freshly squeezed orange juice · 180 ml", "Suco de laranja natural · 180 ml"],

    "Chocolatada caliente": ["Hot chocolate", "Chocolate quente"],

    "Ades o Baggio 200cc": ["Ades or Baggio · 200 ml", "Ades ou Baggio · 200 ml"],

    "Agua": ["Water", "Água"],

    "Aquarius 500cc": ["Aquarius · 500 ml", "Aquarius · 500 ml"],

    "Cepita 300cc": ["Cepita · 300 ml", "Cepita · 300 ml"],

    "Coca Cola": ["Coca-Cola", "Coca-Cola"],

    "Levite": ["Levité", "Levité"],

    "Monster": ["Monster", "Monster"],

    "Powerade": ["Powerade", "Powerade"],

    "Cerveza": ["Beer", "Cerveja"],

    "CELIBRAND": ["CELIBRAND", "CELIBRAND"],

    "LOS CANELOS": ["LOS CANELOS", "LOS CANELOS"],

    "Pepas": ["Pepas · jam thumbprint cookies", "Pepas · biscoitos com geleia"],

    "Alfajores de maicena": ["Cornstarch alfajores","Alfajores de maicena"],

    "Medialunas": ["Medialunas · Argentine croissants", "Medialunas · croissants argentinos"],

    "Tartas": ["Savory tarts", "Tortas salgadas"],

    "Chipás": ["Chipás · cheese breads","Pão de queijo"],

    "Medialuna": ["Medialuna · Argentine croissant", "Medialuna · croissant argentino"],

    "Alfajor coco + dulce de leche": ["Coconut & dulce de leche alfajor", "Alfajor de coco com doce de leite"],

    "Bocaditos de vainilla": ["Vanilla bites", "Bocadinhos de baunilha"],

    "Muffins de naranja con chips de chocolate": ["Orange & chocolate chip muffins", "Muffins de laranja com gotas de chocolate"],

    "Calafate": ["Calafate · Patagonian berry", "Calafate · fruta da Patagônia"],

    "Frambuesa": ["Raspberry", "Framboesa"],

    "Frutos patagónicos": ["Patagonian fruits", "Frutas da Patagônia"],

    "Ruibarbo": ["Rhubarb", "Ruibarbo"],

    "Dulce de leche": ["Dulce de leche", "Doce de leite"],

    "Naranja": ["Orange", "Laranja"],

    "Calafate pera o manzana verde": ["Calafate with pear or green apple", "Calafate com pera ou maçã verde"],

    "Promo 2 dulces · 200 g": ["Special: 2 preserves · 200 g each", "Promoção: 2 doces · 200 g cada"],

    "Promo 3 dulces · 200 g": ["Special: 3 preserves · 200 g each", "Promoção: 3 doces · 200 g cada"],

    "Promo 2 licores · 250 cc": ["Special: 2 liqueurs · 250 ml each", "Promoção: 2 licores · 250 ml cada"],

    "Promo 3 licores · 250 cc": ["Special: 3 liqueurs · 250 ml each", "Promoção: 3 licores · 250 ml cada"],

    "Faro + base + 3 dulces": ["Lighthouse + base + 3 preserves", "Farol + base + 3 doces"],

    "Muñeco de nieve + 3 dulces": ["Snowman + 3 preserves", "Boneco de neve + 3 doces"],

    "Tren + vagón + 3 dulces": ["Train + carriage + 3 preserves", "Trem + vagão + 3 doces"],

    "Trineo + 3 dulces": ["Sleigh + 3 preserves", "Trenó + 3 doces"],

    "Carpintero + 3 dulces": ["Woodpecker + 3 preserves", "Pica-pau + 3 doces"],

    "Desdemona + 3 dulces": ["Desdemona ship + 3 preserves", "Navio Desdemona + 3 doces"],

    "Individuales + dulce o licor al lado": ["Individual figurines + preserve or liqueur on the side", "Peças individuais + doce ou licor ao lado"],

    "Pingüino, castor y zorro con dulce adentro": ["Penguin, beaver or fox with a preserve inside", "Pinguim, castor ou raposa com doce dentro"],

    "Pingüino + licor": ["Penguin + liqueur", "Pinguim + licor"],



    "Unidad": ["Each", "Unidade"],

    "1/2 Docena": ["Half dozen", "Meia dúzia"],

    "Docena": ["Dozen", "Dúzia"],

    "Media Docena": ["Half dozen", "Meia dúzia"],

    "Kg": ["Per kg", "Por kg"],

    "1/4 Kg": ["250 g", "250 g"],

    "1/4 kg": ["250 g", "250 g"],

    "1/2 Kg": ["500 g", "500 g"],

    "1 Kg": ["1 kg", "1 kg"],

    "750 g": ["750 g", "750 g"],

    "Milanesa + Fritas + Bebida": ["Breaded cutlet + fries + drink","Milanesa bovina + batatas fritas + bebida"],

    "Lomo + Fritas + Bebida": ["Steak + fries + drink","Filé mignon + batatas fritas + bebida"],

    "Hamburguesa Simple + Fritas + Bebida": ["Single burger + fries + drink", "Hambúrguer simples + batatas fritas + bebida"],

    "Clásico": ["Classic", "Clássico"],

    "Simple": ["Single", "Simples"],

    "Doble": ["Double", "Duplo"],

    "Pollo · 1/2 docena": ["Chicken · half dozen", "Frango · meia dúzia"],

    "Pollo · 3 unidades": ["Chicken · 3 pieces", "Frango · 3 unidades"],

    "Carne · 1/2 docena": ["Beef · half dozen", "Carne · meia dúzia"],

    "Carne · 3 unidades": ["Beef · 3 pieces", "Carne · 3 unidades"],

    "Crudo y queso · 1/2 docena": ["Cured ham & cheese · half dozen", "Presunto cru e queijo · meia dúzia"],

    "Crudo y queso · 3 unidades": ["Cured ham & cheese · 3 pieces", "Presunto cru e queijo · 3 unidades"],

    "Primavera · 1/2 docena": ["Primavera · half dozen", "Primavera · meia dúzia"],

    "Primavera · 3 unidades": ["Primavera · 3 pieces", "Primavera · 3 unidades"],

    "Huevo · 1/2 docena": ["Egg · half dozen", "Ovo · meia dúzia"],

    "Huevo · 3 unidades": ["Egg · 3 pieces", "Ovo · 3 unidades"],

    "Jamón y queso · 1/2 docena": ["Ham & cheese · half dozen", "Presunto e queijo · meia dúzia"],

    "Jamón y queso · 3 unidades": ["Ham & cheese · 3 pieces", "Presunto e queijo · 3 unidades"],

    "Jamón, bondiola, salame y queso · 3 unidades": ["Ham, cured pork shoulder, salami & cheese · 3 pieces", "Presunto, copa, salame e queijo · 3 unidades"],

    "Ternera": ["Beef", "Carne bovina"],

    "Pollo": ["Chicken", "Frango"],

    "Entera": ["Whole", "Inteira"],

    "Porción": ["Portion", "Porção"],

    "Cordero": ["Lamb", "Cordeiro"],

    "Calafate o Ruibarbo · Unidad": ["Calafate or rhubarb · each", "Calafate ou ruibarbo · unidade"],

    "6 Unidades": ["6 pieces", "6 unidades"],

    "6 unidades": ["6 pieces", "6 unidades"],

    "Hojaldre": ["Puff pastry", "Massa folhada"],

    "Mediano": ["Medium", "Médio"],

    "Grande": ["Large", "Grande"],

    "Capuccino Mediano": ["Medium cappuccino", "Cappuccino médio"],

    "Capuccino Grande": ["Large cappuccino", "Cappuccino grande"],

    "Chico": ["Small", "Pequeno"],

    "Taza": ["Cup", "Xícara"],

    "Vaso": ["Glass", "Copo"],

    "Caja": ["Carton", "Caixinha"],

    "1.5 L": ["1.5 L", "1,5 L"],

    "750cc (sports)": ["750 ml · sports bottle", "750 ml · garrafa sport"],

    "500cc estándar": ["500 ml · standard bottle", "500 ml · garrafa padrão"],

    "500cc mesa (local)": ["500 ml · table water (dine-in)", "500 ml · água de mesa (consumo no local)"],

    "Botella": ["Bottle", "Garrafa"],

    "Botella 500cc": ["500 ml bottle", "Garrafa de 500 ml"],

    "Mini lata": ["Mini can", "Minilata"],

    "Lata 473cc": ["473 ml can", "Lata de 473 ml"],

    "500cc": ["500 ml", "500 ml"],

    "Lata": ["Can", "Lata"],

    "3 unidades": ["3 pieces", "3 unidades"],

    "4 unidades": ["4 pieces", "4 unidades"],

    "Verdura · Unidad": ["Vegetable · each", "Legumes · unidade"],

    "Jamón y queso · Unidad": ["Ham & cheese · each", "Presunto e queijo · unidade"],

    "Carne · Unidad": ["Beef · each", "Carne · unidade"],

    "Dulce 200 g": ["Preserve · 200 g", "Doce · 200 g"],

    "Dulce 40 g": ["Preserve · 40 g", "Doce · 40 g"],

    "Dulce de leche · 200 g": ["Dulce de leche · 200 g", "Doce de leite · 200 g"],

    "Dulce de leche · 40 g": ["Dulce de leche · 40 g", "Doce de leite · 40 g"],

    "Dulce 360 g": ["Preserve · 360 g", "Doce · 360 g"],

    "Licor 250 cc": ["Liqueur · 250 ml", "Licor · 250 ml"],

    "Licor 100 cc": ["Liqueur · 100 ml", "Licor · 100 ml"],

    "Promo": ["Special offer", "Promoção"],

    "Set": ["Set", "Conjunto"],

    "Con dulce 40 g": ["With a 40 g preserve", "Com doce de 40 g"],

    "Con licor 100 cc": ["With 100 ml liqueur", "Com licor de 100 ml"],

    "Válida para calafate, frambuesa, frutos patagónicos y ruibarbo.": ["Available for calafate, raspberry, Patagonian fruits and rhubarb.", "Válida para calafate, framboesa, frutas da Patagônia e ruibarbo."]

  };



  Object.assign(translations, {
  "Salados": [
    "Savory menu",
    "Lanches"
  ],
  "Ir al menú": [
    "Skip to menu",
    "Ir para o cardápio"
  ],
  "Buscar producto": [
    "Find a product",
    "Buscar produto"
  ],
  "Buscar en el menú": [
    "Search the menu",
    "Buscar no cardápio"
  ],
  "Buscá un producto": [
    "Search for a product",
    "Busque um produto"
  ],
  "Limpiar": [
    "Clear",
    "Limpar"
  ],
  "Resultados": [
    "Results",
    "Resultados"
  ],
  "Ver categorías": [
    "Categories",
    "Ver categorias"
  ],
  "Ocultar categorías": [
    "Close categories",
    "Fechar categorias"
  ],
  "Consultar": [
    "Ask",
    "Consultar"
  ],
  "Consultar por WhatsApp": [
    "Ask on WhatsApp",
    "Consultar pelo WhatsApp"
  ],
  "Hola, quisiera consultar por:": [
    "Hello, I would like to ask about:",
    "Olá, gostaria de consultar sobre:"
  ],
  "Precio en el menú:": [
    "Menu price:",
    "Preço no cardápio:"
  ],
  "Hola, quisiera hacer un pedido. ¿Me ayudan?": [
    "Hello, I would like to place an order. Can you help me?",
    "Olá, gostaria de fazer um pedido. Podem me ajudar?"
  ],
  "Pedir por WhatsApp": [
    "Order on WhatsApp",
    "Pedir pelo WhatsApp"
  ],
  "Confirmamos tu pedido en el chat.": [
    "Your order is confirmed in the chat.",
    "Confirmamos seu pedido no chat."
  ],
  "Pedidos": [
    "Orders",
    "Pedidos"
  ],
  "Te esperamos en Tolhuin": [
    "Visit us in Tolhuin",
    "Esperamos você em Tolhuin"
  ],
  "Panadería abierta todos los días, de 7 a 23 hs.": [
    "Bakery open daily, 7 am to 11 pm.",
    "Padaria aberta todos os dias, das 7h às 23h."
  ],
  "31 de diciembre · 7 a 21 h": [
    "December 31 · 7 am to 9 pm",
    "31 de dezembro · 7h às 21h"
  ],
  "1 de enero · 9 a 23 h": [
    "January 1 · 9 am to 11 pm",
    "1º de janeiro · 9h às 23h"
  ],
  "Cómo llegar": [
    "Get directions",
    "Como chegar"
  ],
  "1 producto encontrado.": [
    "1 product found.",
    "1 produto encontrado."
  ],
  "{count} productos encontrados.": [
    "{count} products found.",
    "{count} produtos encontrados."
  ],
  "No encontramos ese producto. Probá con otra palabra o elegí una categoría.": [
    "No products found. Try another word or choose a category.",
    "Não encontramos esse produto. Tente outra palavra ou escolha uma categoria."
  ]
});

  const storageKey = "la-union-menu-language";

  const supportedLanguages = Object.freeze(["es", "en", "pt-BR"]);

  const listeners = new Set();

  const normalizeLanguage = value => {

    const normalized = String(value || "").toLowerCase();

    if (normalized === "es") return "es";

    if (normalized === "en") return "en";

    if (normalized === "pt" || normalized === "pt-br") return "pt-BR";

    return null;

  };

  let savedLanguage;

  try { savedLanguage = localStorage.getItem(storageKey); } catch (_) { /* Private browsing may disable storage. */ }

  const requestedLanguage = new URL(window.location.href).searchParams.get("lang");

  let currentLanguage = normalizeLanguage(requestedLanguage) || normalizeLanguage(savedLanguage) || "es";



  window.MenuI18n = Object.freeze({

    supportedLanguages,

    getLanguage: () => currentLanguage,

    has: text => Object.hasOwn(translations, text),

    t: text => {

      if (currentLanguage === "es" || text == null) return text || "";

      const pair = translations[text];

      return pair ? pair[currentLanguage === "en" ? 0 : 1] : text;

    },

    subscribe: listener => { listeners.add(listener); return () => listeners.delete(listener); },

    setLanguage: language => {

      const nextLanguage = normalizeLanguage(language);

      if (!nextLanguage) return false;

      currentLanguage = nextLanguage;

      try { localStorage.setItem(storageKey, nextLanguage); } catch (_) { /* Selection still works without storage. */ }

      const url = new URL(window.location.href);

      url.searchParams.set("lang", nextLanguage);

      try { history.replaceState(null, "", url.pathname + url.search + url.hash); } catch (_) { /* Local file previews may disallow history writes. */ }

      listeners.forEach(listener => listener(nextLanguage));

      return true;

    }

  });

})();

