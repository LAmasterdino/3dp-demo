/*
 * FlowPrint – zentrale Inhaltskonfiguration
 * ---------------------------------------------------------------
 * Modelle hinzufügen/bearbeiten: den Eintrag im Array MODELS ändern.
 * Seiten werden automatisch über ?site=1 bis ?site=20 (bzw. ID) geöffnet.
 * Bilder liegen standardmäßig in assets/models/model-XX/.
 * coverImage = Kachelbild in der Übersicht; detailImages = Bild(er) auf der Detailseite.
 * Die Pfade sind relativ zur index.html und können hier frei geändert werden.
 */
window.FLOWPRINT_CONFIG = {
  brand: "FlowPrint",
  profileName: "TimS",
  avatar: "assets/avatar.svg",
  imageRoot: "assets/models",
  homeColumns: [
    [2, 4, 6, 8, 10, 12, 14, 16, 18, 20],
    [3, 1, 5, 7, 9, 11, 13, 15, 17, 19]
  ],
  models: [
    {
      "id": 1,
      "title": "Abziehbare Bananen-Fidget im Taschenformat V2 (Standard & XL)",
      "creator": "TimS",
      "category": "Spielzeug & Spiele/Sonstige",
      "likes": "193",
      "saves": "205",
      "downloads": "448",
      "views": "4.5K",
      "tag": "Favorisiertes Modell",
      "description": "Entdecke die Pocket-Size Peelable Banana Fidget V2 – eine kleine, abziehbare Banane zum Spielen und Entspannen. Die einzelnen Schalen lassen sich bewegen und wieder anlegen.",
      "color": "#f7d500",
      "coverImage": "assets/models/model-01/cover.jpg",
      "detailImages": [
        "assets/models/model-01/detail.jpg"
      ]
    },
    {
      "id": 2,
      "title": "Weihnachtsengel mit Stern-Fidget",
      "creator": "REIBAU LAB",
      "category": "Spielzeug & Spiele/Dekoration",
      "likes": "309",
      "saves": "172",
      "downloads": "621",
      "views": "6.2K",
      "tag": "Beliebtes Modell",
      "description": "Ein kleiner Weihnachtsengel mit gestuften Flügeln, Heiligenschein und beweglichem Stern. Ein dekoratives Druckprojekt für die Winterzeit.",
      "color": "#f3f0e9",
      "coverImage": "assets/models/model-02/cover.jpg",
      "detailImages": [
        "assets/models/model-02/detail.svg"
      ]
    },
    {
      "id": 3,
      "title": "Mustang Fastback 67 Bausatzkarte",
      "creator": "BondFire",
      "category": "Modellbau/Fahrzeuge",
      "likes": "114",
      "saves": "89",
      "downloads": "276",
      "views": "2.8K",
      "tag": "Bausatz",
      "description": "Ein klassischer Fastback als kompakter Steckbausatz. Die Teile sind übersichtlich angeordnet und lassen sich ohne Kleber zusammenbauen.",
      "color": "#1464bb",
      "coverImage": "assets/models/model-03/cover.jpg",
      "detailImages": [
        "assets/models/model-03/detail.svg"
      ]
    },
    {
      "id": 4,
      "title": "Lebkuchen-Männchen Lichtschalter-Deko",
      "creator": "LayerCraft",
      "category": "Haus & Wohnen/Dekoration",
      "likes": "286",
      "saves": "201",
      "downloads": "510",
      "views": "5.1K",
      "tag": "Saisonales Modell",
      "description": "Fröhliche Lebkuchen-Dekoration mit Schal und Weihnachtsmütze. Passt als freundlicher Blickfang auf eine passende Schalterabdeckung.",
      "color": "#b96a31",
      "coverImage": "assets/models/model-04/cover.jpg",
      "detailImages": [
        "assets/models/model-04/detail.svg"
      ]
    },
    {
      "id": 5,
      "title": "Flexi-Drache – Gelenkfigur",
      "creator": "PrintNest",
      "category": "Spielzeug & Spiele/Figuren",
      "likes": "512",
      "saves": "348",
      "downloads": "1.2K",
      "views": "12K",
      "tag": "Flexi-Modell",
      "description": "Ein beweglicher Fantasiedrache mit segmentiertem Körper und ausdrucksstarken Flügeln. Ideal als Schreibtisch-Begleiter.",
      "color": "#2e9b71",
      "coverImage": "assets/models/model-05/cover.svg",
      "detailImages": [
        "assets/models/model-05/detail.svg"
      ]
    },
    {
      "id": 6,
      "title": "Mini-Pflanzgefäß „Pebble“",
      "creator": "MakersRoom",
      "category": "Haus & Wohnen/Pflanzgefäße",
      "likes": "98",
      "saves": "73",
      "downloads": "164",
      "views": "1.7K",
      "tag": "Wohnaccessoire",
      "description": "Ein kleines geripptes Pflanzgefäß mit weichen Rundungen für Sukkulenten und kleine Stecklinge.",
      "color": "#d7a982",
      "coverImage": "assets/models/model-06/cover.svg",
      "detailImages": [
        "assets/models/model-06/detail.svg"
      ]
    },
    {
      "id": 7,
      "title": "Retro-Controller Schlüsselanhänger",
      "creator": "PixelForge",
      "category": "Spielzeug & Spiele/Accessoires",
      "likes": "143",
      "saves": "102",
      "downloads": "238",
      "views": "2.4K",
      "tag": "Kleines Druckprojekt",
      "description": "Miniatur-Controller als Schlüsselanhänger. Knöpfe und Steuerkreuz sind als Details ausgearbeitet.",
      "color": "#444a56",
      "coverImage": "assets/models/model-07/cover.svg",
      "detailImages": [
        "assets/models/model-07/detail.svg"
      ]
    },
    {
      "id": 8,
      "title": "Mondlicht LED-Lampenschirm",
      "creator": "StudioLayer",
      "category": "Licht & Beleuchtung/Lampen",
      "likes": "387",
      "saves": "264",
      "downloads": "798",
      "views": "8.3K",
      "tag": "Lichtobjekt",
      "description": "Ein dekorativer Lampenschirm mit Mondphasen-Motiv. Für eine passende LED-Lichtquelle vorgesehen.",
      "color": "#c9d4eb",
      "coverImage": "assets/models/model-08/cover.svg",
      "detailImages": [
        "assets/models/model-08/detail.svg"
      ]
    },
    {
      "id": 9,
      "title": "Modularer Schreibtisch-Organizer",
      "creator": "DeskLab",
      "category": "Büro/Büroorganisation",
      "likes": "221",
      "saves": "190",
      "downloads": "430",
      "views": "4.3K",
      "tag": "Praktisch",
      "description": "Modulare Ablage für Stifte, Kleinteile und Zubehör. Die einzelnen Einsätze können flexibel angeordnet werden.",
      "color": "#e8a34d",
      "coverImage": "assets/models/model-09/cover.svg",
      "detailImages": [
        "assets/models/model-09/detail.svg"
      ]
    },
    {
      "id": 10,
      "title": "Kleiner Flexi-Oktopus",
      "creator": "SeaPrints",
      "category": "Spielzeug & Spiele/Figuren",
      "likes": "604",
      "saves": "422",
      "downloads": "1.5K",
      "views": "15K",
      "tag": "Flexi-Modell",
      "description": "Ein kleiner Oktopus mit beweglichen Tentakeln und freundlichem Gesicht. Ein beliebtes kleines Druckprojekt.",
      "color": "#d66caa",
      "coverImage": "assets/models/model-10/cover.svg",
      "detailImages": [
        "assets/models/model-10/detail.svg"
      ]
    },
    {
      "id": 11,
      "title": "Spiral-Vase „Twist“",
      "creator": "LayerHouse",
      "category": "Haus & Wohnen/Vasen",
      "likes": "174",
      "saves": "141",
      "downloads": "389",
      "views": "3.9K",
      "tag": "Dekoration",
      "description": "Eine schlanke Vase mit spiralförmiger Oberfläche. Für Trockenblumen oder als dekoratives Objekt.",
      "color": "#63a8a0",
      "coverImage": "assets/models/model-11/cover.svg",
      "detailImages": [
        "assets/models/model-11/detail.svg"
      ]
    },
    {
      "id": 12,
      "title": "Mini-Roboter mit beweglichen Armen",
      "creator": "BotWorks",
      "category": "Spielzeug & Spiele/Figuren",
      "likes": "267",
      "saves": "176",
      "downloads": "553",
      "views": "5.6K",
      "tag": "Bewegliches Modell",
      "description": "Ein kompakter Roboter mit beweglichen Armen und klaren geometrischen Formen.",
      "color": "#8b9db2",
      "coverImage": "assets/models/model-12/cover.svg",
      "detailImages": [
        "assets/models/model-12/detail.svg"
      ]
    },
    {
      "id": 13,
      "title": "Feder-Lesezeichen",
      "creator": "PaperPrint",
      "category": "Büro/Accessoires",
      "likes": "76",
      "saves": "60",
      "downloads": "190",
      "views": "1.9K",
      "tag": "Schneller Druck",
      "description": "Ein leichtes Lesezeichen in Federform mit feinen Linien und schmaler Silhouette.",
      "color": "#d8a85f",
      "coverImage": "assets/models/model-13/cover.svg",
      "detailImages": [
        "assets/models/model-13/detail.svg"
      ]
    },
    {
      "id": 14,
      "title": "Getriebewürfel Fidget",
      "creator": "MechMakers",
      "category": "Spielzeug & Spiele/Fidget",
      "likes": "331",
      "saves": "248",
      "downloads": "742",
      "views": "7.4K",
      "tag": "Fidget",
      "description": "Ein kompakter Fidget-Würfel mit sichtbaren Zahnrädern und ineinandergreifenden Elementen.",
      "color": "#9098a2",
      "coverImage": "assets/models/model-14/cover.svg",
      "detailImages": [
        "assets/models/model-14/detail.svg"
      ]
    },
    {
      "id": 15,
      "title": "Kleine Tisch-Rakete",
      "creator": "OrbitPrint",
      "category": "Spielzeug & Spiele/Dekoration",
      "likes": "128",
      "saves": "91",
      "downloads": "279",
      "views": "2.9K",
      "tag": "Dekoration",
      "description": "Eine kleine Rakete mit Flossen und Bullauge – als Deko oder kleines Geschenk.",
      "color": "#dd654d",
      "coverImage": "assets/models/model-15/cover.svg",
      "detailImages": [
        "assets/models/model-15/detail.svg"
      ]
    },
    {
      "id": 16,
      "title": "Kabelclip für Kopfhörer",
      "creator": "CableCare",
      "category": "Werkzeuge & Zubehör/Organisation",
      "likes": "54",
      "saves": "42",
      "downloads": "132",
      "views": "1.3K",
      "tag": "Nützliches Zubehör",
      "description": "Ein kleiner Clip hält Kopfhörerkabel ordentlich zusammen und verhindert Verknoten.",
      "color": "#34383f",
      "coverImage": "assets/models/model-16/cover.svg",
      "detailImages": [
        "assets/models/model-16/detail.svg"
      ]
    },
    {
      "id": 17,
      "title": "Sitzende Katzen-Figur",
      "creator": "TinyTails",
      "category": "Spielzeug & Spiele/Figuren",
      "likes": "204",
      "saves": "153",
      "downloads": "421",
      "views": "4.2K",
      "tag": "Tierfigur",
      "description": "Eine minimalistische Katze in sitzender Pose mit sanft gerundeten Formen.",
      "color": "#b8a8a1",
      "coverImage": "assets/models/model-17/cover.svg",
      "detailImages": [
        "assets/models/model-17/detail.svg"
      ]
    },
    {
      "id": 18,
      "title": "Schneeflocken-Anhänger Set",
      "creator": "WinterPrint",
      "category": "Haus & Wohnen/Saisonales",
      "likes": "183",
      "saves": "127",
      "downloads": "357",
      "views": "3.6K",
      "tag": "Saisonales Modell",
      "description": "Ein Set aus filigranen Schneeflocken-Anhängern für Fenster, Zweige oder Geschenke.",
      "color": "#8bc7df",
      "coverImage": "assets/models/model-18/cover.svg",
      "detailImages": [
        "assets/models/model-18/detail.svg"
      ]
    },
    {
      "id": 19,
      "title": "Faltbarer Smartphone-Ständer",
      "creator": "EverydayPrint",
      "category": "Werkzeuge & Zubehör/Alltag",
      "likes": "293",
      "saves": "213",
      "downloads": "680",
      "views": "6.8K",
      "tag": "Alltagshelfer",
      "description": "Ein kompakter, klappbarer Ständer für Smartphone oder kleines Tablet.",
      "color": "#a5a9ae",
      "coverImage": "assets/models/model-19/cover.svg",
      "detailImages": [
        "assets/models/model-19/detail.svg"
      ]
    },
    {
      "id": 20,
      "title": "Geometrisches Steck-Puzzle",
      "creator": "PuzzleLab",
      "category": "Spielzeug & Spiele/Puzzle",
      "likes": "155",
      "saves": "110",
      "downloads": "318",
      "views": "3.2K",
      "tag": "Knobelspiel",
      "description": "Ein geometrisches Steck-Puzzle aus wenigen Teilen. Die Form lädt zum Ausprobieren und Kombinieren ein.",
      "color": "#6b83c6",
      "coverImage": "assets/models/model-20/cover.svg",
      "detailImages": [
        "assets/models/model-20/detail.svg"
      ]
    }
  ]
};
