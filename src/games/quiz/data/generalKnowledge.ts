import { parseBank } from '../bank';

const RAW = `
# Science
1|What is the chemical symbol for water?|H₂O|CO₂|O₂|NaCl|Two hydrogen atoms bonded to one oxygen atom.
1|What force pulls objects towards Earth?|Gravity|Magnetism|Friction|Inertia|Gravity attracts masses toward each other.
1|What is the boiling point of water at sea level?|100 °C|90 °C|120 °C|80 °C|At 1 atmosphere pressure water boils at 100 °C (212 °F).
2|What is the chemical symbol for gold?|Au|Ag|Gd|Go|From the Latin "aurum".
2|What is the centre of an atom called?|Nucleus|Electron|Shell|Orbit|The nucleus holds protons and neutrons.
1|Which planet do we live on?|Earth|Mars|Venus|Jupiter|Earth is the third planet from the Sun.
2|What is the speed of light, approximately?|300,000 km/s|30,000 km/s|3,000 km/s|3,000,000 km/s|About 299,792 km per second in a vacuum.
2|What gas do humans breathe out that plants use?|Carbon dioxide|Oxygen|Nitrogen|Helium|We exhale CO₂, which plants use in photosynthesis.
2|What is the most abundant gas in Earth's atmosphere?|Nitrogen|Oxygen|Carbon dioxide|Argon|About 78% of air is nitrogen.
3|What is the atomic number of carbon?|6|12|8|14|Carbon has six protons.
1|Which organ helps us see?|Eyes|Ears|Nose|Skin|Eyes detect light.
2|What is H in the periodic table?|Hydrogen|Helium|Hafnium|Holmium|Hydrogen is element 1.
2|What is the unit of electrical resistance?|Ohm|Volt|Ampere|Watt|Named after Georg Ohm.
3|Who proposed the theory of general relativity?|Albert Einstein|Isaac Newton|Niels Bohr|Stephen Hawking|Einstein published it in 1915.
2|Who formulated the laws of motion and universal gravitation?|Isaac Newton|Galileo Galilei|Albert Einstein|Johannes Kepler|Newton's Principia appeared in 1687.
1|What do bees collect from flowers?|Nectar and pollen|Water only|Leaves|Seeds|Nectar becomes honey; pollen is food.
2|What is the freezing point of water in Fahrenheit?|32 °F|0 °F|100 °F|212 °F|0 °C equals 32 °F.
2|What type of energy does a moving object have?|Kinetic energy|Potential energy|Chemical energy|Nuclear energy|Kinetic energy is energy of motion.
3|What is the pH of pure water at 25 °C?|7|0|14|5|Neutral pH is 7.
2|What is the powerhouse of the cell?|Mitochondria|Nucleus|Ribosome|Golgi body|Mitochondria release energy from food.
1|Which is a mammal: shark, dolphin, tuna or octopus?|Dolphin|Shark|Tuna|Octopus|Dolphins breathe air and feed their young milk.
2|What is the hardest natural mineral?|Diamond|Quartz|Topaz|Corundum|Diamond is 10 on the Mohs scale.
3|Which scientist discovered radioactivity in uranium in 1896?|Henri Becquerel|Marie Curie|Ernest Rutherford|J. J. Thomson|Becquerel discovered it; the Curies researched it further.
2|Which vitamin is plentiful in oranges?|Vitamin C|Vitamin D|Vitamin B12|Vitamin K|Citrus fruits are rich in vitamin C.
2|What is the study of living things called?|Biology|Geology|Physics|Chemistry|Bio = life, logy = study.
1|What do we call animals that eat only plants?|Herbivores|Carnivores|Omnivores|Insectivores|Cows and deer are herbivores.
3|What particle has a negative charge?|Electron|Proton|Neutron|Photon|Electrons carry negative charge.
2|What is NaCl commonly called?|Table salt|Baking soda|Sugar|Chalk|Sodium chloride is table salt.
2|What instrument measures temperature?|Thermometer|Barometer|Hygrometer|Speedometer|Thermo = heat.
3|Which element has the symbol Fe?|Iron|Fluorine|Fermium|Francium|From the Latin "ferrum".
2|How many bones are in the adult human body?|206|306|196|216|Adults have 206 bones.
1|What is the largest planet in our Solar System?|Jupiter|Saturn|Earth|Neptune|Jupiter is a gas giant.
2|What do you call the change from gas to liquid?|Condensation|Evaporation|Melting|Freezing|Water vapour condenses into droplets.
3|What is the SI unit of force?|Newton|Joule|Pascal|Watt|1 N accelerates 1 kg at 1 m/s².
2|What part of a plant conducts photosynthesis mostly?|Leaves|Roots|Flowers|Bark|Leaves contain most chlorophyll.
1|Which sense uses the ears?|Hearing|Sight|Taste|Smell|Ears detect sound.
2|What is the closest planet to the Sun?|Mercury|Venus|Mars|Earth|Mercury orbits closest.
3|DNA stands for what?|Deoxyribonucleic acid|Dinitrogen acid|Dual nucleic acid|Deoxyribose nitrate|DNA carries genetic instructions.
2|Which blood type is called the universal donor (red cells)?|O negative|AB positive|A positive|B negative|O− red cells can be given to most recipients.
3|What is absolute zero on the Celsius scale?|−273.15 °C|−100 °C|0 °C|−459.67 °C|−459.67 is the Fahrenheit value.
1|Which state of matter has a fixed shape?|Solid|Liquid|Gas|Plasma|Solids keep their shape.
2|What does a seismograph measure?|Earthquakes|Wind speed|Rainfall|Air pressure|It records ground vibrations.
2|What type of animal is a frog?|Amphibian|Reptile|Mammal|Fish|Frogs live both in water and on land.
3|What is the chemical formula of methane?|CH₄|CO₂|C₂H₆|NH₃|One carbon atom and four hydrogens.
2|What colour light has the longest wavelength in the visible spectrum?|Red|Violet|Blue|Green|Red ≈ 700 nm, violet ≈ 400 nm.
1|What do caterpillars become?|Butterflies or moths|Spiders|Beetles|Worms|Through metamorphosis.
3|Who developed the periodic table in 1869?|Dmitri Mendeleev|John Dalton|Antoine Lavoisier|Robert Boyle|Mendeleev left gaps for undiscovered elements.
2|Which metal is liquid at room temperature?|Mercury|Lead|Tin|Aluminium|Mercury melts at −39 °C.
2|Sound travels fastest through which?|Solids|Liquids|Gases|Vacuum|Particles are closest together in solids; sound can't travel in a vacuum.
3|What is the most abundant element in the universe?|Hydrogen|Helium|Oxygen|Carbon|About 74% of ordinary matter by mass is hydrogen.

# History
2|In which year did World War II end?|1945|1944|1918|1950|Germany surrendered in May and Japan in September 1945.
2|In which year did World War I begin?|1914|1912|1918|1939|It began in July 1914.
2|Who was the first President of the United States?|George Washington|Abraham Lincoln|Thomas Jefferson|John Adams|Washington served 1789–1797.
2|Which ancient civilisation built the pyramids of Giza?|Ancient Egyptians|Romans|Greeks|Mayans|Built around 2600–2500 BCE.
3|Who was the first Emperor of Rome?|Augustus|Julius Caesar|Nero|Caligula|Augustus ruled from 27 BCE; Caesar was dictator, not emperor.
2|In which year did humans first land on the Moon?|1969|1965|1972|1959|Apollo 11 landed on 20 July 1969.
1|Who is known as the "Father of the Nation" in India?|Mahatma Gandhi|Jawaharlal Nehru|Subhas Chandra Bose|B. R. Ambedkar|Gandhi led the non-violent independence movement.
2|In which year did India gain independence?|1947|1950|1942|1930|15 August 1947.
2|The Berlin Wall fell in which year?|1989|1991|1985|1979|It fell on 9 November 1989.
3|Which empire was ruled by Genghis Khan?|Mongol Empire|Ottoman Empire|Persian Empire|Mughal Empire|He founded it in 1206.
2|Who was the British Prime Minister for most of World War II?|Winston Churchill|Neville Chamberlain|Clement Attlee|Margaret Thatcher|Churchill led from 1940 to 1945.
2|Which ship sank on its maiden voyage in 1912?|Titanic|Lusitania|Britannic|Mayflower|It struck an iceberg on 15 April 1912.
3|The Magna Carta was signed in which year?|1215|1066|1492|1588|King John sealed it at Runnymede.
2|Who sailed to the Americas in 1492?|Christopher Columbus|Vasco da Gama|Ferdinand Magellan|James Cook|Columbus reached the Caribbean.
3|Which explorer first sailed from Europe to India around Africa?|Vasco da Gama|Columbus|Magellan|Marco Polo|He reached Calicut in 1498.
2|Who was the first woman to win a Nobel Prize?|Marie Curie|Mother Teresa|Rosalind Franklin|Florence Nightingale|Curie won Physics in 1903.
2|Which wall did the Romans build across northern Britain?|Hadrian's Wall|Antonine's Gate|The Great Wall|Offa's Dyke|Built from 122 CE.
1|Who was the first man in space?|Yuri Gagarin|Neil Armstrong|John Glenn|Buzz Aldrin|Gagarin flew on 12 April 1961.
3|The French Revolution began in which year?|1789|1776|1804|1815|The Bastille was stormed on 14 July 1789.
2|The American Declaration of Independence was adopted in which year?|1776|1789|1812|1865|On 4 July 1776.
3|Who was the Mughal emperor who built the Taj Mahal?|Shah Jahan|Akbar|Babur|Aurangzeb|In memory of his wife Mumtaz Mahal.
2|Who led the Salt March in 1930?|Mahatma Gandhi|Bhagat Singh|Sardar Patel|Lala Lajpat Rai|A protest against the British salt tax.
3|The Battle of Hastings took place in which year?|1066|1166|966|1215|William of Normandy defeated Harold II.
2|Which civilisation built Machu Picchu?|Inca|Aztec|Maya|Olmec|15th-century Inca citadel in Peru.
2|Who was the first Prime Minister of India?|Jawaharlal Nehru|Sardar Patel|Lal Bahadur Shastri|Indira Gandhi|Nehru served 1947–1964.
3|Which ancient wonder stood in Alexandria?|The Lighthouse (Pharos)|The Hanging Gardens|The Colossus|The Mausoleum|The Pharos of Alexandria guided ships.
2|Who wrote the Communist Manifesto with Friedrich Engels?|Karl Marx|Vladimir Lenin|Joseph Stalin|Leon Trotsky|Published in 1848.
2|Which country gifted the Statue of Liberty to the USA?|France|Britain|Spain|Netherlands|Dedicated in 1886.
3|Who was the Egyptian boy-king whose tomb was found in 1922?|Tutankhamun|Ramesses II|Akhenaten|Khufu|Howard Carter found the tomb.
2|The Renaissance began in which country?|Italy|France|England|Spain|In 14th-century Florence.
1|Who was Abraham Lincoln?|A US President|A British King|A scientist|An explorer|The 16th US President.
3|Which Indian emperor embraced Buddhism after the Kalinga war?|Ashoka|Chandragupta Maurya|Akbar|Harsha|Ashoka spread Buddhism widely.
2|Nelson Mandela became President of South Africa in which year?|1994|1990|1989|2000|After the first all-race elections.
2|Who discovered penicillin in 1928?|Alexander Fleming|Louis Pasteur|Joseph Lister|Robert Koch|He noticed mould killing bacteria.
3|Which war was fought between the North and South of the USA (1861–65)?|American Civil War|War of Independence|War of 1812|Mexican–American War|It ended slavery in the USA.
2|Who was known as the "Iron Man of India"?|Sardar Vallabhbhai Patel|Bhagat Singh|B. R. Ambedkar|Netaji Bose|He unified over 560 princely states.
3|The Ottoman Empire captured Constantinople in which year?|1453|1066|1517|1389|Ending the Byzantine Empire.
2|What was the name of the trade route linking China with the West?|Silk Road|Spice Lane|Amber Way|Tea Trail|It carried silk, spices and ideas.
2|Who was Cleopatra?|Last active ruler of Ptolemaic Egypt|A Roman empress|A Greek goddess|A Persian queen|She died in 30 BCE.
3|Which treaty ended World War I?|Treaty of Versailles|Treaty of Paris|Treaty of Rome|Treaty of Utrecht|Signed in 1919.
1|What did ancient Egyptians use to write?|Hieroglyphs|Latin letters|Runes|Cyrillic|A picture-based writing system.
2|The Indian Constitution came into effect on which date?|26 January 1950|15 August 1947|26 November 1949|2 October 1950|Celebrated as Republic Day.
3|Who was the founder of the Maurya Empire?|Chandragupta Maurya|Ashoka|Bindusara|Chanakya|Around 321 BCE, guided by Chanakya.
2|Which city was buried by Mount Vesuvius in 79 CE?|Pompeii|Rome|Athens|Naples|Ash preserved the city.
2|Who was the first female Prime Minister of the UK?|Margaret Thatcher|Theresa May|Queen Victoria|Indira Gandhi|She took office in 1979.
3|Who was the first female Prime Minister of India?|Indira Gandhi|Sarojini Naidu|Pratibha Patil|Sushma Swaraj|She became PM in 1966.
2|Which empire built the Colosseum?|Roman Empire|Greek Empire|Persian Empire|Byzantine Empire|Completed in 80 CE.
2|What was the Cold War mainly between?|USA and USSR|UK and France|China and Japan|Germany and Italy|Roughly 1947–1991.
3|The Battle of Plassey (1757) established which power in Bengal?|The British East India Company|The Mughals|The Marathas|The French|Robert Clive defeated Siraj-ud-Daulah.
1|What were knights famous for wearing?|Armour|Kimonos|Togas|Saris|Medieval knights wore metal armour.

# Geography
1|What is the largest continent?|Asia|Africa|Europe|North America|Asia covers about 30% of land area.
1|What is the capital of Japan?|Tokyo|Osaka|Kyoto|Seoul|Tokyo is Japan's capital.
2|What is the longest river in Africa?|Nile|Congo|Niger|Zambezi|About 6,650 km long.
2|What is the highest mountain on Earth?|Mount Everest|K2|Kangchenjunga|Mount Kilimanjaro|8,849 m above sea level.
2|Which desert is the largest hot desert?|Sahara|Kalahari|Thar|Gobi|It covers much of North Africa.
2|What is the capital of Australia?|Canberra|Sydney|Melbourne|Perth|Canberra was purpose-built.
1|How many continents are there?|7|5|6|8|Asia, Africa, N. America, S. America, Antarctica, Europe, Australia/Oceania.
2|Which ocean lies between Africa and Australia?|Indian Ocean|Pacific Ocean|Atlantic Ocean|Southern Ocean|The Indian Ocean.
3|What is the capital of Canada?|Ottawa|Toronto|Vancouver|Montreal|Ottawa, in Ontario.
2|Which country has the most islands?|Sweden|Indonesia|Philippines|Norway|Sweden has over 200,000 islands.
2|Which is the longest river in India?|Ganga|Godavari|Yamuna|Brahmaputra|About 2,525 km within India.
3|What is the capital of Brazil?|Brasília|Rio de Janeiro|São Paulo|Salvador|Inaugurated in 1960.
1|Which continent is Egypt in?|Africa|Asia|Europe|South America|Mostly in north-east Africa.
2|Mount Kilimanjaro is in which country?|Tanzania|Kenya|Uganda|Ethiopia|Africa's highest peak.
2|Which country is known as the Land of the Rising Sun?|Japan|China|South Korea|Thailand|"Nihon" means origin of the sun.
3|Which strait separates Europe from Africa?|Strait of Gibraltar|Bosporus|Strait of Hormuz|Bering Strait|Between Spain and Morocco.
2|What is the capital of Egypt?|Cairo|Alexandria|Giza|Luxor|Cairo lies on the Nile.
2|The Amazon rainforest is mostly in which country?|Brazil|Peru|Colombia|Venezuela|About 60% is in Brazil.
3|What is the deepest point in the ocean?|Challenger Deep (Mariana Trench)|Puerto Rico Trench|Java Trench|Tonga Trench|Nearly 11,000 m deep.
1|What is the capital of the USA?|Washington, D.C.|New York|Los Angeles|Chicago|Washington, D.C.
2|Which line divides Earth into Northern and Southern Hemispheres?|Equator|Prime Meridian|Tropic of Cancer|Arctic Circle|0° latitude.
2|What is the largest country in South America?|Brazil|Argentina|Peru|Colombia|Brazil covers nearly half the continent.
3|Lake Baikal, the deepest lake, is in which country?|Russia|Mongolia|Kazakhstan|China|In Siberia, over 1,600 m deep.
2|Which Indian state is known as "God's Own Country"?|Kerala|Goa|Karnataka|Tamil Nadu|Kerala's tourism slogan.
2|What is the capital of Germany?|Berlin|Munich|Frankfurt|Hamburg|Berlin.
3|Which is the largest island in the world (not a continent)?|Greenland|New Guinea|Borneo|Madagascar|Greenland covers about 2.1 million km².
1|Which country has the Eiffel Tower?|France|Italy|Spain|Belgium|In Paris.
2|Which mountain range separates India from Tibet?|Himalayas|Andes|Alps|Rockies|The Himalayas.
2|What is the capital of Italy?|Rome|Milan|Venice|Naples|Rome.
3|Which African country was formerly called Abyssinia?|Ethiopia|Eritrea|Somalia|Sudan|Ethiopia.
2|Which river flows through London?|Thames|Seine|Danube|Rhine|The River Thames.
2|Which country is both in Europe and Asia and has Istanbul?|Turkey|Greece|Iran|Georgia|Istanbul straddles the Bosporus.
3|What is the driest non-polar desert?|Atacama|Sahara|Gobi|Namib|Some Atacama stations have never recorded rain.
1|Which is the coldest continent?|Antarctica|Europe|Asia|North America|Antarctica.
2|Which country is called the "Land of a Thousand Lakes"?|Finland|Canada|Sweden|Norway|Finland has around 188,000 lakes.
2|What is the capital of Russia?|Moscow|Saint Petersburg|Kazan|Novosibirsk|Moscow.
3|The Danube river empties into which sea?|Black Sea|Mediterranean|Baltic Sea|North Sea|Via a delta in Romania.
2|Which US state is made up of islands in the Pacific?|Hawaii|Alaska|California|Florida|Hawaii.
2|Which is the largest state of India by area?|Rajasthan|Madhya Pradesh|Maharashtra|Uttar Pradesh|Rajasthan.
3|The Great Barrier Reef lies off which Australian state?|Queensland|New South Wales|Victoria|Western Australia|Off Queensland's coast.
1|Which ocean is the largest?|Pacific|Atlantic|Indian|Arctic|The Pacific.
2|What is the capital of China?|Beijing|Shanghai|Hong Kong|Guangzhou|Beijing.
2|Which European country is shaped like a boot?|Italy|Greece|Portugal|Croatia|Italy.
3|What is the capital of New Zealand?|Wellington|Auckland|Christchurch|Queenstown|Wellington.
2|The Thar Desert lies mostly in which Indian state?|Rajasthan|Gujarat|Punjab|Haryana|Rajasthan.
2|Which country has the largest population in Africa?|Nigeria|Egypt|Ethiopia|South Africa|Nigeria has been Africa's most populous country for decades.
3|Which country has the longest coastline?|Canada|Australia|Russia|Indonesia|About 202,000 km.
2|What is the capital of Spain?|Madrid|Barcelona|Seville|Valencia|Madrid.
1|What is the name of the imaginary line at 0° longitude?|Prime Meridian|Equator|Tropic of Capricorn|Date Line|It passes through Greenwich.
2|The Sundarbans mangrove forest is shared by India and which country?|Bangladesh|Myanmar|Nepal|Sri Lanka|In the Ganges delta.

# Culture
2|Who wrote "Romeo and Juliet"?|William Shakespeare|Charles Dickens|Jane Austen|Mark Twain|Written around 1595.
2|Who painted the Mona Lisa?|Leonardo da Vinci|Michelangelo|Raphael|Van Gogh|In the early 1500s.
2|Which festival is known as the Festival of Lights in India?|Diwali|Holi|Eid|Pongal|Lamps celebrate the victory of light over darkness.
2|Holi is famous as the festival of what?|Colours|Lights|Harvest|Kites|People throw coloured powder.
2|Who wrote "Harry Potter"?|J. K. Rowling|J. R. R. Tolkien|C. S. Lewis|Roald Dahl|The first book appeared in 1997.
3|Who wrote India's national anthem "Jana Gana Mana"?|Rabindranath Tagore|Bankim Chandra Chatterjee|Sarojini Naidu|Muhammad Iqbal|Tagore composed it.
3|Who wrote "Vande Mataram", India's national song?|Bankim Chandra Chatterjee|Rabindranath Tagore|Subramania Bharati|Premchand|From his novel "Anandamath".
2|Which instrument has 88 keys?|Piano|Organ|Harp|Accordion|A standard piano.
1|What colour do you get by mixing red and white?|Pink|Purple|Orange|Brown|Red + white = pink.
2|Which classical dance form comes from Tamil Nadu?|Bharatanatyam|Kathak|Kathakali|Odissi|Bharatanatyam.
3|Kathakali is a classical dance from which Indian state?|Kerala|Tamil Nadu|Odisha|Manipur|Known for elaborate make-up.
2|Who wrote "Pride and Prejudice"?|Jane Austen|Emily Brontë|Charlotte Brontë|Mary Shelley|Published in 1813.
2|Who composed the "Fifth Symphony" with its famous four-note opening?|Ludwig van Beethoven|Mozart|Bach|Tchaikovsky|Premiered in 1808.
3|Which epic includes the Bhagavad Gita?|Mahabharata|Ramayana|Iliad|Odyssey|It's in the Bhishma Parva.
2|Who is the author of the Ramayana (Sanskrit)?|Valmiki|Vyasa|Kalidasa|Tulsidas|Tulsidas wrote the later Ramcharitmanas.
2|Who wrote "The Adventures of Tom Sawyer"?|Mark Twain|Charles Dickens|Jack London|Ernest Hemingway|Published in 1876.
1|How many colours are in a rainbow, traditionally?|7|5|6|8|Red, orange, yellow, green, blue, indigo, violet.
3|Which Greek poet is credited with the Iliad and the Odyssey?|Homer|Sophocles|Plato|Aesop|Composed around the 8th century BCE.
2|Which language has the most native speakers?|Mandarin Chinese|English|Hindi|Spanish|Over 900 million native speakers.
2|The Olympic rings have how many circles?|5|4|6|7|Representing the inhabited continents.
3|Who wrote "Gitanjali", winning the Nobel Prize in 1913?|Rabindranath Tagore|Sri Aurobindo|R. K. Narayan|Vikram Seth|First non-European literature laureate.
2|Who painted "The Starry Night"?|Vincent van Gogh|Monet|Picasso|Cézanne|Painted in 1889.
2|Origami is the art of folding what?|Paper|Cloth|Metal|Leaves|Japanese paper folding.
3|Which Russian author wrote "War and Peace"?|Leo Tolstoy|Fyodor Dostoevsky|Anton Chekhov|Ivan Turgenev|Published 1865–1869.
2|Which country is famous for flamenco dance?|Spain|Mexico|Argentina|Portugal|Flamenco comes from Andalusia.
2|Tango originated in which country?|Argentina|Brazil|Cuba|Spain|In Buenos Aires.
1|What is a haiku?|A short Japanese poem|A dance|A food|A sword|Usually 5-7-5 syllables.
3|Who wrote "Godan"?|Munshi Premchand|Rabindranath Tagore|Harivansh Rai Bachchan|Mahadevi Verma|A Hindi novel from 1936.
2|Which fictional detective lives at 221B Baker Street?|Sherlock Holmes|Hercule Poirot|Miss Marple|Nancy Drew|Created by Arthur Conan Doyle.
2|Who created Hercule Poirot?|Agatha Christie|Arthur Conan Doyle|Dorothy Sayers|Edgar Allan Poe|Poirot first appeared in 1920.
3|Which instrument did Ravi Shankar make famous worldwide?|Sitar|Tabla|Sarod|Veena|He was a sitar maestro.
2|Which festival marks the Chinese New Year?|Spring Festival|Mid-Autumn Festival|Lantern Festival only|Dragon Boat Festival|The Spring Festival.
1|Which art uses small pieces of glass or stone to make pictures?|Mosaic|Fresco|Sketch|Sculpture|Mosaic.
3|Who wrote "One Hundred Years of Solitude"?|Gabriel García Márquez|Jorge Luis Borges|Pablo Neruda|Isabel Allende|Published in 1967.
2|Which country is home to the art of ikebana (flower arranging)?|Japan|China|Korea|Thailand|Japanese flower arranging.
2|Who wrote "A Christmas Carol"?|Charles Dickens|Lewis Carroll|Oscar Wilde|Thomas Hardy|Published in 1843.
2|Which festival is celebrated by flying kites in Gujarat in January?|Uttarayan (Makar Sankranti)|Navratri|Onam|Baisakhi|Uttarayan marks the sun's northward journey.
3|Which Indian poet is known as the "Nightingale of India"?|Sarojini Naidu|Lata Mangeshkar|Mahadevi Verma|Kamala Das|She was also a freedom fighter.
1|What do you call a story about animals with a moral, like those by Aesop?|Fable|Novel|Biography|Sonnet|Fables teach lessons.
2|Who wrote "Alice's Adventures in Wonderland"?|Lewis Carroll|Roald Dahl|J. M. Barrie|Beatrix Potter|Published in 1865.
3|Which city hosts the Louvre museum?|Paris|London|Madrid|Rome|The Louvre is in Paris.
2|Who wrote "The Jungle Book"?|Rudyard Kipling|R. L. Stevenson|Jules Verne|H. G. Wells|Published in 1894.
2|Onam is a harvest festival of which state?|Kerala|Punjab|Assam|Bengal|Celebrated with boat races and feasts.
3|Who wrote "Don Quixote"?|Miguel de Cervantes|Lope de Vega|Dante Alighieri|Boccaccio|Published 1605 and 1615.
2|Which Italian poet wrote "The Divine Comedy"?|Dante Alighieri|Petrarch|Virgil|Boccaccio|Completed around 1320.
1|What is the national bird of India?|Peacock|Parrot|Eagle|Sparrow|The Indian peafowl.
2|The Panchatantra is a collection of what?|Animal fables|Hymns|Laws|Maps|Ancient Indian fables.
3|Who wrote "Les Misérables"?|Victor Hugo|Alexandre Dumas|Gustave Flaubert|Émile Zola|Published in 1862.
2|Which country celebrates Thanksgiving with turkey dinners in November?|USA|UK|Australia|India|On the fourth Thursday of November.
2|"Kabuki" is a traditional theatre form of which country?|Japan|China|Korea|Vietnam|Known for stylised drama.

# Sports
1|How many players are on a football (soccer) team on the field?|11|10|9|12|Including the goalkeeper.
1|How many players does a cricket team field?|11|10|12|9|Eleven players per side.
2|How often are the Summer Olympics usually held?|Every 4 years|Every 2 years|Every year|Every 5 years|The Olympiad is four years.
2|Which sport uses a shuttlecock?|Badminton|Tennis|Squash|Table tennis|Also called a birdie.
2|How many points is a touchdown worth in American football?|6|7|3|2|The extra point makes it seven.
2|In tennis, what is a score of zero called?|Love|Nil|Duck|Zero|"Love" means zero in tennis.
2|In cricket, what is a score of zero by a batter called?|Duck|Love|Nil|Blank|Out for nought is a "duck".
3|How many balls are in a standard over in cricket?|6|5|8|4|Six legal deliveries.
2|Which country hosted the first modern Olympics in 1896?|Greece|France|USA|UK|In Athens.
2|How many rings are on the Olympic flag?|5|4|6|7|Five interlocking rings.
2|In basketball, how many points is a shot from beyond the arc?|3|2|4|1|The three-point line.
1|Which sport is played at Wimbledon?|Tennis|Golf|Cricket|Football|The oldest tennis tournament.
3|How long is a marathon?|42.195 km|40 km|26 km|50 km|26.2 miles.
2|What is the national sport of Japan?|Sumo wrestling|Judo|Karate|Baseball|Sumo is considered the national sport.
2|In which sport do you perform a "slam dunk"?|Basketball|Volleyball|Tennis|Handball|Dunking the ball through the hoop.
3|How many players are on a volleyball team on court?|6|5|7|8|Six per side.
2|Which country won the first Cricket World Cup in 1975?|West Indies|Australia|England|India|They beat Australia at Lord's.
2|In which year did India win its first Cricket World Cup?|1983|1987|2011|1975|Under Kapil Dev at Lord's.
3|How many squares are on a chessboard?|64|81|100|49|8 × 8.
2|In golf, what is one stroke under par called?|Birdie|Eagle|Bogey|Albatross|Eagle is two under; bogey is one over.
2|How many players are in a basketball team on court?|5|6|7|4|Five per side.
3|Which hockey nation won six consecutive Olympic gold medals from 1928 to 1956?|India|Pakistan|Netherlands|Germany|India dominated field hockey.
1|What colour is the bullseye on a standard dartboard?|Red|Blue|Yellow|White|The inner bull is red.
2|How many holes in a standard round of golf?|18|9|12|20|Eighteen holes.
2|Which sport uses the term "home run"?|Baseball|Cricket|Rugby|Hockey|Hitting the ball out of the park.
3|A rugby union team has how many players on the field?|15|13|11|12|Rugby league has 13.
2|In which sport is the Davis Cup contested?|Tennis|Golf|Cricket|Rowing|Men's international team tennis.
2|Which country is the birthplace of football (soccer) rules (1863)?|England|Brazil|Italy|Spain|The Football Association was founded in London.
3|The Ranji Trophy is associated with which sport?|Cricket|Hockey|Football|Kabaddi|India's domestic first-class cricket.
2|In table tennis, a game is usually played to how many points?|11|21|15|10|Since 2001, 11 points (win by 2).
1|What do you hit in tennis?|A ball|A shuttlecock|A puck|A disc|A felt-covered ball.
2|What object is hit in ice hockey?|Puck|Ball|Shuttle|Disc|A hard rubber puck.
3|What is the maximum score in a single frame of ten-pin bowling?|30|10|20|300|Three strikes add up to 30; a perfect game is 300.
2|Kabaddi originated in which country?|India|Iran|Bangladesh|Pakistan|Ancient Indian sport.
2|Which sport is associated with the Tour de France?|Cycling|Running|Motor racing|Sailing|First held in 1903.
3|How many players on each side in a polo match?|4|6|5|7|Four riders per team.
2|In football, what is it called when a player scores three goals in one match?|Hat-trick|Triple|Treble|Brace|A brace is two goals.
2|Which martial art's name means "the gentle way"?|Judo|Karate|Taekwondo|Kung fu|Founded by Kano Jigoro.
3|Which athlete won 23 Olympic gold medals in swimming?|Michael Phelps|Mark Spitz|Ian Thorpe|Ryan Lochte|Most Olympic golds ever.
2|Usain Bolt is from which country?|Jamaica|USA|Kenya|Trinidad|Sprinting legend.
1|In which sport would you use a racket and a net, and serve?|Tennis|Football|Swimming|Running|Tennis.
2|What is the length of a cricket pitch?|22 yards|20 yards|24 yards|18 yards|About 20.12 metres.
3|Which sport uses the terms "bogey" and "eagle"?|Golf|Darts|Snooker|Archery|Golf scoring terms.
2|In snooker, how many points is the black ball worth?|7|6|5|8|The highest-value colour.
2|What shape is a rugby ball?|Oval|Round|Square|Triangular|A prolate spheroid.
3|Which country invented the sport of badminton in its modern form?|England|India|China|Denmark|Named after Badminton House (based on the Indian game "poona").
2|The FIFA World Cup is held every how many years?|4|2|3|5|Since 1930 (except during WWII).
2|How many points for a goal in field hockey?|1|2|3|5|One goal = one point.
1|Which sport takes place in a pool?|Swimming|Archery|Fencing|Skiing|Swimming.
2|Which game is known as the "game of kings"?|Chess|Polo|Golf|Cricket|Chess (polo is the "sport of kings").

# General Knowledge
1|How many days are in a leap year?|366|365|364|360|February has 29 days in a leap year.
1|How many hours are in a day?|24|12|36|48|Twenty-four.
1|How many sides does a triangle have?|3|4|5|6|Tri = three.
1|What is the opposite of "north"?|South|East|West|Up|South.
2|How many minutes are in a day?|1440|1200|1000|3600|24 × 60 = 1440.
2|How many years are in a century?|100|10|1000|50|A century = 100 years.
2|What do we call a baby cat?|Kitten|Puppy|Cub|Calf|Kitten.
2|How many colours does a traffic light usually have?|3|2|4|5|Red, amber, green.
2|Which month has 28 or 29 days?|February|April|June|September|February.
2|What is the freezing point of water?|0 °C|10 °C|−10 °C|4 °C|0 °C at sea level.
1|What is the colour of the sky on a clear day?|Blue|Green|Red|Yellow|Rayleigh scattering of sunlight.
2|How many weeks are in a year?|52|48|50|54|52 weeks plus a day or two.
2|Which is the smallest prime number?|2|1|3|0|2 is the only even prime.
3|How many zeros are in one million?|6|5|7|9|1,000,000.
2|What do bees produce?|Honey|Milk|Silk|Wool|Honey (and beeswax).
2|Which animal is known as the "Ship of the Desert"?|Camel|Horse|Elephant|Donkey|Camels cross deserts.
1|What shape has four equal sides and four right angles?|Square|Rectangle|Triangle|Circle|A square.
2|What is the currency of the United Kingdom?|Pound sterling|Euro|Dollar|Franc|The pound.
2|What is the currency of India?|Rupee|Taka|Rupiah|Dinar|The Indian rupee.
3|How many seconds are in an hour?|3600|360|6000|60|60 × 60.
2|Which is the largest mammal?|Blue whale|Elephant|Giraffe|Whale shark|Blue whales can exceed 30 m.
2|Which bird is a symbol of peace?|Dove|Eagle|Crow|Owl|The white dove.
1|How many legs does an insect have?|6|8|4|10|Insects have six legs.
2|What do you call a person who writes poems?|Poet|Painter|Sculptor|Architect|A poet.
3|Which is the longest bone in the human body?|Femur|Tibia|Humerus|Fibula|The thigh bone.
2|Which planet is known as the "Morning Star"?|Venus|Mars|Mercury|Jupiter|Venus shines brightly at dawn.
2|How many sides does an octagon have?|8|6|10|12|Octa = eight.
2|Who is known as the "Missile Man of India"?|A. P. J. Abdul Kalam|Vikram Sarabhai|Homi Bhabha|C. V. Raman|He led India's missile programme.
3|Which Indian scientist won the 1930 Nobel Prize in Physics?|C. V. Raman|Homi Bhabha|J. C. Bose|S. N. Bose|For the Raman effect.
1|What do plants need from the sun?|Light|Sound|Wind|Rain|Sunlight powers photosynthesis.
2|Which is the national flower of India?|Lotus|Rose|Marigold|Jasmine|The lotus.
2|How many days are in a week?|7|5|6|8|Seven days.
3|What is the Roman numeral for 50?|L|C|D|X|L = 50, C = 100, D = 500.
2|What is the Roman numeral for 10?|X|V|L|I|X = 10.
2|Which organ purifies blood in the body?|Kidneys|Heart|Lungs|Stomach|Kidneys filter blood.
1|What is 10 × 10?|100|1000|20|110|One hundred.
2|What is the name for a young dog?|Puppy|Kitten|Foal|Lamb|Puppy.
3|What is the main language spoken in Brazil?|Portuguese|Spanish|English|French|Portuguese.
2|Which day comes after Friday?|Saturday|Sunday|Thursday|Monday|Saturday.
2|Which gas do we need to breathe to live?|Oxygen|Carbon dioxide|Helium|Hydrogen|Oxygen.
1|How many wheels does a bicycle have?|2|3|4|1|Bi = two.
2|In which direction does the sun rise?|East|West|North|South|Because Earth spins eastward.
3|What is a group of lions called?|Pride|Pack|Herd|Flock|A pride.
2|Which shape is a stop sign in most countries?|Octagon|Circle|Triangle|Square|An eight-sided red sign.
2|What is the tallest animal?|Giraffe|Elephant|Camel|Horse|Giraffes reach about 5.5 m.
3|What is the hottest planet in our Solar System?|Venus|Mercury|Mars|Jupiter|Its thick atmosphere traps heat.
2|How many players are in a chess game?|2|4|1|3|Two players.
1|What do we call frozen rain?|Hail or sleet|Fog|Mist|Dew|Ice pellets from clouds.
2|What is the primary colour that is NOT in green: red, yellow or blue? (paint)|Red|Yellow|Blue|All are in green|Green paint = yellow + blue.
3|How many teeth does an adult human usually have?|32|28|30|34|Including wisdom teeth.
`;

export const GENERAL_KNOWLEDGE = parseBank(RAW, 'gk');
