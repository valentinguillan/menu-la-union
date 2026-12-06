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

function renderCategory(nombreCategoria, targetId){
  const list = DATA[nombreCategoria] || [];
  const mount = panels[targetId];
  if(!mount) return;

  const grid = document.createElement("div");
  grid.className = "cards";

  let currentGroup = null;

  list.forEach(item => {
    if (item.grupo && item.grupo !== currentGroup) {
      currentGroup = item.grupo;
      const groupTitle = document.createElement("h2");
      groupTitle.className = "group-title";
      groupTitle.textContent = translate(item.grupo);
      grid.appendChild(groupTitle);
    }

    const card = document.createElement("article");
    card.className = "card";

    // Imagen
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

    // Título
    const title = document.createElement("h3");
    title.textContent = translate(item.nombre || "");
    card.appendChild(title);

    // Las descripciones se agregan únicamente con información confirmada.
    if (item.descripcion) {
      const description = document.createElement("p");
      description.className = "product-description";
      description.textContent = translate(item.descripcion);
      card.appendChild(description);
    }

    // Variantes con precio
    if (Array.isArray(item.variantes) && item.variantes.length){
      const variants = document.createElement("div");
      variants.className = "variants";
      item.variantes.forEach(v => {
        const row = document.createElement("div");
        row.className = "variant";

        const label = document.createElement("span");
        label.className = "variant-label";
        const variantLabel = item.nombre === "Dulce de leche"
          && menuI18n.getLanguage() !== "es"
          && ["Dulce 200 g", "Dulce 40 g"].includes(v.etiqueta)
          ? v.etiqueta.replace("Dulce ", "Dulce de leche · ")
          : v.etiqueta;
        label.textContent = translate(variantLabel);

        const price = document.createElement("span");
        price.className = "variant-price";
        price.textContent = typeof v.precio === "number"
          ? `$ ${new Intl.NumberFormat("es-AR").format(v.precio)}`
          : v.precio;

        row.append(label, price);
        variants.appendChild(row);
      });
      card.appendChild(variants);
      if (item.nota) {
        const note = document.createElement("p");
        note.className = "note";
        note.textContent = translate(item.nota);
        card.appendChild(note);
      }
    } else {
      const note = document.createElement("p");
      note.className = "note";
      note.textContent = "—";
      card.appendChild(note);
    }

    grid.appendChild(card);
  });

  if (targetId === "sin-tacc") {
    const stockNote = document.createElement("p");
    stockNote.id = "sin-tacc-stock-note";
    stockNote.className = "stock-note";
    stockNote.textContent = translate("Productos sujetos a stock.");
    mount.replaceChildren(stockNote, grid);
  } else {
    mount.replaceChildren(grid);
  }
}

function renderMenu() {
  renderCategory("Panadería", "panaderia");
  renderCategory("Confitería", "confiteria");
  renderCategory("Pastelería", "pasteleria");
  renderCategory("Regionales", "dulces");
  renderCategory("Cafetería", "cafeteria");
  renderCategory("Bebidas", "bebidas");
  renderCategory("SIN TACC", "sin-tacc");
}

renderMenu();

/* ----------------------- Tabs accesibles ----------------------- */
const tabButtons = Array.from(document.querySelectorAll('[role="tab"]'));
const tabPanels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

function activateTab(targetKey, setHash=true, moveFocus=false){
  tabButtons.forEach(btn => {
    const isActive = btn.dataset.target === targetKey;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
    btn.tabIndex = isActive ? 0 : -1;
    if(isActive && moveFocus){
      btn.focus({preventScroll:true});
      const tabList = btn.closest(".tabs");
      if (tabList && tabList.scrollWidth > tabList.clientWidth + 1) {
        btn.scrollIntoView({behavior:"smooth", block:"nearest", inline:"center"});
      }
    }
  });
  tabPanels.forEach(p => {
    const isActive = p.id === `panel-${targetKey}`;
    p.classList.toggle("is-active", isActive);
    p.hidden = !isActive;
  });
  if(setHash) history.replaceState(null, "", `#${targetKey}`);
}

function handleClickTab(e){
  const key = e.currentTarget.dataset.target;
  activateTab(key, true, true);
}
tabButtons.forEach(b => b.addEventListener("click", handleClickTab));

function onTabKeydown(e){
  const idx = tabButtons.indexOf(e.currentTarget);
  if(idx === -1) return;
  let nextIdx = idx;
  switch(e.key){
    case "ArrowRight": nextIdx = (idx + 1) % tabButtons.length; break;
    case "ArrowLeft": nextIdx = (idx - 1 + tabButtons.length) % tabButtons.length; break;
    case "Home": nextIdx = 0; break;
    case "End": nextIdx = tabButtons.length - 1; break;
    default: return;
  }
  e.preventDefault();
  const next = tabButtons[nextIdx];
  activateTab(next.dataset.target, true, true);
}
tabButtons.forEach(b => b.addEventListener("keydown", onTabKeydown));

function initFromHash(){
  const hash = (location.hash || "").replace("#","");
  const valid = ["panaderia","confiteria","pasteleria","dulces","cafeteria","bebidas","sin-tacc"];
  if(hash === "sandwich-heladera"){ activateTab("confiteria", false); }
  else if(hash === "regionales"){ activateTab("dulces", false); }
  else if(valid.includes(hash)){ activateTab(hash, false); }
  else { activateTab("panaderia", false); }
}
window.addEventListener("hashchange", initFromHash);
initFromHash();

/* ----------------------- Selección de idioma ----------------------- */
function applyLanguageUI() {
  const language = menuI18n.getLanguage();
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = translate(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
    element.setAttribute("aria-label", translate(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll("[data-i18n-alt]").forEach(element => {
    element.setAttribute("alt", translate(element.dataset.i18nAlt));
  });
  document.querySelectorAll("[data-i18n-content]").forEach(element => {
    element.setAttribute("content", translate(element.dataset.i18nContent));
  });
  document.querySelectorAll("[data-language]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
  document.getElementById("language-status").textContent = translate("Idioma seleccionado: Español");
}

document.querySelectorAll("[data-language]").forEach(button => {
  button.addEventListener("click", () => menuI18n.setLanguage(button.dataset.language));
});
menuI18n.subscribe(() => {
  applyLanguageUI();
  renderMenu();
});
applyLanguageUI();


/* Mantener los productos visibles bajo la navegación, incluso al cambiar de idioma. */
const navigationHeader = document.querySelector(".site-header");
const navigationTabs = document.querySelector(".tabs-wrap");
let navigationFrame = null;
function syncNavigationOffsets() {
  if (navigationFrame !== null) return;
  navigationFrame = requestAnimationFrame(() => {
    navigationFrame = null;
    const rootStyle = document.documentElement.style;
    for (const [variable, element] of [["--header-offset", navigationHeader], ["--tabs-offset", navigationTabs]]) {
      if (!element) continue;
      const height = `${Math.ceil(element.getBoundingClientRect().height)}px`;
      if (rootStyle.getPropertyValue(variable) !== height) rootStyle.setProperty(variable, height);
    }
  });
}
if (typeof ResizeObserver !== "undefined") {
  const navigationObserver = new ResizeObserver(syncNavigationOffsets);
  if (navigationHeader) navigationObserver.observe(navigationHeader);
  if (navigationTabs) navigationObserver.observe(navigationTabs);
}
window.addEventListener("resize", syncNavigationOffsets, {passive:true});
menuI18n.subscribe(syncNavigationOffsets);
if (document.fonts) document.fonts.ready.then(syncNavigationOffsets);
syncNavigationOffsets();
