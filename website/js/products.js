/* ALL PRODUCT CONTENT IS HERE. Edit text or price, save, refresh.
   New product: copy one { } block to the END and add its label as img/mN.webp (N = position, starting at 0).
   price:null shows "Price on WhatsApp". group: 0 to 3 = position in GROUPS. */
const WHATSAPP = '919789155896';
const GROUPS = ["Instant Cooking Masalas", "Traditional Spice Powders", "Traditional Health Mixes", "Herbal Personal Care"];
const PRODUCTS = [
  {
    "name": "Magic 65 Masala",
    "tamil": "மேஜிக் 65 மசாலா",
    "weight": 50,
    "price": 50,
    "group": 0,
    "ingredients": "Chilli powder, Kashmiri chilli, coriander, ginger, garlic, turmeric, garam masala, kasuri methi, corn flour, salt",
    "color": "#a8120f",
    "use": "For ½ kg chicken, mix 50 g masala with salt and lemon juice. Rest 30 minutes, then cook in a little oil until golden and cooked through.",
    "line": "Restaurant taste for your 65.",
    "dish": "img/d3.webp",
    "pics": [
      "img/i30.webp",
      "img/i31.webp",
      "img/i32.webp"
    ]
  },
  {
    "name": "Paneer Butter Masala",
    "tamil": "பன்னீர் பட்டர் மசாலா",
    "weight": 50,
    "price": 50,
    "group": 0,
    "ingredients": "Coriander seeds, cumin seeds, black pepper, red chilli, cardamom, cloves, cinnamon, bay leaves, kasuri methi, nutmeg, turmeric, dry ginger powder",
    "color": "#8a4b00",
    "use": "Sauté onion and capsicum in oil. Add 250 g paneer and tomato, garlic and cashew paste. Mix in 2 tbsp masala and water, boil well, then garnish with coriander and butter.",
    "line": "A rich paneer dish at home.",
    "dish": "img/d4.webp",
    "pics": [
      "img/i40.webp",
      "img/i41.webp",
      "img/i42.webp"
    ]
  },
  {
    "name": "Gravy Masala",
    "tamil": "கிரேவி மசாலா",
    "weight": 50,
    "price": 50,
    "group": 0,
    "ingredients": "Coriander seeds, red chilli, pepper, cumin, ginger powder, garlic powder, poppy seeds, turmeric, cinnamon, clove, cardamom, salt",
    "color": "#a8336a",
    "use": "Perfect for all veg and non-veg gravies.",
    "line": "Fuller flavour for every gravy.",
    "dish": "img/d5.webp",
    "pics": [
      "img/i50.webp",
      "img/i51.webp",
      "img/i52.webp"
    ]
  },
  {
    "name": "Biryani Masala",
    "tamil": "பிரியாணி மசாலா",
    "weight": 50,
    "price": 80,
    "group": 1,
    "ingredients": "Coriander seeds, fennel seeds, black cumin, cardamom, cinnamon, green cardamom, black peppercorn, cloves, star anise, bay leaves",
    "color": "#4c2f91",
    "use": "50 g suits 1.5 kg of rice. For 250 g rice, add 2 tbsp.",
    "line": "Aromatic biriyani for the family.",
    "dish": "",
    "pics": []
  },
  {
    "name": "Fish Fry Masala",
    "tamil": "மீன் வறுவல் மசாலா",
    "weight": 50,
    "price": 50,
    "group": 0,
    "ingredients": "Chilli, coriander, cumin, fennel, pepper, turmeric, garlic, fenugreek, corn flour, salt",
    "color": "#0f8a47",
    "use": "Use 50 g for ½ kg fish. Add salt and a little lemon juice, coat, rest 30 minutes and fry in oil.",
    "line": "A spicy coating for fresh fish.",
    "dish": "",
    "pics": []
  },
  {
    "name": "Idli Milagai Podi",
    "tamil": "இட்லி மிளகாய் பொடி",
    "weight": 100,
    "price": null,
    "group": 1,
    "ingredients": "Urad dal, chana dal, red chilli, garlic, curry leaves, sesame seeds, asafoetida, salt",
    "color": "#b0186f",
    "use": "Perfect for idli, dosa, podi idli and vegetable stir-fry.",
    "line": "The podi for idli and dosa.",
    "dish": "",
    "pics": []
  },
  {
    "name": "Moringa Leaves Rice Powder",
    "tamil": "முருங்கை இலை சாதப் பொடி",
    "weight": 100,
    "price": null,
    "group": 1,
    "ingredients": "Drumstick leaves, toor dal, moong dal, roasted gram, chilli powder, garlic, asafoetida, salt",
    "color": "#3f7d20",
    "use": "Mix with rice, serve with idli or dosa, or sprinkle over sautéed vegetables.",
    "line": "Moringa goodness with hot rice.",
    "dish": "",
    "pics": []
  },
  {
    "name": "Moringa Leaves Soup Mix",
    "tamil": "முருங்கை இலை சூப் பொடி",
    "weight": 100,
    "price": null,
    "group": 2,
    "ingredients": "Moringa leaves, moong dal, coriander powder, cumin, black pepper, garlic, salt",
    "color": "#1d6b34",
    "use": "Stir 1 tbsp into 1½ cups of water and boil until reduced by half. Add salt and serve hot.",
    "line": "A warm moringa soup at home.",
    "dish": "",
    "pics": []
  },
  {
    "name": "Rasam Powder",
    "tamil": "ரசம் பொடி",
    "weight": 50,
    "price": 50,
    "group": 1,
    "ingredients": "Ask us on WhatsApp for the ingredient list",
    "color": "#b58a00",
    "use": "For everyday rasam.",
    "line": "For everyday rasam.",
    "dish": "",
    "pics": []
  },
  {
    "name": "Kuzhambu Milagai Podi",
    "tamil": "குழம்பு மிளகாய் பொடி",
    "weight": 100,
    "price": 87,
    "group": 1,
    "ingredients": "Coriander seeds, red chilli, black pepper, cumin seeds, fenugreek, fennel, poppy seeds, chana dal, toor dal, curry leaves, turmeric",
    "color": "#a8120f",
    "use": "For vegetable curry and fish curry.",
    "line": "For vegetable curry and fish curry.",
    "dish": "",
    "pics": []
  },
  {
    "name": "Kari Masala",
    "tamil": "கறி மசாலா",
    "weight": 50,
    "price": 45,
    "group": 1,
    "ingredients": "Coriander, chilli, pepper, cumin, salt, turmeric, poppy seeds, cinnamon, star anise, clove, curry leaf, cardamom",
    "color": "#3b2a8c",
    "use": "For vegetarian and non-vegetarian gravies and kurma.",
    "line": "For vegetarian and non-vegetarian gravies and kurma.",
    "dish": "",
    "pics": []
  },
  {
    "name": "Sambar Podi",
    "tamil": "சாம்பார் பொடி",
    "weight": 100,
    "price": 95,
    "group": 1,
    "ingredients": "Coriander seeds, red chilli, black pepper, cumin seeds, fenugreek, chana dal, toor dal, curry leaves, turmeric, asafoetida",
    "color": "#b3470f",
    "use": "Add 20 g to 100 g of cooked dal.",
    "line": "Add 20 g to 100 g of cooked dal.",
    "dish": "",
    "pics": []
  },
  {
    "name": "Badam Milk Powder",
    "tamil": "பாதாம் பால் பவுடர்",
    "weight": 100,
    "price": 95,
    "group": 2,
    "ingredients": "Badam, cashew, saffron, rock candy",
    "color": "#6a1b9a",
    "use": "Mix 1 tsp in a cup of hot or cold milk.",
    "line": "Mix 1 tsp in a cup of hot or cold milk.",
    "dish": "",
    "pics": []
  },
  {
    "name": "Fenugreek Kali Mix",
    "tamil": "வெந்தயக் களி மிக்ஸ்",
    "weight": 250,
    "price": 105,
    "group": 2,
    "ingredients": "Thuyamalli rice, fenugreek, urad dal, salt",
    "color": "#8a5a00",
    "use": "Cook 1 cup of flour with 2 cups of water or coconut milk.",
    "line": "Cook 1 cup of flour with 2 cups of water or coconut milk.",
    "dish": "",
    "pics": []
  },
  {
    "name": "Black Rice Porridge Mix",
    "tamil": "கருப்பு கவுனி கஞ்சி மிக்ஸ்",
    "weight": 250,
    "price": 200,
    "group": 2,
    "ingredients": "Black rice, moong dal, cumin, ginger, garlic, pepper, fenugreek, mint, coriander leaves",
    "color": "#2d6a22",
    "use": "Cook with water or coconut milk and add salt to taste.",
    "line": "Cook with water or coconut milk and add salt to taste.",
    "dish": "",
    "pics": []
  },
  {
    "name": "Adai Dosa Mix",
    "tamil": "அடை தோசை மிக்ஸ்",
    "weight": 250,
    "price": 120,
    "group": 2,
    "ingredients": "Ask us on WhatsApp for the ingredient list",
    "color": "#7a4a12",
    "use": "Make a batter with water and cook as adai dosa.",
    "line": "Make a batter with water and cook as adai dosa.",
    "dish": "",
    "pics": []
  },
  {
    "name": "Pungar & Mappillai Samba Puttu Mix",
    "tamil": "பூங்கார் & மாப்பிள்ளை சம்பா புட்டு மிக்ஸ்",
    "weight": 250,
    "price": 90,
    "group": 2,
    "ingredients": "Pungar rice, Mappillai samba rice, salt",
    "color": "#9b2c1c",
    "use": "For idiyappam, puttu, dosa, kozhukattai and porridge.",
    "line": "For idiyappam, puttu, dosa, kozhukattai and porridge.",
    "dish": "",
    "pics": []
  },
  {
    "name": "Face Turmeric Powder",
    "tamil": "பூசு மஞ்சள் பொடி",
    "weight": 50,
    "price": 45,
    "group": 3,
    "ingredients": "Kasturi manjal, vangala manjal, virali manjal",
    "color": "#7b4fa8",
    "use": "For external use on the face.",
    "line": "For external use on the face.",
    "dish": "",
    "pics": []
  },
  {
    "name": "Herbal Shikakai Powder",
    "tamil": "மூலிகை சீயக்காய் பொடி",
    "weight": 100,
    "price": 80,
    "group": 3,
    "ingredients": "Shikakai, fenugreek seeds, green gram, soapnut, vetiver root, neem leaf, curry leaves, hibiscus, lemon, avarampoo, rose, henna leaf",
    "color": "#5a4020",
    "use": "For washing hair.",
    "line": "For washing hair.",
    "dish": "",
    "pics": []
  },
  {
    "name": "Herbal Bath Powder",
    "tamil": "நலங்கு மாவு",
    "weight": 100,
    "price": 88,
    "group": 3,
    "ingredients": "White turmeric, green gram, vetiver, korai kilangu, chana dal, hibiscus flower, multani mitti, kasturi turmeric, orange peel, neem leaves, avaram flower, rose petals",
    "color": "#c2186f",
    "use": "For bathing.",
    "line": "For bathing.",
    "dish": "",
    "pics": []
  }
];

/* No need to edit below */
const R = GROUPS.map(g => [g]);
const P = PRODUCTS.map(p => [p.name, p.tamil, p.weight, p.price, p.group, p.ingredients, p.color]);
const pouch = i => `<img class="pack" src="img/m${i}.webp" alt="${P[i][0]} label">`;
