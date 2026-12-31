const WHATSAPP='919789155896';
// name, Tamil, grams, price (null = ask), range, ingredients, accent
const R=[['Herbal personal care','நலங்கு · சீயக்காய்','Traditional care for skin and hair','Face turmeric, herbal shikakai and nalangu maavu bath powder, the everyday care recipes of Tamil homes.'],
['Instant cooking masalas','உடனடி மசாலா','Restaurant favourites, cooked at home','Magic 65, paneer butter and gravy masalas that make a quick dish taste slow-cooked.']];
const P=[
['Face Turmeric Powder','பூசு மஞ்சள் பொடி',100,null,0,'','#6d4a9c'],
['Herbal Shikakai Powder','மூலிகை சீயக்காய் பொடி',100,80,0,'','#5b4a22'],
['Herbal Bath Powder','நலங்கு மாவு',100,88,0,'','#b31b6f'],
['Magic 65 Masala','மேஜிக் 65 மசாலா',100,null,1,'Chilli powder, Kashmiri chilli, coriander, ginger, garlic, turmeric, garam masala, kasuri methi, corn flour, salt','#a8120f'],
['Paneer Butter Masala','பன்னீர் பட்டர் மசாலா',100,null,1,'Coriander, cumin, black pepper, red chilli, cardamom, cloves, cinnamon, bay leaves, kasuri methi, nutmeg, turmeric, dry ginger','#8a4b00'],
['Gravy Masala','கிரேவி மசாலா',100,null,1,'','#a8336a']];
const pouch=i=>`<img class="pack" src="img/m${i}.webp" alt="${P[i][0]} pack">`;
["Kasturi manjal, vangala manjal, virali manjal","Shikakai, fenugreek, green gram, soapnut, vetiver root, neem leaf, curry leaves, hibiscus","White turmeric, green gram, vetiver, hibiscus flower, neem leaves, rose petals",P[3][5],P[4][5],"Coriander seeds, red chilli, pepper, cumin, ginger powder, garlic powder, poppy seeds, turmeric, cinnamon, clove, cardamom, salt"].forEach((v,i)=>P[i][5]=v);
