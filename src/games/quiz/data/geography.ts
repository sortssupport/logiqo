import { parseBank } from '../bank';

const RAW = `
# Capitals
1|What is the capital of France?|Paris|Lyon|Marseille|Toulouse|Paris.
1|What is the capital of Japan?|Tokyo|Osaka|Kyoto|Nagoya|Tokyo.
2|What is the capital of Australia?|Canberra|Sydney|Melbourne|Brisbane|Canberra was chosen as a compromise.
2|What is the capital of Canada?|Ottawa|Toronto|Montreal|Vancouver|Ottawa.
2|What is the capital of Brazil?|Brasília|Rio de Janeiro|São Paulo|Recife|Since 1960.
2|What is the capital of Egypt?|Cairo|Alexandria|Luxor|Aswan|Cairo.
2|What is the capital of South Korea?|Seoul|Busan|Incheon|Pyongyang|Pyongyang is North Korea's capital.
3|What is the capital of Turkey?|Ankara|Istanbul|Izmir|Antalya|Ankara since 1923.
3|What is the capital of Nigeria?|Abuja|Lagos|Kano|Ibadan|Abuja since 1991.
2|What is the capital of Argentina?|Buenos Aires|Córdoba|Rosario|Montevideo|Buenos Aires.
3|What is the capital of Switzerland?|Bern|Zurich|Geneva|Basel|Bern is the federal city.
2|What is the capital of Kenya?|Nairobi|Mombasa|Kampala|Dodoma|Nairobi.
3|What is the capital of Pakistan?|Islamabad|Karachi|Lahore|Rawalpindi|Islamabad.
2|What is the capital of Sri Lanka (commercial capital is Colombo)?|Sri Jayawardenepura Kotte|Kandy|Galle|Jaffna|The legislative capital is Kotte.
1|What is the capital of Italy?|Rome|Milan|Naples|Venice|Rome.
2|What is the capital of Thailand?|Bangkok|Chiang Mai|Phuket|Hanoi|Bangkok.

# Countries
1|Which country has the largest area?|Russia|Canada|China|USA|About 17.1 million km².
2|Which country is both in Europe and Asia and contains the Bosporus?|Turkey|Russia only|Georgia|Greece|Istanbul sits on both sides.
2|Which country has the shape of a long thin strip along South America's west coast?|Chile|Peru|Argentina|Ecuador|Chile is over 4,000 km long.
2|Which landlocked country lies between India and China?|Nepal|Bangladesh|Myanmar|Sri Lanka|Bhutan is also between them.
3|Which is the smallest country in Africa by area?|Seychelles|The Gambia|Malta|Mauritius|Seychelles, an island nation.
2|Which country lies to the east of India and is almost surrounded by it?|Bangladesh|Bhutan|Nepal|Myanmar|India borders Bangladesh on three sides.
2|Which country is called the "Land of the Midnight Sun"?|Norway|Iceland|Finland|Sweden|Its northern summer sun never sets.
3|Which country has three capital cities?|South Africa|Bolivia|Netherlands|Malaysia|Pretoria, Cape Town and Bloemfontein.
2|Greenland is an autonomous territory of which country?|Denmark|Norway|Canada|Iceland|Part of the Kingdom of Denmark.
1|Which country is known for maple syrup and the maple leaf flag?|Canada|USA|Sweden|Japan|Canada.
2|Which island country lies south of India?|Sri Lanka|Maldives|Madagascar|Mauritius|Across the Palk Strait.
3|Which country has the most time zones, including overseas territories?|France|Russia|USA|UK|France has 12 time zones.
2|Which European country is completely surrounded by Italy (besides Vatican City)?|San Marino|Monaco|Andorra|Liechtenstein|San Marino is an enclave.
2|Which country is the largest in Africa by area?|Algeria|Sudan|DR Congo|Libya|Since South Sudan's split in 2011.

# Continents
1|How many continents are there?|7|6|5|8|By the common English convention.
1|Which is the largest continent?|Asia|Africa|North America|Antarctica|Asia.
2|Which is the smallest continent?|Australia (Oceania)|Europe|Antarctica|South America|Australia.
2|Which continent has the most countries?|Africa|Asia|Europe|South America|Africa has 54 countries.
2|Which continent is entirely in the Southern Hemisphere and has no permanent residents?|Antarctica|Australia|South America|Africa|Only research stations.
2|On which continent is the Sahara?|Africa|Asia|Australia|South America|North Africa.
3|Which two continents does the Isthmus of Panama connect?|North and South America|Africa and Asia|Europe and Asia|Asia and Australia|The Panama Canal cuts across it.
2|Which continent is Egypt mostly in?|Africa|Asia|Europe|None|The Sinai Peninsula is in Asia.
2|Which continent are the Andes in?|South America|North America|Asia|Europe|The longest continental range.
3|The Ural Mountains are a traditional boundary between which continents?|Europe and Asia|Asia and Africa|Europe and Africa|North America and Asia|In Russia.
1|On which continent is India?|Asia|Africa|Europe|Australia|South Asia.
2|Which continent has the largest population?|Asia|Africa|Europe|North America|Around 60% of humanity.

# Oceans & Seas
1|What is the largest ocean?|Pacific|Atlantic|Indian|Southern|Larger than all land combined.
2|Which ocean lies between Europe and North America?|Atlantic|Pacific|Indian|Arctic|The Atlantic.
2|What is the smallest ocean?|Arctic|Indian|Southern|Atlantic|The Arctic Ocean.
2|Which sea is so salty that people float easily?|Dead Sea|Red Sea|Black Sea|Caspian Sea|About ten times saltier than the ocean.
3|Which is the largest inland body of water?|Caspian Sea|Lake Superior|Lake Victoria|Aral Sea|Bordered by five countries.
2|Which ocean is named after a country?|Indian Ocean|Pacific|Atlantic|Arctic|Named after India.
2|The Bay of Bengal is part of which ocean?|Indian Ocean|Pacific|Atlantic|Southern|East of India.
3|Which sea separates Africa from the Arabian Peninsula?|Red Sea|Arabian Sea|Mediterranean|Persian Gulf|Linked to the Mediterranean by the Suez Canal.
2|Which canal links the Mediterranean and the Red Sea?|Suez Canal|Panama Canal|Kiel Canal|Corinth Canal|Opened in 1869.
3|Which canal links the Atlantic and Pacific Oceans?|Panama Canal|Suez Canal|Erie Canal|Grand Canal|Opened in 1914.
2|The Great Barrier Reef is in which ocean area?|Coral Sea (Pacific)|Indian Ocean|Atlantic|Red Sea|Off north-east Australia.
3|The Mariana Trench is in which ocean?|Pacific|Atlantic|Indian|Arctic|Deepest known point.

# Rivers & Lakes
2|Which is the longest river in the world (by most measurements)?|Nile|Amazon|Yangtze|Mississippi|About 6,650 km (Amazon is close).
2|Which river carries the most water?|Amazon|Nile|Congo|Ganges|About 20% of global river discharge.
2|Which river flows through Paris?|Seine|Loire|Rhône|Thames|The Seine.
2|Which is the longest river in Europe?|Volga|Danube|Rhine|Dnieper|About 3,530 km in Russia.
2|Which river is considered sacred in Hinduism and flows past Varanasi?|Ganga|Yamuna|Narmada|Godavari|The Ganges.
3|Which is the largest freshwater lake by area?|Lake Superior|Lake Victoria|Lake Baikal|Lake Tanganyika|On the US–Canada border.
3|Which is the deepest lake in the world?|Lake Baikal|Lake Tanganyika|Crater Lake|Lake Superior|About 1,642 m deep.
2|The Yangtze is the longest river in which country?|China|India|Vietnam|Japan|Asia's longest river.
2|Which river flows through Egypt?|Nile|Euphrates|Jordan|Niger|The Nile.
3|Victoria Falls is on which river?|Zambezi|Congo|Nile|Limpopo|Between Zambia and Zimbabwe.
2|Which river flows through Baghdad?|Tigris|Euphrates|Jordan|Indus|The Tigris.
3|Which Indian river is known as the "Sorrow of Bihar"?|Kosi|Damodar|Ganga|Son|Due to frequent floods.
2|Niagara Falls lies on the border between the USA and which country?|Canada|Mexico|Cuba|Greenland|On the Niagara River.

# Mountains
1|What is the highest mountain on Earth?|Mount Everest|K2|Kangchenjunga|Lhotse|8,849 m.
2|What is the second-highest mountain in the world?|K2|Kangchenjunga|Makalu|Annapurna|8,611 m.
2|What is the highest mountain in Africa?|Kilimanjaro|Mount Kenya|Atlas|Ruwenzori|5,895 m, in Tanzania.
2|Which is the longest mountain range on land?|Andes|Himalayas|Rockies|Alps|About 7,000 km.
2|The Alps are in which continent?|Europe|Asia|South America|Africa|Across France, Switzerland, Italy, Austria…
3|What is the highest peak in the Alps?|Mont Blanc|Matterhorn|Eiger|Jungfrau|4,806 m.
2|Which is the highest mountain in North America?|Denali|Mount Whitney|Mount Logan|Pikes Peak|6,190 m in Alaska.
3|Which peak, the third-highest in the world, lies on the India–Nepal border?|Kangchenjunga|Nanda Devi|Annapurna|Makalu|8,586 m high.
2|Mount Fuji is in which country?|Japan|China|South Korea|Philippines|An iconic volcano.
3|What is the highest mountain in South America?|Aconcagua|Chimborazo|Huascarán|Ojos del Salado|6,961 m in Argentina.
2|The Western Ghats run along which side of India?|West|East|North|Centre|Parallel to the Arabian Sea.
3|Which mountain range lies between France and Spain?|Pyrenees|Alps|Apennines|Carpathians|Home of Andorra.

# Deserts
1|What is the largest hot desert?|Sahara|Arabian|Kalahari|Thar|About 9 million km².
2|The Gobi Desert is in which countries?|China and Mongolia|India and Pakistan|Egypt and Libya|Chile and Peru|A cold desert.
2|The Thar Desert lies in which countries?|India and Pakistan|China and Mongolia|Iran and Iraq|Egypt and Sudan|The Great Indian Desert.
3|What is the driest hot desert on Earth?|Atacama|Sahara|Namib|Mojave|In Chile.
2|The Kalahari Desert is on which continent?|Africa|Asia|Australia|South America|Southern Africa.
3|Death Valley is in which desert?|Mojave|Sonoran|Chihuahuan|Great Basin|In California.
2|Which is the largest desert overall (including cold deserts)?|Antarctic|Sahara|Arctic|Gobi|Low precipitation defines a desert.
3|The Great Victoria Desert is in which country?|Australia|USA|Mexico|Namibia|The largest in Australia.
2|What is a fertile area in a desert with water called?|Oasis|Dune|Mesa|Wadi|Fed by springs or groundwater.
2|What are hills of sand formed by wind called?|Dunes|Mesas|Buttes|Moraines|Sand dunes.
3|Which desert covers much of Namibia's coast?|Namib|Kalahari|Karoo|Sahara|One of the oldest deserts.
2|The Rub' al Khali (Empty Quarter) is in which desert?|Arabian Desert|Sahara|Gobi|Syrian Desert|The largest sand sea.

# Landmarks
1|In which city is the Eiffel Tower?|Paris|London|Rome|Berlin|Built in 1889.
1|The Taj Mahal is in which city?|Agra|Delhi|Jaipur|Lucknow|On the Yamuna river.
2|Machu Picchu is in which country?|Peru|Mexico|Chile|Bolivia|In the Andes.
2|The Colosseum is in which city?|Rome|Athens|Florence|Istanbul|An ancient amphitheatre.
2|Petra is in which country?|Jordan|Egypt|Saudi Arabia|Syria|A rock-cut city.
2|The Statue of Liberty stands in which city?|New York|Washington, D.C.|Boston|Philadelphia|On Liberty Island.
2|Angkor Wat is in which country?|Cambodia|Thailand|Myanmar|Laos|A temple complex.
3|Christ the Redeemer overlooks which city?|Rio de Janeiro|São Paulo|Buenos Aires|Lima|On Corcovado mountain.
2|The Sydney Opera House is in which country?|Australia|New Zealand|UK|South Africa|Opened in 1973.
3|Chichén Itzá is a ruin of which civilisation?|Maya|Inca|Aztec|Olmec|In Mexico's Yucatán.
2|Big Ben is in which city?|London|Paris|Dublin|Edinburgh|The bell of the Elizabeth Tower.
3|The Burj Khalifa is in which city?|Dubai|Abu Dhabi|Doha|Riyadh|Completed in 2010 at 828 m tall.
2|The Gateway of India is in which city?|Mumbai|Delhi|Kolkata|Chennai|Built in 1924.
2|The Leaning Tower is in which Italian city?|Pisa|Rome|Milan|Florence|It leans about 4°.
`;

export const GEOGRAPHY = parseBank(RAW, 'geo');
