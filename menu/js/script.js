const menuItems = [
  {
    id: 1,
    num: 1,
    name: "Pizza Margherita",
    price: "5,50€",
    description:
      "Klasika z paradajkovej drte, syra a oregána. Jednoduchá a dokonalá.",
    image: "images/pizza-margherita.webp",
  },
  {
    id: 2,
    num: 18,
    name: "Pizza Sogno",
    price: "8,90€",
    description:
      "Saláma a kuracie mäso s paradajkami a kukuricou — poriadne sýta pizza.",
    image: "images/pizza-carnivore.webp",
  },
  {
    id: 3,
    num: 24,
    name: "Pizza Basilico",
    price: "7,40€",
    description:
      "Bezmäsitá pizza s paradajkami, čiernymi olivami a čerstvou bazalkou.",
    image: "images/pizza-vegetarian.webp",
  },
  {
    id: 4,
    num: 11,
    name: "Pizza Quatro Formaggi",
    price: "9,30€",
    description:
      "Päť syrov na kyslej smotane — Eidam, Mozzarella, údený syr, Niva a Hermelín.",
    image: "images/pizza-quattro-formaggi.webp",
  },
  {
    id: 5,
    num: 67,
    name: "Špagety Carbonara",
    price: "6,80€",
    description:
      "Krémové talianske cestoviny so slaninou, vajcom a parmezánom.",
    image: "images/spaghetti-carbonara.webp",
  },
];

const drinks = [
  {
    group: "Nealko nápoje",
    items: [
      {
        c: "600",
        name: "Coca-Cola, Coca-Cola Zero, Fanta, Sprite",
        vol: "0,20 l",
        price: "1,90€",
      },
      {
        c: "601",
        name: "Tonic Kinley, Ginger Ale, Bitter Rose, Lemon",
        vol: "0,25 l",
        price: "2,00€",
      },
      {
        c: "602",
        name: "Vinea",
        note: "biela, červená",
        vol: "0,25 l",
        price: "1,90€",
      },
      {
        c: "603",
        name: "Džús Cappy",
        note: "podľa ponuky",
        vol: "0,25 l",
        price: "2,00€",
      },
      {
        c: "606",
        name: "Fuzetea ľadový čaj",
        note: "podľa ponuky",
        vol: "0,25 l",
        price: "1,90€",
      },
      {
        c: "607",
        name: "Čerstvá šťava",
        note: "pomaranč, grep",
        vol: "0,10 l",
        price: "1,50€",
      },
      {
        c: "610",
        name: "Minerálka Romerquelle",
        note: "perlivá, jemne perlivá, neperlivá",
        vol: "0,33 l",
        price: "1,70€",
      },
      {
        c: "611",
        name: "Romerquelle ochutená",
        note: "podľa ponuky",
        vol: "0,33 l",
        price: "1,70€",
      },
      { c: "612", name: "Sóda", vol: "0,10 l", price: "0,20€" },
      { c: "613", name: "Citronáda", vol: "0,30 l", price: "1,00€" },
      { c: "615", name: "Šofokola, hrozno", vol: "0,10 l", price: "0,30€" },
      { c: "620", name: "Red Bull", vol: "0,25 l", price: "2,50€" },
    ],
  },
  {
    group: "Teplé nápoje",
    items: [
      { c: "650", name: "Turecká káva", vol: "7 g", price: "1,80€" },
      { c: "651", name: "Espresso", vol: "7 g", price: "1,80€" },
      {
        c: "652",
        name: "Espresso s mliekom",
        note: "maresi 0,02 l",
        vol: "7 g",
        price: "2,20€",
      },
      {
        c: "653",
        name: "Viedenská káva",
        note: "šľahačka 30 g",
        vol: "7 g",
        price: "2,40€",
      },
      {
        c: "654",
        name: "Alžírska káva",
        note: "šľahačka 30 g, vaječný likér 0,02 l",
        vol: "7 g",
        price: "3,20€",
      },
      {
        c: "655",
        name: "Írska káva",
        note: "šľahačka 30 g, Jameson 0,02 l",
        vol: "7 g",
        price: "3,90€",
      },
      {
        c: "656",
        name: "Cappucino",
        note: "mliečna pena",
        vol: "7 g",
        price: "2,30€",
      },
      {
        c: "657",
        name: "Latte Macchiatto",
        note: "vrstvované espresso, mlieko, pena",
        vol: "7 g",
        price: "2,60€",
      },
      { c: "658", name: "Bezkofeínová káva", vol: "7 g", price: "1,50€" },
      {
        c: "659",
        name: "Frappé káva",
        note: "espresso, mlieko",
        vol: "7 g",
        price: "2,60€",
      },
      {
        c: "660",
        name: "Frappé so zmrzlinou a šľahačkou",
        note: "espresso, mlieko, zmrzlina 0,03 l",
        vol: "7 g",
        price: "3,70€",
      },
      {
        c: "661",
        name: "Horúca čokoláda",
        note: "podľa ponuky",
        vol: "30 g",
        price: "2,00€",
      },
      {
        c: "662",
        name: "Horúce jabĺčko",
        note: "podľa ponuky",
        vol: "23 g",
        price: "2,30€",
      },
      {
        c: "665",
        name: "Čaj",
        note: "čierny, ovocný, zelený, bylinný",
        vol: "2 g",
        price: "1,50€",
      },
      {
        c: "666",
        name: "Pečený čaj",
        note: "podľa ponuky",
        vol: "55 ml",
        price: "2,30€",
      },
      { c: "667", name: "Čaj z čerstvej mäty", vol: "3 g", price: "2,50€" },
      { c: "668", name: "Zázvorový čaj s medom", vol: "3 g", price: "2,50€" },
    ],
  },
  {
    group: "Pivo — čapované",
    items: [
      { c: "582", name: "Pilsner Urquell", vol: "0,5 l", price: "2,50€" },
      { c: "583", name: "Pilsner Urquell", vol: "0,3 l", price: "1,50€" },
      {
        c: "584",
        name: "Radler",
        note: "Pilsner 12%, 7up",
        vol: "0,5 l",
        price: "2,30€",
      },
      {
        c: "585",
        name: "Radler",
        note: "Pilsner 12%, 7up",
        vol: "0,3 l",
        price: "1,40€",
      },
      {
        c: "850",
        name: "Birell",
        note: "pomelo & grep",
        vol: "0,5 l",
        price: "1,80€",
      },
      {
        c: "851",
        name: "Birell",
        note: "pomelo & grep",
        vol: "0,3 l",
        price: "1,10€",
      },
    ],
  },
  {
    group: "Pivo — fľaškové",
    items: [
      { c: "586", name: "Gambrinus 10%", vol: "0,5 l", price: "1,50€" },
      { c: "587", name: "Pilsner Urquell", vol: "0,5 l", price: "2,50€" },
      {
        c: "588",
        name: "Šariš 11%",
        note: "tmavé",
        vol: "0,5 l",
        price: "1,60€",
      },
      {
        c: "590",
        name: "Desperados",
        note: "s príchuťou tequily",
        vol: "0,33 l",
        price: "2,80€",
      },
      {
        c: "595",
        name: "Birell",
        note: "nealko — neochutený, ochutený",
        vol: "0,5 l",
        price: "1,80€",
      },
    ],
  },
  {
    group: "Aperitívy",
    items: [
      {
        c: "500",
        name: "Vermut",
        note: "biely, červený",
        vol: "0,1 l",
        price: "1,80€",
      },
      {
        c: "501",
        name: "Martini",
        note: "podľa ponuky",
        vol: "0,1 l",
        price: "2,00€",
      },
      {
        c: "502",
        name: "Prosecco D.O.C.",
        note: "podľa ponuky",
        vol: "0,1 l",
        price: "2,00€",
      },
    ],
  },
  {
    group: "Sekt",
    items: [
      {
        c: "505",
        name: "Hubert Club",
        note: "biely, červený",
        vol: "0,75 l",
        price: "9,00€",
      },
      { c: "506", name: "Hubert de Luxe", vol: "0,75 l", price: "12,00€" },
    ],
  },
  {
    group: "Rozlievané víno",
    items: [
      { c: "510", name: "Biele", vol: "0,1 l", price: "1,20€" },
      { c: "511", name: "Ružové", vol: "0,1 l", price: "1,20€" },
      { c: "512", name: "Červené", vol: "0,1 l", price: "1,20€" },
    ],
    foot: "Väčší výber vín nájdete vo vínnej karte.",
  },
  {
    group: "Likéry",
    items: [
      { c: "520", name: "Baileys", vol: "0,04 l", price: "2,50€" },
      { c: "521", name: "Becherovka", vol: "0,04 l", price: "2,00€" },
      { c: "522", name: "Jägermeister", vol: "0,04 l", price: "2,50€" },
      {
        c: "523",
        name: "Fernet Stock",
        note: "podľa ponuky",
        vol: "0,04 l",
        price: "2,00€",
      },
      { c: "524", name: "Griotka", vol: "0,04 l", price: "1,50€" },
      { c: "525", name: "Vaječný likér", vol: "0,04 l", price: "1,50€" },
    ],
  },
  {
    group: "Whisky, Cognac & Brandy",
    items: [
      {
        c: "530",
        name: "Johnie Walker Red Label",
        vol: "0,04 l",
        price: "2,50€",
      },
      { c: "531", name: "Jack Daniel's", vol: "0,04 l", price: "3,00€" },
      { c: "532", name: "Tullamore Dew", vol: "0,04 l", price: "2,50€" },
      { c: "533", name: "Jameson", vol: "0,04 l", price: "3,00€" },
      { c: "534", name: "Henessy v.s.", vol: "0,04 l", price: "4,00€" },
      { c: "535", name: "Martell v.s.o.p.", vol: "0,04 l", price: "5,00€" },
      { c: "536", name: "Soberano", vol: "0,04 l", price: "2,00€" },
      { c: "537", name: "Brandy 501", vol: "0,04 l", price: "2,00€" },
      { c: "538", name: "Metaxa *****", vol: "0,04 l", price: "3,00€" },
      {
        c: "539",
        name: "Karpatské Brandy špeciál",
        vol: "0,04 l",
        price: "3,00€",
      },
    ],
  },
  {
    group: "Destiláty",
    items: [
      {
        c: "550",
        name: "Borovička",
        note: "podľa ponuky",
        vol: "0,04 l",
        price: "1,30€",
      },
      { c: "551", name: "Borovička Koniferum", vol: "0,04 l", price: "1,50€" },
      { c: "553", name: "Vodka extra jemná", vol: "0,04 l", price: "1,50€" },
      {
        c: "554",
        name: "Vodka Finlandia",
        note: "podľa ponuky",
        vol: "0,04 l",
        price: "2,00€",
      },
      { c: "555", name: "Um", note: "rum", vol: "0,04 l", price: "1,30€" },
      {
        c: "556",
        name: "Rum Captain Morgan",
        note: "podľa ponuky",
        vol: "0,04 l",
        price: "2,00€",
      },
      {
        c: "557",
        name: "Rum Bacardi",
        note: "podľa ponuky",
        vol: "0,04 l",
        price: "2,00€",
      },
      {
        c: "558",
        name: "Slivovica",
        note: "podľa ponuky",
        vol: "0,04 l",
        price: "2,00€",
      },
      {
        c: "559",
        name: "Hruškovica",
        note: "podľa ponuky",
        vol: "0,04 l",
        price: "2,00€",
      },
      { c: "560", name: "Gin Beefeater", vol: "0,04 l", price: "2,00€" },
      {
        c: "561",
        name: "Tequila Pepe Lopez",
        note: "podľa ponuky",
        vol: "0,04 l",
        price: "2,50€",
      },
      {
        c: "565",
        name: "Rum Diplomatico Reserva",
        note: "12y Exclusiva",
        vol: "0,04 l",
        price: "4,50€",
      },
      { c: "566", name: "Rum Don Papa", vol: "0,04 l", price: "4,50€" },
    ],
  },
];

const galleryImgs = [
  "images/galeria-01.webp",
  "images/galeria-02.webp",
  "images/galeria-03.webp",
  "images/galeria-04.webp",
  "images/galeria-05.webp",
  "images/galeria-06.webp",
  "images/galeria-07.webp",
  "images/galeria-08.webp",
  "images/galeria-09.webp",
  "images/galeria-10.webp",
  "images/galeria-11.webp",
  "images/galeria-12.webp",
];

let currentDish = null;

const fullMenuData = {
  groups: [
    {
      c: "Raňajkové menu",
      i: [
        {
          n: 100,
          w: "320g",
          t: "Club sendvič",
          d: "kuracie prsia, slanina, toastový chleba, vajce, majonéza, ľadový šalát, paradajky",
          a: "1,3,7,10",
          p: "6,50",
          g: ["New"],
        },
        {
          n: 101,
          w: "170g",
          t: "Miešané vajcia na cibuľke",
          d: "",
          a: "3",
          p: "3,80",
          g: [],
        },
        {
          n: 102,
          w: "190g",
          t: "Pečená slanina s vajcom",
          d: "",
          a: "3",
          p: "4,70",
          g: [],
        },
        {
          n: 103,
          w: "310g",
          t: "Anglické raňajky",
          d: "volské oko, slanina, klobása, šampiňóny, cherry paradajky, fazuľky v paradajkovom náleve",
          a: "1,3",
          p: "6,90",
          g: ["New"],
        },
      ],
    },
    {
      c: "Predjedlá",
      i: [
        {
          n: 90,
          w: "200g",
          t: "Mozzarella Caprese",
          d: "plátky mozzarelly s čerstvou paradajkou a bazalkou",
          a: "1,3,7",
          p: "4,50",
          g: ["New"],
        },
        {
          n: 91,
          w: "250g",
          t: "Melone con Prosciutto Crudo",
          d: "melón žltý Kantalupe, talianske Prosciutto",
          a: "",
          p: "4,10",
          g: ["New"],
        },
      ],
    },
    {
      c: "Polievky",
      i: [
        {
          n: 110,
          w: "0,33l",
          t: "Slepačia s mäsom a cestovinou",
          d: "",
          a: "1,3,9",
          p: "2,80",
          g: [],
        },
        {
          n: 111,
          w: "0,33l",
          t: "Slepačia s pečeňovými haluškami",
          d: "",
          a: "1,3,9",
          p: "3,20",
          g: [],
        },
        {
          n: 112,
          w: "0,33l",
          t: "Cesnaková Špeciál",
          d: "syr, šunka, žĺtok, opražený chlieb",
          a: "1,3,7,9",
          p: "3,40",
          g: [],
        },
        {
          n: 114,
          w: "0,33l",
          t: "Mexická ostrá",
          d: "",
          a: "7,9",
          p: "3,40",
          g: [],
        },
        {
          n: 115,
          w: "0,33l",
          t: "Paradajková s bazalkou a Parmezánom",
          d: "",
          a: "7,9",
          p: "3,40",
          g: [],
        },
        {
          n: 120,
          w: "0,33l",
          t: "Denná ponuka",
          d: "",
          a: "",
          p: "1,80",
          g: [],
        },
        {
          n: 121,
          w: "50g",
          t: "Pečeňové halušky /príloha/",
          d: "",
          a: "",
          p: "0,50",
          g: [],
        },
      ],
    },
    {
      c: "Pizza",
      i: [
        {
          n: 1,
          w: "370g",
          t: "Margherita",
          d: "paradajková drť, Eidam, Mozzarella, oregáno",
          a: "1,7",
          p: "5,50",
          g: ["Veg"],
        },
        {
          n: 2,
          w: "400g",
          t: "Cardinale",
          d: "paradajková drť, Eidam, Mozzarella, šunka",
          a: "1,7",
          p: "5,90",
          g: [],
        },
        {
          n: 3,
          w: "400g",
          t: "Giola",
          d: "paradajková drť, Eidam, Mozzarella, šampiňóny",
          a: "1,7",
          p: "5,00",
          g: ["Veg"],
        },
        {
          n: 4,
          w: "400g",
          t: "Grantúrco Gráno",
          d: "paradajková drť, Eidam, Mozzarella, kukurica",
          a: "1,7",
          p: "5,20",
          g: ["Veg"],
        },
        {
          n: 5,
          w: "450g",
          t: "Teneríza",
          d: "paradajková drť, Eidam, Mozzarella, šunka, šampiňóny",
          a: "1,7",
          p: "6,00",
          g: [],
        },
        {
          n: 6,
          w: "450g",
          t: "Provensiale",
          d: "paradajková drť, Eidam, Mozzarella, šunka, kukurica",
          a: "1,7",
          p: "6,10",
          g: [],
        },
        {
          n: 7,
          w: "500g",
          t: "Teneríza Gráno",
          d: "paradajková drť, Eidam, Mozzarella, šunka, šampiňóny, kukurica",
          a: "1,7",
          p: "6,60",
          g: [],
        },
        {
          n: 8,
          w: "490g",
          t: "Grantúrco Segréto",
          d: "paradajková drť, Eidam, Mozzarella, šunka, kukurica, vajce",
          a: "1,3,7",
          p: "7,40",
          g: [],
        },
        {
          n: 9,
          w: "500g",
          t: "Armonia",
          d: "paradajková drť, Eidam, Mozzarella, šunka, kukurica, Niva",
          a: "1,7",
          p: "7,50",
          g: [],
        },
        {
          n: 10,
          w: "450g",
          t: "Formágio Segréto",
          d: "paradajková drť, Eidam, Mozzarella, Niva, údený syr",
          a: "1,7",
          p: "6,80",
          g: ["Veg"],
        },
        {
          n: 11,
          w: "560g",
          t: "Quatro Formaggi",
          d: "kyslá smotana, Eidam, Mozzarella, údený syr, Niva, Hermelín",
          a: "1,7",
          p: "9,30",
          g: ["Veg"],
        },
        {
          n: 12,
          w: "540g",
          t: "Forza",
          d: "paradajková drť, Eidam, Mozzarella, šunka, šampiňóny, olivy, Niva",
          a: "1,7",
          p: "8,00",
          g: [],
        },
        {
          n: 13,
          w: "550g",
          t: "Pomódio Invenzióne",
          d: "paradajková drť, Eidam, Mozzarella, Niva, kukurica, paradajky, saláma",
          a: "1,7",
          p: "8,30",
          g: [],
        },
        {
          n: 14,
          w: "520g",
          t: "Fuóco",
          d: "paradajková drť, Eidam, Mozzarella, slanina, klobása, kapia, chilli jalapeňo",
          a: "1,7",
          p: "7,80",
          g: [],
        },
        {
          n: 15,
          w: "530g",
          t: "Salute",
          d: "paradajková drť, Eidam, Mozzarella, cesnak, kukurica, paradajky, tuniak",
          a: "1,4,7",
          p: "9,00",
          g: [],
        },
        {
          n: 16,
          w: "450g",
          t: "Tono",
          d: "paradajková drť, Eidam, Mozzarella, tuniak, cibuľa, oregáno",
          a: "1,4,7",
          p: "7,30",
          g: [],
        },
        {
          n: 17,
          w: "560g",
          t: "Spinaci",
          d: "paradajková drť, Eidam, Mozzarella, špenát, cesnak, Hermelín, chilli papričky",
          a: "1,7",
          p: "9,90",
          g: ["Veg"],
        },
        {
          n: 18,
          w: "550g",
          t: "Sogno",
          d: "paradajková drť, Eidam, Mozzarella, saláma, paradajky, kuracie mäso, kukurica",
          a: "1,7",
          p: "8,90",
          g: [],
        },
        {
          n: 19,
          w: "550g",
          t: "Vampa",
          d: "paradajková drť, Eidam, Mozzarella, šunka, tuniak, olivy, feferóny, vajce",
          a: "1,3,4,7",
          p: "9,00",
          g: [],
        },
        {
          n: 20,
          w: "590g",
          t: "Vanessa",
          d: "paradajková drť, Eidam, Mozzarella, kuracie mäso, Niva, šampiňóny, kukurica, vajce",
          a: "1,3,7",
          p: "9,90",
          g: [],
        },
        {
          n: 21,
          w: "550g",
          t: "Hawai",
          d: "paradajková drť, Eidam, Mozzarella, šunka, ananás",
          a: "1,7",
          p: "8,30",
          g: [],
        },
        {
          n: 22,
          w: "550g",
          t: "Caesar",
          d: "paradajková drť, Eidam, Mozzarella, kuracie mäso, ľadový šalát, cesnakový dresing",
          a: "1,7",
          p: "7,80",
          g: [],
        },
        {
          n: 23,
          w: "500g",
          t: "Rialto",
          d: "paradajková drť, Eidam, Mozzarella, saláma, šampiňóny, Niva",
          a: "1,7",
          p: "7,40",
          g: [],
        },
        {
          n: 24,
          w: "520g",
          t: "Basilico",
          d: "paradajková drť, Eidam, Mozzarella, paradajky, čierne olivy, čerstvá bazalka",
          a: "1,7",
          p: "7,40",
          g: ["Veg"],
        },
        {
          n: 25,
          w: "610g",
          t: "Hermelia",
          d: "paradajková drť, Eidam, Mozzarella, šunka, slanina, kukurica, Niva, Hermelín",
          a: "1,7",
          p: "11,60",
          g: [],
        },
        {
          n: 26,
          w: "530g",
          t: "Italiana",
          d: "paradajková drť, Eidam, Mozzarella, talianska saláma, sušené paradajky, syr Parmezán",
          a: "1,7",
          p: "9,50",
          g: ["New"],
        },
        {
          n: 27,
          w: "550g",
          t: "Severská",
          d: "paradajková drť, Eidam, Mozzarella, údený syr, Niva, klobása, paradajky",
          a: "1,7",
          p: "9,00",
          g: [],
        },
        {
          n: 28,
          w: "590g",
          t: "Palermo",
          d: "paradajková drť, Eidam, Mozzarella, kuracie mäso, klobása, šampiňóny, paradajky, olivy",
          a: "1,7",
          p: "9,40",
          g: [],
        },
        {
          n: 29,
          w: "550g",
          t: "Carmelo",
          d: "Bolóňska omáčka, šampiňóny, Niva, Mozzarella, Eidam",
          a: "1,7,9",
          p: "9,90",
          g: [],
        },
        {
          n: 30,
          w: "540g",
          t: "Sardeniara",
          d: "paradajková drť, Eidam, Mozzarella, šunka, sardelky, cibuľa, oregáno",
          a: "1,4,7",
          p: "7,70",
          g: [],
        },
        {
          n: 31,
          w: "650g",
          t: "Diavola",
          d: "paradajková drť, Eidam, Mozzarella, šunka, klobása, cibuľa, šampiňóny, Niva, chilli jalapeňo, vajce",
          a: "1,3,7",
          p: "11,30",
          g: [],
        },
        {
          n: 32,
          w: "600g",
          t: "Július",
          d: "paradajková drť, Eidam, Mozzarella, saláma, cibuľa, šampiňóny, chilli papričky, klobása, vajce",
          a: "1,3,7",
          p: "9,90",
          g: [],
        },
        {
          n: 33,
          w: "600g",
          t: "Calabrese",
          d: "paradajková drť, Eidam, Mozzarella, kuracie mäso, špenát, Niva, cesnak",
          a: "1,7",
          p: "9,70",
          g: [],
        },
        {
          n: 34,
          w: "530g",
          t: "Prosciuto",
          d: "paradajková drť, Eidam, Mozzarella, Prosciuto Crudo, rukola, cherry paradajky, syr Parmezán",
          a: "1,7",
          p: "8,90",
          g: ["New"],
        },
        {
          n: 35,
          w: "220g",
          t: "Pizza chlieb",
          d: "olivový olej, cesnak alebo bylinky",
          a: "1",
          p: "3,00",
          g: ["Veg"],
        },
        {
          n: 36,
          w: "400g",
          t: "Pizza Salami",
          d: "paradajková drť, syr Eidam, Mozzarella, saláma",
          a: "1,7",
          p: "5,90",
          g: ["New"],
        },
        {
          n: 37,
          w: "470g",
          t: "Pizza Mozzarella",
          d: "paradajková drť, syr Eidam, Mozzarella guličky, bazalka, oregáno",
          a: "1,7",
          p: "7,80",
          g: ["New"],
        },
        {
          n: 50,
          w: "320g",
          t: "Pizza základ",
          d: "paradajková drť, Eidam, Mozzarella",
          a: "1,7",
          p: "4,20",
          g: [],
        },
        {
          n: 51,
          w: "",
          t: "Mäsové prílohy",
          d: "50g šunka, saláma, slanina, klobása, kuracie mäso, tuniak 30g Prosciuto Crudo, sardelky, 80g Bolóňska zmes",
          a: "4,6,9,10,12",
          p: "1,70",
          g: [],
        },
        {
          n: 52,
          w: "",
          t: "Syrové prílohy",
          d: "30g Parmezán, 80g Eidam, 60g Hermelín, bryndza, 50g Mozzarella, Niva, údený syr, Feta syr",
          a: "7",
          p: "1,70",
          g: [],
        },
        {
          n: 53,
          w: "",
          t: "Zeleninové a iné prílohy",
          d: "50g kukurica, brokolica, hrach, paradajky, paprika, cibuľa, kapia, šampiňóny, 30g chilli papričky, feferóny, chilli jalapeňo, 40g olivy, vajce, 20g cesnak, 100g špenátové listy, 80g červená fazuľa, ananás",
          a: "3",
          p: "1,50",
          g: [],
        },
      ],
    },
    {
      c: "Cestoviny",
      i: [
        {
          n: 60,
          w: "400g",
          t: "Špagety Carággio",
          d: "olivový olej, kuracie mäso, šampiňóny, sušené paradajky, syr Parmezán",
          a: "1,3,7,9",
          p: "7,90",
          g: [],
        },
        {
          n: 61,
          w: "330g",
          t: "Špagety Aglio olio Pepperoncino",
          d: "chilli papričky, cesnak, olivový olej, petržlenová vňať, syr Parmezán",
          a: "1,3,7,9",
          p: "6,40",
          g: ["Veg"],
        },
        {
          n: 62,
          w: "530g",
          t: "Špagety Siciliana",
          d: "olivy, cherry paradajky, cuketa, cesnak, bazalka, víno, syr Parmezán",
          a: "1,3,7,9",
          p: "7,70",
          g: ["Veg"],
        },
        {
          n: 63,
          w: "450g",
          t: "Špagety Maiale",
          d: "bravčová panenka, cherry paradajky, rukola, olivový olej, syr Parmezán",
          a: "1,3,7,9",
          p: "8,00",
          g: [],
        },
        {
          n: 64,
          w: "490g",
          t: "Špagety Tuna",
          d: "olivový olej, cesnak, cibuľa, tuniak, cherry paradajky, bazalka, syr Parmezán",
          a: "1,3,4,7,9",
          p: "7,90",
          g: [],
        },
        {
          n: 65,
          w: "440g",
          t: "Špagety Prosciuto",
          d: "smotanová omáčka, Prosciuto Crudo, syr Parmezán",
          a: "1,3,7,9",
          p: "8,00",
          g: [],
        },
        {
          n: 66,
          w: "460g",
          t: "Špagety Bolognese",
          d: "Bolóňska zmes, syr Eidam",
          a: "1,3,7,9",
          p: "7,20",
          g: [],
        },
        {
          n: 67,
          w: "420g",
          t: "Špagety Carbonara",
          d: "Smotanová omáčka, slanina, vajce, syr Parmezán",
          a: "1,3,7,9",
          p: "6,80",
          g: [],
        },
        {
          n: 68,
          w: "480g",
          t: "Penne Sperimento",
          d: "smotanová omáčka, šunka, kukurica, syr Eidam",
          a: "1,3,7,9",
          p: "5,90",
          g: [],
        },
        {
          n: 69,
          w: "500g",
          t: "Penne Canzone",
          d: "smotanová omáčka, kuracie mäso, brokolica, cesnak, syr Eidam",
          a: "1,3,7,9",
          p: "7,30",
          g: [],
        },
        {
          n: 70,
          w: "350g",
          t: "Špagety Garlic - Shrimp",
          d: "krevety, cherry paradajky, biele víno, cesnak, petržlenová vňať, syr Parmezán",
          a: "1,4,7,9",
          p: "11,20",
          g: ["New"],
        },
        {
          n: 71,
          w: "540g",
          t: "Penne al Pesto",
          d: "smotanová omáčka, šunka, paradajková zmes, kuracie mäso, šampiňóny, syr Eidam",
          a: "1,3,7,9",
          p: "7,90",
          g: [],
        },
        {
          n: 72,
          w: "480g",
          t: "Penne Cardinale",
          d: "smotanová omáčka, kuracie mäso, kukurica, bazalka, cesnak, syr Eidam",
          a: "1,3,7,9",
          p: "7,50",
          g: [],
        },
        {
          n: 73,
          w: "480g",
          t: "Penne Quatro Formaggi",
          d: "smotanová omáčka, syr Eidam, syr Mozzarella, syr Niva, údený syr",
          a: "1,3,7,9",
          p: "6,90",
          g: ["Veg"],
        },
        {
          n: 74,
          w: "600g",
          t: "Penne Salmone",
          d: "smotanová omáčka, biele víno, losos, cesnak, citrón, kôpor, syr Parmezán",
          a: "1,3,4,7,9",
          p: "10,30",
          g: [],
        },
        {
          n: 75,
          w: "450g",
          t: "Farfalle Vittoria",
          d: "paradajková zmes, kukurica, šampiňóny, hrášok, paprika, brokolica, paradajky, syr Eidam",
          a: "1,3,7,9",
          p: "5,20",
          g: ["Veg"],
        },
        {
          n: 76,
          w: "530g",
          t: "Farfalle Mágia",
          d: "smotanová omáčka, paradajková zmes, kapia, šampiňóny, kuracie mäso, syr Eidam",
          a: "1,3,7,9",
          p: "7,10",
          g: [],
        },
        {
          n: 77,
          w: "480g",
          t: "Farfalle Carne di Maiále",
          d: "smotanová omáčka, kuracie mäso, feferóny, paradajková zmes, syr Eidam",
          a: "1,3,7,9",
          p: "6,70",
          g: [],
        },
        {
          n: 78,
          w: "500g",
          t: "Farfalle Áglio Aróma",
          d: "smotanová omáčka, kuracie mäso, cesnak, paradajky, olivy, syr Eidam",
          a: "1,3,7,9",
          p: "7,20",
          g: [],
        },
        {
          n: 79,
          w: "470g",
          t: "Farfalle Apretito Leccornia",
          d: "smotanová omáčka, paradajky, bazalka, kukurica, paradajková zmes, syr Eidam",
          a: "1,3,7,9",
          p: "5,60",
          g: ["Veg"],
        },
        {
          n: 80,
          w: "530g",
          t: "Farfalle Carlo",
          d: "smotanová omáčka, kuracie mäso, slanina, šampiňóny, syr Eidam",
          a: "1,3,7,9",
          p: "7,30",
          g: [],
        },
      ],
    },
    {
      c: "Gnocchi",
      i: [
        {
          n: 270,
          w: "360g",
          t: "Gnocchi so špenátovými listami hruškou a Nivovou omáčkou",
          d: "",
          a: "1,3,7,9",
          p: "7,70",
          g: ["Veg"],
        },
        {
          n: 271,
          w: "360g",
          t: "Gnocchi Della Casa",
          d: "smotana, slanina, šampiňóny, olivy, syr Parmezán",
          a: "1,3,7,9",
          p: "8,80",
          g: [],
        },
        {
          n: 272,
          w: "400g",
          t: "Gnocchi s Bolóňskou omáčkou a Parmezánom",
          d: "",
          a: "1,3,7,9",
          p: "8,90",
          g: [],
        },
        {
          n: 273,
          w: "380g",
          t: "Gnocchi Quatro Formaggi",
          d: "smotana, syr Eidam, Niva, údený syr, Mozzarella",
          a: "1,3,7,9",
          p: "7,80",
          g: ["Veg"],
        },
      ],
    },
    {
      c: "Rizoto",
      i: [
        {
          n: 260,
          w: "430g",
          t: "Rizoto s kuracím mäsom kuracie prsia",
          d: "šampiňóny, baby karotka, hrach, paradajky, kyslá uhorka, údený syr",
          a: "7,9",
          p: "8,20",
          g: [],
        },
        {
          n: 261,
          w: "450g",
          t: "Rizoto zeleninové",
          d: "brokolica, kukurica, paradajky, baby karotka, syr Niva, smotana",
          a: "7,9",
          p: "7,10",
          g: ["Veg"],
        },
        {
          n: 262,
          w: "410g",
          t: "Rizoto Vanessa",
          d: "hovädzia sviečkovica, huby, sušené paradajky, baby karotka, syr Parmezán",
          a: "7,9",
          p: "13,20",
          g: [],
        },
        {
          n: 263,
          w: "350g",
          t: "Rizoto Prosciuto",
          d: "Prosciuto Crudo, huby, smotana, špenát, syr Parmezán nocchi",
          a: "7,9",
          p: "8,80",
          g: [],
        },
      ],
    },
    {
      c: "Halušky",
      i: [
        {
          n: 250,
          w: "400g",
          t: "Bryndzové halušky so slaninou",
          d: "",
          a: "1,3,7,9",
          p: "7,90",
          g: [],
        },
        {
          n: 251,
          w: "460g",
          t: "Hubové halušky so slaninou a pečenou cibuľou",
          d: "",
          a: "1,3,7,9",
          p: "8,40",
          g: ["New"],
        },
        {
          n: 252,
          w: "450g",
          t: "Furmanské halušky",
          d: "bryndza, smotana, klobása, cibuľa, syr Eidam",
          a: "1,3,7,9",
          p: "7,90",
          g: [],
        },
        {
          n: 253,
          w: "540g",
          t: "Strapačky s kyslou kapustou zemiakové halušky",
          d: "kyslá kapusta, slanina, cibuľa",
          a: "1,3,7,9",
          p: "6,90",
          g: [],
        },
      ],
    },
    {
      c: "Hydina",
      i: [
        {
          n: 130,
          w: "200g",
          t: "Kuracie prsia na grile",
          d: "",
          a: "",
          p: "7,20",
          g: [],
        },
        {
          n: 131,
          w: "150g",
          t: "Prírodné kuracie prsia",
          d: "domáca prírodná šťava",
          a: "1,7,9,10",
          p: "6,30",
          g: [],
        },
        {
          n: 132,
          w: "150g",
          t: "Vyprážané kuracie prsia",
          d: "",
          a: "1,3,7",
          p: "6,30",
          g: [],
        },
        {
          n: 133,
          w: "150g",
          t: "Plnené kuracie prsia na syrovej omáčke",
          d: "šunka, šampiňóny, údený syr, smotana",
          a: "1,7",
          p: "8,90",
          g: [],
        },
        {
          n: 134,
          w: "150g",
          t: "Vyprážané kuracie prsia plnené",
          d: "šunkou a Nivou",
          a: "1,3,7",
          p: "8,40",
          g: [],
        },
        {
          n: 135,
          w: "150g",
          t: "Kurací steak na sladkokyslej omáčke s chilli vinný ocot",
          d: "med, smotana, chilli",
          a: "7,9",
          p: "8,70",
          g: [],
        },
        {
          n: 136,
          w: "150g",
          t: "Kuracie prsia plnené sušenou",
          d: "paradajkou a Mozzarellou na ľadovom šaláte s jogurtovým dresingom",
          a: "7",
          p: "8,40",
          g: [],
        },
        {
          n: 137,
          w: "150g",
          t: "Kurací steak s grilovanou zeleninou zapečený Mozzarellou",
          d: "",
          a: "7,9",
          p: "8,20",
          g: [],
        },
      ],
    },
    {
      c: "Bravčové mäso",
      i: [
        {
          n: 150,
          w: "200g",
          t: "Bravčová panenka na grile",
          d: "",
          a: "",
          p: "7,90",
          g: [],
        },
        {
          n: 151,
          w: "150g",
          t: "Bravčová panenka na hubách a víne",
          d: "",
          a: "1,7,9,10",
          p: "10,70",
          g: ["New"],
        },
        {
          n: 153,
          w: "150g",
          t: "Čiernohorský rezeň",
          d: "bravčové stehno, zemiakové cestíčko",
          a: "1,3,7",
          p: "7,10",
          g: [],
        },
        {
          n: 154,
          w: "150g",
          t: "Zemiaková placka plnená",
          d: "pikantným mäsom bravčové stehno, lečo, feferóny, syr",
          a: "1,3,7",
          p: "8,80",
          g: [],
        },
        {
          n: 155,
          w: "150g",
          t: "Bravčové soté na šampiňónoch",
          d: "a tymiáne",
          a: "1,7,9,10",
          p: "7,50",
          g: [],
        },
        {
          n: 156,
          w: "150g",
          t: "Grilovaná bravčová panenka na hniezde z čerstvého špenátu s Ricottou",
          d: "",
          a: "7",
          p: "9,70",
          g: [],
        },
        {
          n: 157,
          w: "150g",
          t: "Bravčový steak na Nivovej omáčke",
          d: "bravčová panenka, kapia, šampiňóny, Niva, smotana",
          a: "1,7",
          p: "9,40",
          g: [],
        },
      ],
    },
    {
      c: "Hovädzie mäso",
      i: [
        {
          n: 170,
          w: "200g",
          t: "Steak Cardinale",
          d: "hovädzia sviečkovica na grile",
          a: "7",
          p: "16,00",
          g: [],
        },
        {
          n: 171,
          w: "200g",
          t: "Rokfort steak",
          d: "hovädzia sviečkovica, Niva, smotana, oregáno",
          a: "1,7",
          p: "18,10",
          g: [],
        },
        {
          n: 172,
          w: "200g",
          t: "Vanessa steak",
          d: "hovädzia sviečkovica, Encián, brusnice, pomaranč",
          a: "7,9",
          p: "19,70",
          g: [],
        },
        {
          n: 173,
          w: "200g",
          t: "Farmár steak",
          d: "hovädzia sviečkovica, červené víno, šampiňóny, slanina, sušené slivky",
          a: "7,9",
          p: "18,70",
          g: [],
        },
        {
          n: 174,
          w: "200g",
          t: "Emilio steak",
          d: "hovädzia sviečkovica, zelená fazuľka, slanina, cesnak",
          a: "7,9",
          p: "18,00",
          g: [],
        },
        {
          n: 175,
          w: "200g",
          t: "Pfe er steak",
          d: "hovädzia sviečkovica na zelenom korení, cherry paradajky, rukola, Parmezán Doblok na hovädziu sviečkovicu - 50 g - 4,00 €",
          a: "7,9",
          p: "18,90",
          g: [],
        },
      ],
    },
    {
      c: "Ryby",
      i: [
        {
          n: 220,
          w: "150g",
          t: "Rybie filé na masle",
          d: "",
          a: "4,7,9",
          p: "7,60",
          g: [],
        },
        {
          n: 223,
          w: "200g",
          t: "Steak z lososa na bylinkovom masle",
          d: "",
          a: "4,7,9",
          p: "16,50",
          g: [],
        },
        {
          n: 224,
          w: "200g",
          t: "Filet z lososa na uhorkovom fettuccine",
          d: "",
          a: "4,7,9",
          p: "18,80",
          g: [],
        },
        {
          n: 225,
          w: "300g",
          t: "Grilované krevety na masle",
          d: "s cesnakom a bruschettou",
          a: "1,4,7,9",
          p: "13,20",
          g: [],
        },
      ],
    },
    {
      c: "Niečo z grilu",
      i: [
        {
          n: 450,
          w: "750g",
          t: "Grilované bravčové koleno",
          d: "horčica, chren, feferóny, kyslá uhorka, chlieb",
          a: "1,3,7,10",
          p: "13,50",
          g: [],
        },
        {
          n: 451,
          w: "500g",
          t: "Grilované bravčové rebierka",
          d: "v medovej marináde horčica, chren, feferóny, kyslá uhorka, chlieb",
          a: "1,3,7,10",
          p: "13,50",
          g: [],
        },
        {
          n: 452,
          w: "350g/200g",
          t: "Pečené BBQ chicken",
          d: "kuracie stehná zapečné v BBQ omáčke, pečené baby zemiaky, Aioli omáčka a domáci Coleslaw",
          a: "1,3,7,10",
          p: "13,50",
          g: [],
        },
      ],
    },
    {
      c: "Burger od Vanessy",
      i: [
        {
          n: 420,
          w: "480g",
          t: "Hovädzí Burger",
          d: "domáca žemľa posypaná sezamom, hovädzie mäso, chrumkavá slaninka, syr Cheddar, BBQ omáčka, ľadový šalát, uhorka, paradajka, červená cibuľka, Risso dressing",
          a: "1,3,7,9,10,11",
          p: "7,70",
          g: [],
        },
        {
          n: 421,
          w: "490g",
          t: "Kurací Burger",
          d: "domáca žemľa posypaná sezamom, kurací steak, chrumkavá slaninka, syr Encián, Caesar dressing, syr parmezán, ľadový šalát, uhorka, paradajka",
          a: "1,3,7,9,10,11",
          p: "7,70",
          g: [],
        },
        {
          n: 422,
          w: "550g",
          t: "Bravčový Burger",
          d: "domáca žemľa posypaná sezamom, bravčové mäso, zemiaková placka, chrumkavá slaninka, údený syr, nakladaná uhorka, ľadový šalát, uhorka, paradajka, horčica, kečup, červená cibuľka",
          a: "1,3,7,9,10,11",
          p: "7,40",
          g: [],
        },
        {
          n: 423,
          w: "470g",
          t: "Syrový Burger",
          d: "domáca žemľa posypaná sezamom, vyprážaný Eidam, ľadový šalát, uhorka, paradajka, kečup, domáci dressing",
          a: "1,3,7,9,10,11",
          p: "7,20",
          g: [],
        },
      ],
    },
    {
      c: "Burger Menu",
      i: [
        {
          n: 430,
          w: "600g",
          t: "Hovädzí Burger",
          d: "domáca žemľa posypaná sezamom, hovädzie mäso, chrumkavá slaninka, syr Cheddar, BBQ omáčka, ľadový šalát, uhorka, paradajka, červená cibuľka, Risso dressing + steakové hranolky, + 0,20l nápoj podľa vlastného výberu",
          a: "1,3,7,9,10,11",
          p: "10,20",
          g: [],
        },
        {
          n: 431,
          w: "610g",
          t: "Kurací Burger",
          d: "domáca žemľa posypaná sezamom, kurací steak, chrumkavá slaninka, syr Encián, Caesar dressing, syr parmezán, ľadový šalát, uhorka, paradajka + steakové hranolky, + 0,20l nápoj podľa vlastného výberu",
          a: "1,3,7,9,10,11",
          p: "10,20",
          g: [],
        },
        {
          n: 432,
          w: "670g",
          t: "Bravčový Burger",
          d: "domáca žemľa posypaná sezamom, bravčové mäso, zemiaková placka, chrumkavá slaninka, údený syr, nakladaná uhorka, ľadový šalát, uhorka, paradajka, horčica, kečup, červená cibuľka + steakové hranolky, + 0,20l nápoj podľa vlastného výberu",
          a: "1,3,7,9,10,11",
          p: "9,90",
          g: [],
        },
        {
          n: 433,
          w: "590g",
          t: "Syrový Burger",
          d: "domáca žemľa posypaná sezamom, vyprážaný Eidam, ľadový šalát, uhorka, paradajka, kečup, domáci dressing + steakové hranolky, + 0,20l nápoj podľa vlastného výberu",
          a: "1,3,7,9,10,11",
          p: "9,70",
          g: [],
        },
      ],
    },
    {
      c: "Naše špeciality",
      i: [
        {
          n: 200,
          w: "150g",
          t: "Bravčová panenka na pomarančovom karameli s jablkami",
          d: "",
          a: "7,9",
          p: "8,60",
          g: [],
        },
        {
          n: 201,
          w: "150g",
          t: "Kurací steak s grilovaným Plesnivcom a šampiňónovou omáčkou",
          d: "",
          a: "7,9",
          p: "10,40",
          g: [],
        },
        {
          n: 202,
          w: "210g",
          t: "Trio Vanessa",
          d: "bravčové stehno, hovädzia sviečkovica, kuracie prsia, šampiňóny, feferóny, cesnak, kečup, Eidam",
          a: "1,7,9,10",
          p: "13,30",
          g: [],
        },
        {
          n: 203,
          w: "150g",
          t: "Bravčová panenka al Mexico",
          d: "bravčová panenka, slanina, červená fazuľa, chilli",
          a: "1,7,9,10",
          p: "9,60",
          g: [],
        },
        {
          n: 204,
          w: "150g",
          t: "Kuracie prsia plnené špenátom a Mozzarellou v Prosciutovej kruste",
          d: "",
          a: "7,9",
          p: "9,40",
          g: [],
        },
        {
          n: 205,
          w: "200g",
          t: "Kysucká panvička",
          d: "bravčová panenka, kuracie prsia, cibuľa, cesnak, slanina, zemiakové placky",
          a: "1,7,9,10",
          p: "9,80",
          g: [],
        },
        {
          n: 206,
          w: "150g",
          t: "Horárova panenka s brusnicami",
          d: "na červenom víne",
          a: "7,9",
          p: "9,20",
          g: [],
        },
      ],
    },
    {
      c: "Bezmäsité jedlá",
      i: [
        {
          n: 230,
          w: "120g",
          t: "Vyprážaný syr",
          d: "",
          a: "1,3,7",
          p: "5,50",
          g: ["Veg"],
        },
        {
          n: 231,
          w: "120g",
          t: "Vyprážaný Hermelín",
          d: "",
          a: "1,3,7",
          p: "6,80",
          g: ["Veg"],
        },
        {
          n: 232,
          w: "120g",
          t: "Hermelín na grile s brusnicovou omáčkou",
          d: "",
          a: "7,9",
          p: "7,80",
          g: ["Veg"],
        },
        {
          n: 233,
          w: "220g",
          t: "Grilovaný syr Halloumi so šalátom",
          d: "",
          a: "1,7,9,10",
          p: "9,40",
          g: ["Veg", "New"],
        },
        {
          n: 240,
          w: "260g",
          t: "Grilovaná zelenina s Mozzarellou bruschetou a balsamicovou redukciou",
          d: "",
          a: "1,3,7",
          p: "6,90",
          g: ["Veg"],
        },
      ],
    },
    {
      c: "Zeleninové šaláty",
      i: [
        {
          n: 350,
          w: "150g",
          t: "Uhorkový šalát",
          d: "",
          a: "",
          p: "2,30",
          g: [],
        },
        {
          n: 351,
          w: "130g",
          t: "Paradajkový šalát",
          d: "",
          a: "",
          p: "2,80",
          g: [],
        },
        {
          n: 352,
          w: "150g",
          t: "Mrkvový šalát",
          d: "",
          a: "",
          p: "2,30",
          g: [],
        },
        {
          n: 353,
          w: "250g",
          t: "Šopský šalát",
          d: "s Balkánskym syrom a olivami",
          a: "7",
          p: "4,80",
          g: [],
        },
        {
          n: 354,
          w: "420g",
          t: "Zeleninový šalát",
          d: "s tuniakom a červenou cibuľkou",
          a: "1,3,4",
          p: "5,70",
          g: [],
        },
        {
          n: 355,
          w: "550g",
          t: "Zeleninový-šampiňónový šalát",
          d: "s kuracím mäsom a jablkami, s jogurtovým dresingom a bagetkou",
          a: "1,3,7",
          p: "7,00",
          g: [],
        },
        {
          n: 356,
          w: "380g",
          t: "Miešaný šalát s Nivou a bruschettou ľadový šalát",
          d: "kuracie mäso, zelenina, Eidam, Niva, cesnakový dresing",
          a: "1,3,7",
          p: "7,70",
          g: [],
        },
        {
          n: 357,
          w: "350g",
          t: "Caesar šalát",
          d: "ľadový šalát s krutónikmi ochutený dresingom z majonézy, s Parmezánom a sardelkami, podávaný s grilovanými kúskami kuracieho mäsa",
          a: "1,3,4,7,10",
          p: "8,00",
          g: [],
        },
        {
          n: 370,
          w: "100g",
          t: "Zeleninová obloha - čerstvá zelenina",
          d: "",
          a: "10",
          p: "2,00",
          g: [],
        },
        {
          n: 371,
          w: "120g",
          t: "Zmes listového šalátu so zálievkou",
          d: "",
          a: "10",
          p: "2,30",
          g: [],
        },
      ],
    },
    {
      c: "Prílohy",
      i: [
        {
          n: 280,
          w: "150g",
          t: "Zemiakové hranolky",
          d: "",
          a: "",
          p: "1,90",
          g: [],
        },
        {
          n: 282,
          w: "150g",
          t: "Americké zemiaky",
          d: "",
          a: "",
          p: "1,90",
          g: [],
        },
        {
          n: 283,
          w: "150g",
          t: "Opekané zemiaky",
          d: "",
          a: "",
          p: "1,90",
          g: [],
        },
        {
          n: 285,
          w: "150g",
          t: "Zemiakové placky so syrom",
          d: "",
          a: "1,3,6,7,9",
          p: "2,20",
          g: [],
        },
        {
          n: 286,
          w: "200g",
          t: "Varené zemiaky s maslom",
          d: "",
          a: "7",
          p: "1,60",
          g: [],
        },
        {
          n: 287,
          w: "180g",
          t: "Batátové hranolky",
          d: "",
          a: "",
          p: "2,50",
          g: ["New"],
        },
        { n: 290, w: "180g", t: "Dusená ryža", d: "", a: "", p: "1,70", g: [] },
        {
          n: 295,
          w: "200g",
          t: "Cestovina - penne/farfalle",
          d: "",
          a: "1",
          p: "1,50",
          g: [],
        },
        {
          n: 296,
          w: "200g",
          t: "Zemiakové halušky s maslom",
          d: "",
          a: "1,7",
          p: "1,90",
          g: [],
        },
        {
          n: 300,
          w: "200g",
          t: "Dusená zelenina na masle",
          d: "fazuľové struky, baby karotka, brokolica",
          a: "7",
          p: "3,90",
          g: [],
        },
        {
          n: 301,
          w: "200g",
          t: "Grilovaná zelenina",
          d: "cuketa, kapia, cherry paradajky, šampiňóny, červená cibuľa, olivový olej",
          a: "",
          p: "4,20",
          g: [],
        },
        {
          n: 302,
          w: "80g",
          t: "Grilovaný Plesnivec",
          d: "",
          a: "7",
          p: "3,50",
          g: [],
        },
        { n: 303, w: "40g", t: "Volské oko", d: "", a: "3", p: "1,50", g: [] },
        {
          n: 304,
          w: "50g",
          t: "Kyslá uhorka, baraní roh, feferóny guľaté",
          d: "",
          a: "10",
          p: "1,00",
          g: [],
        },
        {
          n: 305,
          w: "1ks",
          t: "Chlieb,pečivo",
          d: "",
          a: "1,3,7,8,11",
          p: "0,50",
          g: [],
        },
        {
          n: 306,
          w: "1ks",
          t: "Bruschetta",
          d: "Omáčky, dressingy",
          a: "1,3,7,8,11",
          p: "0,80",
          g: [],
        },
        {
          n: 320,
          w: "100g",
          t: "Domáca prírodná omáčka",
          d: "",
          a: "1,6,7,9,10",
          p: "1,50",
          g: [],
        },
        {
          n: 321,
          w: "100g",
          t: "Smotanová omáčka",
          d: "",
          a: "1,6,7,9,10",
          p: "2,00",
          g: [],
        },
        {
          n: 322,
          w: "100g",
          t: "Smotanová omáčka s údeným syrom",
          d: "",
          a: "1,6,7,9,10",
          p: "2,30",
          g: [],
        },
        {
          n: 323,
          w: "100g",
          t: "Smotanová omáčka s Nivou",
          d: "",
          a: "1,6,7,9,10",
          p: "2,30",
          g: [],
        },
        {
          n: 324,
          w: "100g",
          t: "Šampiňónová omačka",
          d: "",
          a: "1,6,7,9,10",
          p: "2,30",
          g: [],
        },
        {
          n: 325,
          w: "100g",
          t: "Paradajková zmes",
          d: "",
          a: "",
          p: "1,50",
          g: [],
        },
        {
          n: 326,
          w: "50g",
          t: "Aioli omáčka",
          d: "",
          a: "3,7,10",
          p: "1,70",
          g: ["New"],
        },
        {
          n: 327,
          w: "100g",
          t: "Brusnicová omáčka",
          d: "",
          a: "1",
          p: "2,30",
          g: [],
        },
        {
          n: 330,
          w: "50g",
          t: "Tatárska omáčka",
          d: "",
          a: "3,10,12",
          p: "1,20",
          g: [],
        },
        {
          n: 331,
          w: "50g",
          t: "Cesnakový dresing",
          d: "",
          a: "3,7,10",
          p: "1,70",
          g: [],
        },
        {
          n: 332,
          w: "50g",
          t: "Diabolský dresing",
          d: "",
          a: "3,10,12",
          p: "1,70",
          g: [],
        },
        {
          n: 333,
          w: "50g",
          t: "Jogurtový dresing",
          d: "",
          a: "3,7,10",
          p: "1,20",
          g: [],
        },
        { n: 334, w: "50g", t: "Kečup", d: "", a: "", p: "1,20", g: [] },
        {
          n: 335,
          w: "30g",
          t: "Horčica, chren",
          d: "",
          a: "10",
          p: "0,70",
          g: [],
        },
        {
          n: 340,
          w: "",
          t: "Kuvert",
          d: "olivový olej, balsamico, vinný ocot, chilli omáčka, sójová omáčka",
          a: "6",
          p: "1,00",
          g: [],
        },
      ],
    },
    {
      c: "Kompóty",
      i: [
        {
          n: 375,
          w: "150g",
          t: "Podľa ponuky",
          d: "",
          a: "",
          p: "1,50",
          g: [],
        },
      ],
    },
    {
      c: "Dezerty",
      i: [
        {
          n: 380,
          w: "210g",
          t: "Palacinky s džemom alebo nutellou",
          d: "",
          a: "1,3,7",
          p: "3,30",
          g: [],
        },
        {
          n: 381,
          w: "290g",
          t: "Palacinky s čokoládou a šľahačkou džem alebo nutella",
          d: "",
          a: "1,3,7",
          p: "4,40",
          g: [],
        },
        {
          n: 382,
          w: "470g",
          t: "Palacinky Vanessa",
          d: "ovocie, zmrzlina, čokoláda, šlahačka, džem alebo nutella",
          a: "1,3,7",
          p: "6,40",
          g: [],
        },
        {
          n: 383,
          w: "260g",
          t: "Ovocný pohár so šľahačkou a zmrzlinou",
          d: "",
          a: "3,7",
          p: "3,90",
          g: [],
        },
        {
          n: 384,
          w: "200g",
          t: "Lotuska",
          d: "mascarpone krém, šľahačka, kyslá smotana, lotus krém, sušienka",
          a: "1,3,7,8",
          p: "3,10",
          g: [],
        },
        {
          n: 385,
          w: "360g",
          t: "Palacinky s Nutellou, banánom a praženými arašidmi",
          d: "",
          a: "1,3,5,7",
          p: "4,50",
          g: ["New"],
        },
        {
          n: 390,
          w: "100g",
          t: "Marlenka",
          d: "medová, mliečno-kakaová",
          a: "1,3,8",
          p: "2,50",
          g: [],
        },
        {
          n: 395,
          w: "200g",
          t: "Tiramisu pohár",
          d: "mascarpone krém, piškóty, rum, kakao",
          a: "1,3,7",
          p: "3,10",
          g: [],
        },
        {
          n: 396,
          w: "210g",
          t: "Fantázia pohár",
          d: "mascarpone krém, ovocie, piškóty, želatina",
          a: "1,3,7",
          p: "3,10",
          g: [],
        },
        {
          n: 397,
          w: "90g",
          t: "Čokoládový fondant so slaným karamelom",
          d: "",
          a: "1,3,7",
          p: "3,40",
          g: ["New"],
        },
      ],
    },
  ],
  extras: [],
};
function renderFullMenu() {
  const wrap = document.getElementById("fullMenu");
  if (!wrap) return;
  const esc = (s) => escHtmlSafe(s);
  let html = '<div class="fm-cols">';
  fullMenuData.groups.forEach((g) => {
    html += '<div class="fm-group"><h3>' + esc(g.c) + "</h3>";
    g.i.forEach((it) => {
      const tags = (it.g || [])
        .map(
          (t) =>
            '<span class="tag ' +
            (t === "Veg" ? "veg" : "new") +
            '">' +
            t +
            "</span>",
        )
        .join("");
      html +=
        '<div class="fm-row">' +
        '<span class="fm-num">' +
        it.n +
        "</span>" +
        '<span class="fm-name">' +
        esc(it.t) +
        '<span class="w">' +
        esc(it.w) +
        "</span>" +
        tags +
        "</span>" +
        '<span class="fm-price">' +
        esc(it.p) +
        " €</span>";
      const bits = [];
      if (it.d) bits.push(esc(it.d));
      if (it.a)
        bits.push(
          '<span class="al">alergény: ' +
            esc(it.a.split(",").join(", ")) +
            "</span>",
        );
      if (bits.length)
        html += '<span class="fm-desc">' + bits.join(" · ") + "</span>";
      html += "</div>";
    });
    if (g.c === "Pizza" && fullMenuData.extras.length) {
      html += '<div class="fm-extras"><h4>Pizza na želanie — príplatky</h4>';
      fullMenuData.extras.forEach((e) => {
        html +=
          '<div class="fm-row"><span class="fm-num">' +
          e.num +
          "</span>" +
          '<span class="fm-name">' +
          esc(e.name) +
          "</span>" +
          '<span class="fm-price">' +
          esc(e.price.replace(".", ",")) +
          " €</span></div>";
      });
      html += "</div>";
    }
    html += "</div>";
  });
  wrap.innerHTML = html + "</div>";
}
function escHtmlSafe(s) {
  return String(s == null ? "" : s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}

function renderMenu() {
  const c = document.getElementById("menuContainer");
  c.innerHTML = menuItems
    .map(
      (item, idx) => `
                <div class="menu-item">
                    <div class="pizza-section">
                        <div class="pizza-circle">
                            <img src="${item.image}" alt="${item.name}" width="720" height="720" loading="lazy" decoding="async">
                        </div>
                    </div>
                    <div class="dish-info">
                        <span class="dish-no">č. ${item.num} v lístku</span>
                        <h3>${item.name}</h3>
                        <div class="price">${item.price}</div>
                        <p class="desc">${item.description}</p>
                    </div>
                </div>
            `,
    )
    .join("");
  observeMenu();
}

function renderDrinks() {
  document.getElementById("drinksWrap").innerHTML = drinks
    .map(
      (g) => `
                <div class="drink-group">
                    <h3>${g.group}</h3>
                    ${g.items
                      .map(
                        (d) => `
                        <div class="drink-row">
                            <span class="dcode">${d.c || ""}</span>
                            <span class="name">${d.name}${d.note ? ` <span class="dnote">${d.note}</span>` : ""}${d.vol ? ` <span class="vol">${d.vol}</span>` : ""}</span>
                            <span class="dprice">${d.price}</span>
                        </div>`,
                      )
                      .join("")}
                    ${g.foot ? `<p class="drink-foot">${g.foot}</p>` : ""}
                </div>`,
    )
    .join("");
}

function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  grid.innerHTML = galleryImgs
    .map(
      (src) =>
        `<img src="${src}" alt="Interiér CAFFE pizzeria Vanessa v Čadci" width="1200" height="800" loading="lazy" decoding="async">`,
    )
    .join("");
  grid
    .querySelectorAll("img")
    .forEach((img) =>
      img.addEventListener("click", () => openLightbox(img.src)),
    );
}
function openLightbox(src) {
  document.getElementById("lightboxImg").src = src;
  document.getElementById("lightbox").classList.add("active");
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  document.getElementById("lightbox").classList.remove("active");
  document.body.style.overflow = "auto";
}

function observeMenu() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animated", "in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 },
  );
  document
    .querySelectorAll(".menu-item")
    .forEach((item) => observer.observe(item));
}

const REVEAL_SEL =
  ".section-header, .about-band .in, .drink-group, .daily-card, .info-block > p, .donaska-main, .steps, .contact-card, .gallery-grid, .hero-inner";
function initReveal(root) {
  const els = (root || document).querySelectorAll(REVEAL_SEL);
  const obs = new IntersectionObserver(
    (entries, o) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          o.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );
  els.forEach((el, i) => {
    if (el.classList.contains("in")) return;
    el.classList.add("reveal");
    el.style.transitionDelay = Math.min(i, 4) * 70 + "ms";
    obs.observe(el);
  });
}

function showSection(name) {
  document
    .querySelectorAll(".page-section")
    .forEach((s) => s.classList.remove("active"));
  const target = document.getElementById("sec-" + name);
  if (target) target.classList.add("active");
  // nav active state
  const secMap = {
    domov: "domov",
    jedalny: "menu",
    napoje: "menu",
    denne: "menu",
    donaska: "donaska",
    galeria: "galeria",
    kontakt: "kontakt",
  };
  document
    .querySelectorAll(".nav-menu > li")
    .forEach((li) => li.classList.remove("active"));
  const activeLi = document.querySelector(
    `.nav-menu > li[data-sec="${secMap[name]}"]`,
  );
  if (activeLi) activeLi.classList.add("active");
  // re-trigger menu animation
  if (name === "jedalny") {
    setTimeout(observeMenu, 50);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
  // close mobile menu
  document.getElementById("navMenu").classList.remove("open");
  setTimeout(() => initReveal(document.getElementById("sec-" + name)), 20);
}

// mobile menu toggle
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navMenu").classList.toggle("open");
});
// mobile: tap "Menu" parent toggles dropdown
document.getElementById("menuParent").addEventListener("click", (e) => {
  if (window.innerWidth <= 850) {
    e.currentTarget.parentElement.classList.toggle("mobile-open");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeLightbox();
  }
});
document.getElementById("lightbox").addEventListener("click", (e) => {
  if (e.target.id === "lightbox") closeLightbox();
});

renderMenu();
renderFullMenu();
renderDrinks();
renderGallery();
initReveal(document.getElementById("sec-domov"));

(function () {
  var n = (location.hash || "").slice(1);
  if (
    n &&
    document.getElementById("sec-" + n) &&
    typeof showSection === "function"
  ) {
    showSection(n);
    window.scrollTo(0, 0);
  }
})();
addEventListener("hashchange", function () {
  var n = (location.hash || "").slice(1);
  if (n && document.getElementById("sec-" + n)) showSection(n);
});
