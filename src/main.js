/* ===================================================================
   Menú La Unión — Lógica de Tabs + Render de productos
   - Datos locales con imágenes y precios en ARS.
   - SIN planilla externa para evitar problemas de parseo.
   =================================================================== */

// Datos locales
const DATA = {
  "Panadería": [
    {
      "nombre": "Facturas",
      "img": "./assets/img/facturas.jpg",
      "variantes": [
        {
          "etiqueta": "Unidad",
          "precio": 1500
        },
        {
          "etiqueta": "1/2 Docena",
          "precio": 9000
        },
        {
          "etiqueta": "Docena",
          "precio": 16000
        }
      ]
    },
    {
      "nombre": "Churros",
      "img": "./assets/img/churros.jpg",
      "variantes": [
        {
          "etiqueta": "Unidad",
          "precio": 1500
        },
        {
          "etiqueta": "1/2 Docena",
          "precio": 9000
        },
        {
          "etiqueta": "Docena",
          "precio": 15000
        }
      ]
    },
    {
      "nombre": "Pan",
      "img": "./assets/img/pan.jpg",
      "variantes": [
        {
          "etiqueta": "Kg",
          "precio": 4000
        }
      ]
    },
    {
      "nombre": "Bizcocho – Criollito",
      "img": "./assets/img/bizcocho-criollito.jpg",
      "variantes": [
        {
          "etiqueta": "1/4 Kg",
          "precio": 5500
        }
      ]
    },
    {
      "nombre": "Palmeritas",
      "img": "./assets/img/palmeritas.jpg",
      "variantes": [
        {
          "etiqueta": "1/4 Kg",
          "precio": 5500
        }
      ]
    },
    {
      "nombre": "Chipa – Pan de queso",
      "img": "./assets/img/chipa-pan-de-queso.jpg",
      "variantes": [
        {
          "etiqueta": "1/4 Kg",
          "precio": 7500
        }
      ]
    }
  ],
  "Confitería": [
    {
      "nombre": "Combo Sandwich de Milanesa",
      "img": "./assets/img/combo-milanesa-sin-vaso.webp",
      "variantes": [
        {
          "etiqueta": "Milanesa + Fritas + Bebida",
          "precio": 29000
        }
      ]
    },
    {
      "nombre": "Combo Sandwich de Lomo",
      "img": "./assets/img/combo-lomo-foto-real.webp",
      "variantes": [
        {
          "etiqueta": "Lomo + Fritas + Bebida",
          "precio": 31000
        }
      ]
    },
    {
      "nombre": "Combo Hamburguesa",
      "img": "./assets/img/combo-hamburguesa-foto-real.webp",
      "variantes": [
        {
          "etiqueta": "Hamburguesa Simple + Fritas + Bebida",
          "precio": 20000
        }
      ]
    },
    {
      "nombre": "Sandwich de Lomo",
      "img": "./assets/img/sandwich-de-lomo.jpg",
      "variantes": [
        {
          "etiqueta": "Clásico",
          "precio": 26000
        }
      ]
    },
    {
      "nombre": "Sandwich de Milanesa",
      "img": "./assets/img/sandwich-de-milanesa.jpg",
      "variantes": [
        {
          "etiqueta": "Clásico",
          "precio": 24000
        }
      ]
    },
    {
      "nombre": "Sandwich de Hamburguesa Paty",
      "img": "./assets/img/sandwich-hamburguesa.jpg",
      "variantes": [
        {
          "etiqueta": "Clásico",
          "precio": 19000
        }
      ]
    },
    {
      "nombre": "La Unión con Queso",
      "img": "./assets/img/sandwich-queso.jpg",
      "variantes": [
        {
          "etiqueta": "Simple",
          "precio": 16000
        },
        {
          "etiqueta": "Doble",
          "precio": 19000
        }
      ]
    },
    {
      "nombre": "La Unión con Panceta",
      "img": "./assets/img/sandwich-panceta.jpg",
      "variantes": [
        {
          "etiqueta": "Simple",
          "precio": 18000
        },
        {
          "etiqueta": "Doble",
          "precio": 22000
        }
      ]
    },
    {
      "nombre": "Sandwich de Fiambre",
      "img": "./assets/img/sandwich-fiambre.jpg",
      "variantes": [
        {
          "etiqueta": "Clásico",
          "precio": 10000
        }
      ]
    },
    {
      "nombre": "Sandwich de Crudo",
      "img": "./assets/img/sandwich-crudo.jpg",
      "variantes": [
        {
          "etiqueta": "Clásico",
          "precio": 18000
        }
      ]
    },
    {
      "nombre": "Sándwiches de miga",
      "img": "./assets/img/sandwich-miga.jpg",
      "variantes": [
        {
          "etiqueta": "Pollo · 1/2 docena",
          "precio": 26000
        },
        {
          "etiqueta": "Pollo · 3 unidades",
          "precio": 13000
        },
        {
          "etiqueta": "Carne · 1/2 docena",
          "precio": 26000
        },
        {
          "etiqueta": "Carne · 3 unidades",
          "precio": 13000
        },
        {
          "etiqueta": "Crudo y queso · 1/2 docena",
          "precio": 26000
        },
        {
          "etiqueta": "Crudo y queso · 3 unidades",
          "precio": 13000
        },
        {
          "etiqueta": "Primavera · 1/2 docena",
          "precio": 21000
        },
        {
          "etiqueta": "Primavera · 3 unidades",
          "precio": 11000
        },
        {
          "etiqueta": "Huevo · 1/2 docena",
          "precio": 21000
        },
        {
          "etiqueta": "Huevo · 3 unidades",
          "precio": 11000
        },
        {
          "etiqueta": "Jamón y queso · 1/2 docena",
          "precio": 20000
        },
        {
          "etiqueta": "Jamón y queso · 3 unidades",
          "precio": 10000
        }
      ]
    },
    {
      "nombre": "Betitas",
      "img": "./assets/img/sandwich-betitas.jpg",
      "variantes": [
        {
          "etiqueta": "Ternera",
          "precio": 14000
        },
        {
          "etiqueta": "Pollo",
          "precio": 14000
        }
      ]
    },
    {
      "nombre": "Chips",
      "img": "./assets/img/sandwich-chip.jpg",
      "variantes": [
        {
          "etiqueta": "Jamón y queso · 3 unidades",
          "precio": 8000
        },
        {
          "etiqueta": "Jamón, bondiola, salame y queso · 3 unidades",
          "precio": 8000
        }
      ]
    },
    {
      "nombre": "Medialuna con jamón y queso",
      "img": "./assets/img/sandwich-medialunas.jpg",
      "variantes": [
        {
          "etiqueta": "Unidad",
          "precio": 3500
        }
      ]
    },
    {
      "nombre": "Sandwich Vegetariano",
      "img": "./assets/img/sandwich-veg.jpg",
      "variantes": [
        {
          "etiqueta": "Clásico",
          "precio": 18000
        }
      ]
    },
    {
      "nombre": "Pizza Muzzarella",
      "img": "./assets/img/pizza-muzzarella.jpg",
      "variantes": [
        {
          "etiqueta": "Entera",
          "precio": 20000
        }
      ]
    },
    {
      "nombre": "Pizza Especial",
      "img": "./assets/img/pizza-especial.jpg",
      "variantes": [
        {
          "etiqueta": "Entera",
          "precio": 24000
        }
      ]
    },
    {
      "nombre": "Papas Fritas",
      "img": "./assets/img/papas-fritas.jpg",
      "variantes": [
        {
          "etiqueta": "Porción",
          "precio": 7000
        }
      ]
    },
    {
      "nombre": "Empanadas",
      "img": "./assets/img/empanadas.jpg",
      "variantes": [
        {
          "etiqueta": "Docena",
          "precio": 36000
        },
        {
          "etiqueta": "Media Docena",
          "precio": 18000
        },
        {
          "etiqueta": "Unidad",
          "precio": 3000
        },
        {
          "etiqueta": "Cordero",
          "precio": 3500
        }
      ]
    }
  ],
  "Pastelería": [
    {
      "nombre": "Alfajores",
      "img": "./assets/img/alfajores.jpg",
      "variantes": [
        {
          "etiqueta": "Unidad",
          "precio": 4000
        },
        {
          "etiqueta": "Calafate o Ruibarbo · Unidad",
          "precio": 4000
        },
        {
          "etiqueta": "6 Unidades",
          "precio": 20000
        },
        {
          "etiqueta": "Hojaldre",
          "precio": 5000
        }
      ]
    },
    {
      "nombre": "Chocolates",
      "img": "./assets/img/chocolates.jpg",
      "variantes": [
        {
          "etiqueta": "1/4 Kg",
          "precio": 25000
        },
        {
          "etiqueta": "1/2 Kg",
          "precio": 50000
        },
        {
          "etiqueta": "1 Kg",
          "precio": 100000
        }
      ]
    },
    {
      "nombre": "Arrollado",
      "img": "./assets/img/arrollado.jpg",
      "variantes": [
        {
          "etiqueta": "Porción",
          "precio": 15000
        }
      ]
    },
    {
      "nombre": "Brownie",
      "img": "./assets/img/brownie.jpg",
      "variantes": [
        {
          "etiqueta": "Porción",
          "precio": 8000
        }
      ]
    },
    {
      "nombre": "Brownie Lingote",
      "img": "./assets/img/brownie-lingote.jpg",
      "variantes": [
        {
          "etiqueta": "Unidad",
          "precio": 11000
        }
      ]
    },
    {
      "nombre": "Chocotorta",
      "img": "./assets/img/chocotorta.jpg",
      "variantes": [
        {
          "etiqueta": "Porción",
          "precio": 10000
        }
      ]
    },
    {
      "nombre": "Crumble",
      "img": "./assets/img/crumble.jpg",
      "variantes": [
        {
          "etiqueta": "Porción",
          "precio": 9000
        }
      ]
    },
    {
      "nombre": "Cheesecake",
      "img": "./assets/img/cheesecake.jpg",
      "variantes": [
        {
          "etiqueta": "Porción",
          "precio": 13000
        }
      ]
    },
    {
      "nombre": "Imperial",
      "img": "./assets/img/imperial.jpg",
      "variantes": [
        {
          "etiqueta": "Porción",
          "precio": 15000
        }
      ]
    },
    {
      "nombre": "Lemon Pie",
      "img": "./assets/img/lemon-pie.jpg",
      "variantes": [
        {
          "etiqueta": "Porción",
          "precio": 9000
        }
      ]
    },
    {
      "nombre": "Milhoja",
      "img": "./assets/img/milhoja.jpg",
      "variantes": [
        {
          "etiqueta": "Porción",
          "precio": 7000
        }
      ]
    },
    {
      "nombre": "Pastaflora",
      "img": "./assets/img/pastaflora.jpg",
      "variantes": [
        {
          "etiqueta": "Porción",
          "precio": 4000
        }
      ]
    },
    {
      "nombre": "Red Velvet",
      "img": "./assets/img/red-velvet.jpg",
      "variantes": [
        {
          "etiqueta": "Porción",
          "precio": 10000
        }
      ]
    },
    {
      "nombre": "Tartita de Ricota",
      "img": "./assets/img/tartita-ricota.jpg",
      "variantes": [
        {
          "etiqueta": "Unidad",
          "precio": 8000
        }
      ]
    },
    {
      "nombre": "Torta Galesa",
      "img": "./assets/img/torta-galesa.jpg",
      "variantes": [
        {
          "etiqueta": "750 g",
          "precio": 32000
        }
      ]
    },
    {
      "nombre": "Torta Kg",
      "img": "./assets/img/torta.jpg",
      "variantes": [
        {
          "etiqueta": "1 Kg",
          "precio": 40000
        }
      ]
    },
    {
      "nombre": "Macaron",
      "img": "./assets/img/macaron.jpg",
      "variantes": [
        {
          "etiqueta": "Unidad",
          "precio": 4000
        }
      ]
    },
    {
      "nombre": "Cookies NY",
      "img": "./assets/img/cookies-ny.jpg",
      "variantes": [
        {
          "etiqueta": "Unidad",
          "precio": 8000
        }
      ]
    }
  ],
  "Cafetería": [
    {
      "nombre": "Nestlé: Café",
      "variantes": [
        {
          "etiqueta": "Mediano",
          "precio": 5500
        },
        {
          "etiqueta": "Grande",
          "precio": 8000
        },
        {
          "etiqueta": "Capuccino Mediano",
          "precio": 5000
        },
        {
          "etiqueta": "Capuccino Grande",
          "precio": 7000
        }
      ]
    },
    {
      "nombre": "Cabrales: Café",
      "variantes": [
        {
          "etiqueta": "Chico",
          "precio": 3500
        },
        {
          "etiqueta": "Mediano",
          "precio": 5500
        },
        {
          "etiqueta": "Grande",
          "precio": 8000
        }
      ]
    },
    {
      "nombre": "Cabrales: Submarino",
      "variantes": [
        {
          "etiqueta": "Taza",
          "precio": 8000
        }
      ]
    },
    {
      "nombre": "Exprimido Naranja 180cc",
      "variantes": [
        {
          "etiqueta": "Vaso",
          "precio": 7000
        }
      ]
    }
  ],
  "Bebidas": [
    {
      "nombre": "Chocolatada caliente",
      "variantes": [
        {
          "etiqueta": "Taza",
          "precio": 7000
        }
      ]
    },
    {
      "nombre": "Ades o Baggio 200cc",
      "variantes": [
        {
          "etiqueta": "Caja",
          "precio": 1500
        }
      ]
    },
    {
      "nombre": "Agua",
      "variantes": [
        {
          "etiqueta": "1.5 L",
          "precio": 4000
        },
        {
          "etiqueta": "750cc (sports)",
          "precio": 3000
        },
        {
          "etiqueta": "500cc estándar",
          "precio": 2500
        },
        {
          "etiqueta": "500cc mesa (local)",
          "precio": 1500
        }
      ]
    },
    {
      "nombre": "Aquarius 500cc",
      "variantes": [
        {
          "etiqueta": "Botella",
          "precio": 3000
        }
      ]
    },
    {
      "nombre": "Cepita 300cc",
      "variantes": [
        {
          "etiqueta": "Botella",
          "precio": 1500
        }
      ]
    },
    {
      "nombre": "Coca Cola",
      "variantes": [
        {
          "etiqueta": "Mini lata",
          "precio": 2500
        },
        {
          "etiqueta": "Lata 473cc",
          "precio": 3000
        },
        {
          "etiqueta": "500cc",
          "precio": 3500
        }
      ]
    },
    {
      "nombre": "Levite",
      "variantes": [
        {
          "etiqueta": "Botella 500cc",
          "precio": 3000
        }
      ]
    },
    {
      "nombre": "Monster",
      "variantes": [
        {
          "etiqueta": "Lata",
          "precio": 5000
        }
      ]
    },
    {
      "nombre": "Powerade",
      "variantes": [
        {
          "etiqueta": "Botella",
          "precio": 4500
        }
      ]
    },
    {
      "nombre": "Cerveza",
      "variantes": [
        {
          "etiqueta": "Lata 473cc",
          "precio": 3700
        }
      ]
    }
  ],
  "SIN TACC": [
    {
      "grupo": "CELIBRAND",
      "nombre": "Empanadas",
      "img": "./assets/img/celibrand-empanadas.webp",
      "variantes": [
        {
          "etiqueta": "3 unidades",
          "precio": 15000
        }
      ]
    },
    {
      "grupo": "CELIBRAND",
      "nombre": "Pepas",
      "variantes": [
        {
          "etiqueta": "1/4 kg",
          "precio": 12000
        }
      ]
    },
    {
      "grupo": "CELIBRAND",
      "nombre": "Alfajores de maicena",
      "variantes": [
        {
          "etiqueta": "6 unidades",
          "precio": 12000
        }
      ]
    },
    {
      "grupo": "CELIBRAND",
      "nombre": "Medialunas",
      "img": "./assets/img/celibrand-medialunas.webp",
      "variantes": [
        {
          "etiqueta": "4 unidades",
          "precio": 15000
        }
      ]
    },
    {
      "grupo": "CELIBRAND",
      "nombre": "Brownie",
      "variantes": [
        {
          "etiqueta": "Unidad",
          "precio": 11500
        }
      ]
    },
    {
      "grupo": "CELIBRAND",
      "nombre": "Tartas",
      "img": "./assets/img/celibrand-tarta-verdura.webp",
      "variantes": [
        {
          "etiqueta": "Verdura · Unidad",
          "precio": 12000
        },
        {
          "etiqueta": "Jamón y queso · Unidad",
          "precio": 12000
        }
      ]
    },
    {
      "grupo": "CELIBRAND",
      "nombre": "Chipás",
      "variantes": [
        {
          "etiqueta": "1/4 kg",
          "precio": 12000
        }
      ]
    },
    {
      "grupo": "LOS CANELOS",
      "nombre": "Empanadas",
      "variantes": [
        {
          "etiqueta": "Jamón y queso · Unidad",
          "precio": 6000
        },
        {
          "etiqueta": "Verdura · Unidad",
          "precio": 6000
        },
        {
          "etiqueta": "Carne · Unidad",
          "precio": 6000
        }
      ]
    },
    {
      "grupo": "LOS CANELOS",
      "nombre": "Medialuna",
      "variantes": [
        {
          "etiqueta": "Unidad",
          "precio": 3000
        }
      ]
    },
    {
      "grupo": "LOS CANELOS",
      "nombre": "Alfajor coco + dulce de leche",
      "variantes": [
        {
          "etiqueta": "Unidad",
          "precio": 7000
        }
      ]
    },
    {
      "grupo": "LOS CANELOS",
      "nombre": "Bocaditos de vainilla",
      "variantes": [
        {
          "etiqueta": "Unidad",
          "precio": 3500
        }
      ]
    },
    {
      "grupo": "LOS CANELOS",
      "nombre": "Muffins de naranja con chips de chocolate",
      "variantes": [
        {
          "etiqueta": "Unidad",
          "precio": 5000
        }
      ]
    },
    {
      "grupo": "LOS CANELOS",
      "nombre": "Brownie",
      "variantes": [
        {
          "etiqueta": "Unidad",
          "precio": 5000
        }
      ]
    }
  ],
  "Regionales": [
    {
      "nombre": "Calafate",
      "img": "./assets/img/dulce-calafate.webp",
      "variantes": [
        {
          "etiqueta": "Dulce 200 g",
          "precio": 10000
        },
        {
          "etiqueta": "Dulce 40 g",
          "precio": 5500
        },
        {
          "etiqueta": "Licor 250 cc",
          "precio": 15000
        },
        {
          "etiqueta": "Licor 100 cc",
          "precio": 8000
        }
      ]
    },
    {
      "nombre": "Frambuesa",
      "variantes": [
        {
          "etiqueta": "Dulce 200 g",
          "precio": 10000
        },
        {
          "etiqueta": "Dulce 40 g",
          "precio": 5500
        },
        {
          "etiqueta": "Licor 250 cc",
          "precio": 15000
        },
        {
          "etiqueta": "Licor 100 cc",
          "precio": 8000
        }
      ]
    },
    {
      "nombre": "Frutos patagónicos",
      "variantes": [
        {
          "etiqueta": "Dulce 200 g",
          "precio": 10000
        },
        {
          "etiqueta": "Dulce 40 g",
          "precio": 5500
        },
        {
          "etiqueta": "Licor 250 cc",
          "precio": 15000
        },
        {
          "etiqueta": "Licor 100 cc",
          "precio": 8000
        }
      ]
    },
    {
      "nombre": "Ruibarbo",
      "img": "./assets/img/dulce-ruibarbo.webp",
      "variantes": [
        {
          "etiqueta": "Dulce 200 g",
          "precio": 10000
        },
        {
          "etiqueta": "Dulce 40 g",
          "precio": 5500
        },
        {
          "etiqueta": "Licor 250 cc",
          "precio": 15000
        },
        {
          "etiqueta": "Licor 100 cc",
          "precio": 8000
        }
      ]
    },
    {
      "nombre": "Dulce de leche",
      "img": "./assets/img/dulce-de-leche.webp",
      "variantes": [
        {
          "etiqueta": "Dulce 200 g",
          "precio": 7000
        },
        {
          "etiqueta": "Dulce 40 g",
          "precio": 4500
        },
        {
          "etiqueta": "Licor 250 cc",
          "precio": 15000
        },
        {
          "etiqueta": "Licor 100 cc",
          "precio": 8000
        }
      ]
    },
    {
      "nombre": "Naranja",
      "variantes": [
        {
          "etiqueta": "Dulce 200 g",
          "precio": 7000
        },
        {
          "etiqueta": "Dulce 40 g",
          "precio": 4500
        },
        {
          "etiqueta": "Licor 250 cc",
          "precio": 15000
        },
        {
          "etiqueta": "Licor 100 cc",
          "precio": 8000
        }
      ]
    },
    {
      "nombre": "Calafate pera o manzana verde",
      "variantes": [
        {
          "etiqueta": "Dulce 360 g",
          "precio": 11000
        },
        {
          "etiqueta": "Dulce 200 g",
          "precio": 7000
        },
        {
          "etiqueta": "Dulce 40 g",
          "precio": 4500
        },
        {
          "etiqueta": "Licor 250 cc",
          "precio": 15000
        },
        {
          "etiqueta": "Licor 100 cc",
          "precio": 8000
        }
      ]
    },
    {
      "nombre": "Promo 2 dulces · 200 g",
      "variantes": [
        {
          "etiqueta": "Promo",
          "precio": 18000
        }
      ],
      "nota": "Válida para calafate, frambuesa, frutos patagónicos y ruibarbo."
    },
    {
      "nombre": "Promo 3 dulces · 200 g",
      "variantes": [
        {
          "etiqueta": "Promo",
          "precio": 26000
        }
      ],
      "nota": "Válida para calafate, frambuesa, frutos patagónicos y ruibarbo."
    },
    {
      "nombre": "Promo 2 licores · 250 cc",
      "variantes": [
        {
          "etiqueta": "Promo",
          "precio": 28000
        }
      ]
    },
    {
      "nombre": "Promo 3 licores · 250 cc",
      "variantes": [
        {
          "etiqueta": "Promo",
          "precio": 40000
        }
      ]
    },
    {
      "nombre": "Faro + base + 3 dulces",
      "variantes": [
        {
          "etiqueta": "Set",
          "precio": 35000
        }
      ]
    },
    {
      "nombre": "Muñeco de nieve + 3 dulces",
      "variantes": [
        {
          "etiqueta": "Set",
          "precio": 35000
        }
      ]
    },
    {
      "nombre": "Tren + vagón + 3 dulces",
      "variantes": [
        {
          "etiqueta": "Set",
          "precio": 35000
        }
      ]
    },
    {
      "nombre": "Trineo + 3 dulces",
      "variantes": [
        {
          "etiqueta": "Set",
          "precio": 35000
        }
      ]
    },
    {
      "nombre": "Carpintero + 3 dulces",
      "variantes": [
        {
          "etiqueta": "Set",
          "precio": 35000
        }
      ]
    },
    {
      "nombre": "Desdemona + 3 dulces",
      "variantes": [
        {
          "etiqueta": "Set",
          "precio": 45000
        }
      ]
    },
    {
      "nombre": "Individuales + dulce o licor al lado",
      "variantes": [
        {
          "etiqueta": "Con dulce 40 g",
          "precio": 12000
        },
        {
          "etiqueta": "Con licor 100 cc",
          "precio": 15000
        }
      ]
    },
    {
      "nombre": "Pingüino, castor y zorro con dulce adentro",
      "variantes": [
        {
          "etiqueta": "Con dulce 40 g",
          "precio": 16000
        }
      ]
    },
    {
      "nombre": "Pingüino + licor",
      "variantes": [
        {
          "etiqueta": "Licor 250 cc",
          "precio": 22000
        },
        {
          "etiqueta": "Licor 100 cc",
          "precio": 15000
        }
      ]
    }
  ]
};

/* ----------------------- Render Helpers ----------------------- */
const menuI18n = window.MenuI18n;
const translate = text => menuI18n.t(text);
const panels = {
  "panaderia": document.getElementById("panel-panaderia"),
  "confiteria": document.getElementById("panel-confiteria"),
  "pasteleria": document.getElementById("panel-pasteleria"),
  "dulces": document.getElementById("panel-dulces"),
  "cafeteria": document.getElementById("panel-cafeteria"),
  "bebidas": document.getElementById("panel-bebidas"),
  "sin-tacc": document.getElementById("panel-sin-tacc"),
};


const searchInput = document.getElementById("product-search");
const clearSearchButton = document.getElementById("clear-search");
const searchArea = document.getElementById("search-area");
const searchStatus = document.getElementById("search-status");
const tabsWrap = document.querySelector(".tabs-wrap");
const navigationShell = document.getElementById("navigation-shell");
const categoryToggle = document.getElementById("category-toggle");
const tabButtons = Array.from(document.querySelectorAll('[role="tab"]'));
const tabPanels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
const categoryKeys = ["panaderia", "confiteria", "pasteleria", "dulces", "cafeteria", "bebidas", "sin-tacc"];
const categoryNames = {panaderia:"Panadería", confiteria:"Confitería", pasteleria:"Pastelería", dulces:"Regionales", cafeteria:"Cafetería", bebidas:"Bebidas", "sin-tacc":"Sin TACC"};
const mobileQuery = window.matchMedia("(max-width: 720px)");
panels.search = document.getElementById("search-results");
let activeCategory = "panaderia";
let categoriesOpen = false;
let compactNavigation = false;
let navigationFrame = null;

function formatPrice(price) {
  return typeof price === "number" ? `$ ${new Intl.NumberFormat("es-AR").format(price)}` : price;
}
function whatsappUrl(item, variant) {
  let message;
  if (item && variant) {
    message = `${translate("Hola, quisiera consultar por:")}\n${translate(item.nombre)}\n${translate(variant.etiqueta)}\n${translate("Precio en el menú:")} ${formatPrice(variant.precio)} ARS`;
    // Mantener la identificación original para que el equipo reconozca el producto.
    if (menuI18n.getLanguage() !== "es") message += `\n(${item.nombre} · ${variant.etiqueta})`;
  } else {
    message = translate("Hola, quisiera hacer un pedido. ¿Me ayudan?");
  }
  return `https://wa.me/5492964658500?text=${encodeURIComponent(message)}`;
}

function renderCategory(nombreCategoria, targetId, override) {
  const list = override || DATA[nombreCategoria] || [];
  const mount = panels[targetId];
  if (!mount) return;
  const grid = document.createElement("div");
  grid.className = "cards";
  let currentGroup = null;
  list.forEach(item => {
    if (item.grupo && item.grupo !== currentGroup && targetId !== "search") {
      currentGroup = item.grupo;
      const groupTitle = document.createElement("h2");
      groupTitle.className = "group-title";
      groupTitle.textContent = translate(item.grupo);
      grid.appendChild(groupTitle);
    }
    const card = document.createElement("article");
    card.className = "card";
    if (item.img) {
      const figure = document.createElement("figure");
      figure.className = "card-media";
      const img = document.createElement("img");
      img.src = item.img;
      img.alt = translate(item.nombre || "");
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", () => figure.remove());
      figure.appendChild(img);
      card.appendChild(figure);
    }
    if (targetId === "search") {
      const category = document.createElement("p");
      category.className = "result-category";
      category.textContent = [translate(item.searchCategory), item.grupo].filter(Boolean).join(" · ");
      card.appendChild(category);
    }
    const title = document.createElement("h3");
    title.textContent = translate(item.nombre || "");
    card.appendChild(title);
    if (item.descripcion) {
      const description = document.createElement("p");
      description.className = "product-description";
      description.textContent = translate(item.descripcion);
      card.appendChild(description);
    }
    if (Array.isArray(item.variantes) && item.variantes.length) {
      const variants = document.createElement("div");
      variants.className = "variants";
      item.variantes.forEach(v => {
        const row = document.createElement("a");
        row.className = "variant";
        row.href = whatsappUrl(item, v);
        row.target = "_blank";
        row.rel = "noopener noreferrer";
        row.setAttribute("aria-label", `${translate("Consultar por WhatsApp")}: ${translate(item.nombre)}, ${translate(v.etiqueta)}, ${formatPrice(v.precio)} ARS`);
        const label = document.createElement("span");
        label.className = "variant-label";
        const variantLabel = item.nombre === "Dulce de leche" && menuI18n.getLanguage() !== "es" && ["Dulce 200 g", "Dulce 40 g"].includes(v.etiqueta) ? v.etiqueta.replace("Dulce ", "Dulce de leche · ") : v.etiqueta;
        label.textContent = translate(variantLabel);
        const price = document.createElement("span");
        price.className = "variant-price";
        price.textContent = formatPrice(v.precio);
        const contact = document.createElement("span");
        contact.className = "variant-contact";
        contact.textContent = translate("Consultar");
        contact.setAttribute("aria-hidden", "true");
        row.append(label, price, contact);
        variants.appendChild(row);
      });
      card.appendChild(variants);
      if (item.nota) {
        const note = document.createElement("p");
        note.className = "note";
        note.textContent = translate(item.nota);
        card.appendChild(note);
      }
    }
    grid.appendChild(card);
  });
  if (targetId === "sin-tacc") {
    const stock = document.createElement("p");
    stock.id = "sin-tacc-stock-note";
    stock.className = "stock-note";
    stock.textContent = translate("Productos sujetos a stock.");
    mount.replaceChildren(stock, grid);
  } else mount.replaceChildren(grid);
}

function renderMenu() {
  ["Panadería","Confitería","Pastelería","Regionales","Cafetería","Bebidas","SIN TACC"].forEach((name,index) => renderCategory(name, categoryKeys[index]));
}
function normalizeSearch(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase().trim();
}
function applySearch() {
  const query = normalizeSearch(searchInput.value);
  clearSearchButton.hidden = !query;
  searchArea.hidden = !query;
  tabPanels.forEach(p => {
    const isActive = !query && p.id === `panel-${activeCategory}`;
    p.hidden = !isActive;
    p.classList.toggle("is-active", isActive);
  });
  tabButtons.forEach(b => {
    const selected = !query && b.dataset.target === activeCategory;
    b.setAttribute("aria-selected", String(selected));
    b.classList.toggle("is-active", selected);
  });
  if (query) {
    const terms = query.split(/\s+/);
    let matches = [];
    const directMatches = [];
    Object.entries(DATA).forEach(([category, items]) => items.forEach(item => {
      const displayCategory = category === "Confitería" ? "Confitería" : category === "SIN TACC" ? "Sin TACC" : category;
      const text = normalizeSearch([item.nombre,translate(item.nombre),displayCategory,translate(displayCategory),item.grupo,item.descripcion, ...(item.variantes || []).flatMap(v => [v.etiqueta,translate(v.etiqueta)])].filter(Boolean).join(" "));
      const result = {...item,searchCategory:displayCategory};
      if (terms.every(term => text.includes(term))) matches.push(result);
      const directText = normalizeSearch([item.nombre,translate(item.nombre),...(item.variantes || []).flatMap(v => [v.etiqueta,translate(v.etiqueta)])].join(" | "));
      if (directText.includes(query)) directMatches.push(result);
    }));
    if (directMatches.length) matches = directMatches;
    if (matches.length) renderCategory(null, "search", matches);
    else {
      const empty = document.createElement("p");
      empty.className = "empty-results";
      empty.textContent = translate("No encontramos ese producto. Probá con otra palabra o elegí una categoría.");
      panels.search.replaceChildren(empty);
    }
    const countText = matches.length === 1 ? translate("1 producto encontrado.") : translate("{count} productos encontrados.").replace("{count}", String(matches.length));
    searchStatus.textContent = countText;
  } else {
    panels.search.replaceChildren();
    searchStatus.textContent = "";
  }
  updateCategoryControl();
}
function activateTab(key, setHash = true, moveFocus = false) {
  if (!categoryKeys.includes(key)) return;
  activeCategory = key;
  searchInput.value = "";
  categoriesOpen = false;
  tabButtons.forEach(btn => {
    const isActive = btn.dataset.target === key;
    btn.classList.toggle("is-active", isActive);
    btn.tabIndex = isActive ? 0 : -1;
    if (isActive && moveFocus) btn.focus({preventScroll:true});
  });
  applySearch();
  if (setHash) history.replaceState(null, "", `#${key}`);
  syncNavigationOffsets();
}
function initFromHash() {
  const hash = location.hash.slice(1);
  const key = hash === "sandwich-heladera" ? "confiteria" : hash === "regionales" ? "dulces" : hash;
  activateTab(categoryKeys.includes(key) ? key : "panaderia", false);
}
tabButtons.forEach(button => {
  button.addEventListener("click", () => {
    const wasCompact = compactNavigation;
    activateTab(button.dataset.target, true, !wasCompact);
    if (wasCompact) {
      const panel = panels[activeCategory];
      requestAnimationFrame(() => {
        panel.focus({preventScroll:true});
        panel.scrollIntoView({block:"start", behavior: prefersReducedMotion() ? "auto" : "smooth"});
      });
    }
  });
  button.addEventListener("keydown", event => {
    const idx = tabButtons.indexOf(button);
    const keys = {ArrowRight:(idx+1)%tabButtons.length, ArrowLeft:(idx+tabButtons.length-1)%tabButtons.length, Home:0, End:tabButtons.length-1};
    if (keys[event.key] !== undefined) {
      event.preventDefault();
      activateTab(tabButtons[keys[event.key]].dataset.target, true, true);
    }
  });
});
function prefersReducedMotion() { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
function updateCategoryControl() {
  tabsWrap.classList.toggle("is-compact", compactNavigation);
  tabsWrap.classList.toggle("is-open", categoriesOpen);
  categoryToggle.setAttribute("aria-expanded", String(!compactNavigation || categoriesOpen));
  document.getElementById("current-category").textContent = searchInput.value.trim() ? translate("Resultados") : translate(categoryNames[activeCategory]);
  document.getElementById("category-toggle-label").textContent = translate(categoriesOpen ? "Ocultar categorías" : "Ver categorías");
}
categoryToggle.addEventListener("click", () => {
  categoriesOpen = !categoriesOpen;
  updateCategoryControl();
  syncNavigationOffsets();
});
tabsWrap.addEventListener("keydown", event => {
  if (event.key === "Escape" && categoriesOpen) {
    categoriesOpen = false;
    updateCategoryControl();
    categoryToggle.focus();
    syncNavigationOffsets();
  }
});
document.getElementById("focus-search").addEventListener("click", () => {
  categoriesOpen = false;
  updateCategoryControl();
  searchInput.scrollIntoView({block:"center",behavior:prefersReducedMotion()?"auto":"smooth"});
  searchInput.focus({preventScroll:true});
});
searchInput.addEventListener("input", applySearch);
searchInput.addEventListener("keydown", event => {
  if (event.key === "Escape") { searchInput.value = ""; applySearch(); }
});
clearSearchButton.addEventListener("click", () => {
  searchInput.value = "";
  applySearch();
  searchInput.focus();
});
document.querySelector(".brand").addEventListener("click", event => {
  event.preventDefault();
  activateTab("panaderia");
  compactNavigation = false;
  categoriesOpen = false;
  updateCategoryControl();
  window.scrollTo({top:0,behavior:prefersReducedMotion()?"auto":"smooth"});
});
window.addEventListener("hashchange", () => { if (location.hash !== "#main") initFromHash(); });

function applyLanguageUI() {
  const language = menuI18n.getLanguage();
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(e => { e.textContent = translate(e.dataset.i18n); });
  [["data-i18n-aria-label","aria-label"],["data-i18n-alt","alt"],["data-i18n-content","content"],["data-i18n-placeholder","placeholder"]].forEach(([source,target]) => {
    document.querySelectorAll(`[${source}]`).forEach(e => e.setAttribute(target, translate(e.getAttribute(source))));
  });
  document.querySelectorAll("[data-language]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
  document.getElementById("language-status").textContent = translate("Idioma seleccionado: Español");
  document.querySelectorAll("[data-whatsapp-generic]").forEach(link => { link.href = whatsappUrl(); });
}
document.querySelectorAll("[data-language]").forEach(button => button.addEventListener("click", () => menuI18n.setLanguage(button.dataset.language)));
menuI18n.subscribe(() => {
  applyLanguageUI();
  renderMenu();
  applySearch();
  measureExpandedNavigation();
});

function measureExpandedNavigation() {
  if (mobileQuery.matches) {
    const compact = tabsWrap.classList.contains("is-compact");
    tabsWrap.classList.remove("is-compact");
    navigationShell.style.minHeight = `${Math.ceil(tabsWrap.getBoundingClientRect().height)}px`;
    tabsWrap.classList.toggle("is-compact", compact);
  } else {
    navigationShell.style.minHeight = "";
    compactNavigation = false;
    categoriesOpen = false;
  }
  syncNavigationOffsets();
}
function syncNavigationOffsets() {
  if (navigationFrame !== null) return;
  navigationFrame = requestAnimationFrame(() => {
    navigationFrame = null;
    if (mobileQuery.matches) {
      const top = navigationShell.getBoundingClientRect().top + window.scrollY;
      const end = top + navigationShell.offsetHeight;
      if (!compactNavigation && window.scrollY > end) compactNavigation = true;
      else if (compactNavigation && window.scrollY < top - 16) { compactNavigation = false; categoriesOpen = false; }
    } else compactNavigation = false;
    updateCategoryControl();
    const root = document.documentElement.style;
    root.setProperty("--header-offset", mobileQuery.matches ? "0px" : `${Math.ceil(document.querySelector("header").getBoundingClientRect().height)}px`);
    root.setProperty("--tabs-offset", `${Math.ceil(tabsWrap.getBoundingClientRect().height)}px`);
  });
}
window.addEventListener("scroll", syncNavigationOffsets, {passive:true});
window.addEventListener("resize", measureExpandedNavigation, {passive:true});
renderMenu();
initFromHash();
applyLanguageUI();
measureExpandedNavigation();
if (document.fonts) document.fonts.ready.then(measureExpandedNavigation);
