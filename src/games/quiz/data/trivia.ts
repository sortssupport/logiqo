import { parseBank } from '../bank';

const RAW = `
# Food & Drink
1|Which fruit is dried to make raisins?|Grape|Plum|Fig|Date|Raisins are dried grapes; dried plums are prunes.
1|Guacamole is made mainly from which fruit?|Avocado|Lime|Tomato|Mango|Mashed avocado is the base of guacamole.
1|Which nut is used to make marzipan?|Almond|Peanut|Cashew|Walnut|Marzipan is almond paste sweetened with sugar.
2|Saffron comes from which part of a crocus flower?|Stigma|Petal|Root|Seed|Saffron threads are the dried stigmas of Crocus sativus.
1|What is the main ingredient in hummus?|Chickpeas|Lentils|Kidney beans|Peas|Hummus is blended chickpeas with tahini, lemon and garlic.
2|Which country is the origin of the dish paella?|Spain|Italy|Mexico|Portugal|Paella comes from Valencia in Spain.
1|Tofu is made from which bean?|Soybean|Mung bean|Black bean|Fava bean|Tofu is curdled soy milk pressed into blocks.
2|What type of pastry is used for éclairs?|Choux pastry|Puff pastry|Shortcrust|Filo|Choux pastry puffs up with steam, leaving a hollow centre.
1|Which grain is used to make popcorn?|Maize (corn)|Rice|Wheat|Barley|Popcorn is a type of maize whose kernels burst when heated.
2|Which pigment makes turmeric yellow?|Curcumin|Capsaicin|Lycopene|Chlorophyll|Curcumin is the bright yellow compound in turmeric.
2|Which vegetable is the main ingredient of the soup borscht?|Beetroot|Cabbage|Potato|Carrot|Beetroot gives borscht its deep red colour.
1|Which fruit has its seeds on the outside?|Strawberry|Raspberry|Blueberry|Cherry|The "seeds" on a strawberry are actually tiny fruits called achenes.
2|What is the main ingredient in traditional Japanese miso?|Fermented soybeans|Rice vinegar|Seaweed|Fish|Miso is a paste of fermented soybeans with salt and koji.
3|Which chilli pepper was long considered among the hottest: Bhut jolokia comes from which country?|India|Mexico|Thailand|Peru|The bhut jolokia (ghost pepper) is from north-east India.
1|What is the main ingredient of an omelette?|Eggs|Milk|Flour|Cheese|An omelette is beaten eggs cooked in a pan.
2|Which drink is made from fermented tea and a culture of bacteria and yeast?|Kombucha|Kefir|Lassi|Mead|Kombucha is fermented sweet tea.
2|Mozzarella cheese is traditionally made from the milk of which animal?|Water buffalo|Goat|Sheep|Camel|Classic mozzarella di bufala uses water buffalo milk.
1|What do bees make from flower nectar?|Honey|Wax only|Jam|Syrup|Bees convert nectar into honey.
2|Which country is famous for inventing the croissant's ancestor, the kipferl?|Austria|France|Germany|Belgium|The crescent-shaped kipferl came from Austria before the French croissant.
3|What is the name of the Japanese art of making thin sheets of seaweed for sushi?|Nori|Wasabi|Mirin|Dashi|Nori is dried, pressed seaweed sheets.
2|Which fruit is known as the "king of fruits" in South-East Asia?|Durian|Mango|Jackfruit|Papaya|Durian, famous for its strong smell, is called the king of fruits.
1|Which vegetable makes people cry when cut?|Onion|Garlic|Leek|Potato|Onions release a sulphur compound that irritates the eyes.
2|Which bean is used to make chocolate?|Cacao bean|Coffee bean|Vanilla bean|Carob bean|Chocolate is made from roasted, ground cacao beans.
3|Which spice is the most expensive by weight?|Saffron|Vanilla|Cardamom|Cinnamon|Saffron must be hand-picked from crocus flowers.
1|Pasta originates mainly from which country's cuisine?|Italy|China|Greece|France|Pasta is a staple of Italian cooking.

# Nature
1|What gas do plants absorb from the air for photosynthesis?|Carbon dioxide|Oxygen|Nitrogen|Hydrogen|Plants take in CO₂ and release oxygen.
1|What is the largest ocean on Earth?|Pacific|Atlantic|Indian|Arctic|The Pacific covers about a third of Earth's surface.
2|What is the hardest natural substance?|Diamond|Quartz|Granite|Iron|Diamond scores 10 on the Mohs scale.
1|Which is the tallest type of grass?|Bamboo|Sugar cane|Wheat|Pampas grass|Some bamboo species exceed 30 metres.
2|What is a baby kangaroo called?|Joey|Cub|Kid|Calf|Young kangaroos and other marsupials are called joeys.
2|What do you call molten rock beneath Earth's surface?|Magma|Lava|Basalt|Obsidian|It's magma underground and lava once it erupts.
1|How many legs does a spider have?|8|6|10|12|Spiders are arachnids with eight legs.
2|Which tree produces acorns?|Oak|Maple|Pine|Birch|Acorns are the nuts of oak trees.
2|What is the study of weather called?|Meteorology|Geology|Ecology|Astronomy|Meteorology studies the atmosphere and weather.
3|What percentage of Earth's water is fresh water, approximately?|About 3%|About 25%|About 10%|About 50%|Roughly 97% is salt water in the oceans.
1|What colour is chlorophyll?|Green|Red|Yellow|Blue|Chlorophyll reflects green light.
2|Which bird is the fastest in a dive?|Peregrine falcon|Golden eagle|Swift|Albatross|Peregrines exceed 300 km/h when stooping.
2|What type of cloud is tall and produces thunderstorms?|Cumulonimbus|Cirrus|Stratus|Altostratus|Cumulonimbus clouds can tower over 10 km high.
1|What is frozen water called?|Ice|Steam|Dew|Fog|Water freezes into ice at 0 °C.
2|What is the world's largest desert, including polar deserts?|Antarctic Desert|Sahara|Gobi|Arabian|Antarctica is a desert due to its very low precipitation.
3|Which tree species includes the tallest living trees?|Coast redwood|Giant sequoia|Douglas fir|Eucalyptus|Coast redwoods in California exceed 115 m.
2|What causes the tides?|Mainly the Moon's gravity|The wind|Earth's rotation alone|Underwater volcanoes|The Moon's (and Sun's) gravity pull on the oceans.
1|What is a group of fish called?|A school|A herd|A flock|A pack|Fish swimming together form a school or shoal.
2|Which flower is known for following the sun when young?|Sunflower|Tulip|Daisy|Rose|Young sunflowers track the sun (heliotropism).
3|What is the name for animals that are active at dawn and dusk?|Crepuscular|Nocturnal|Diurnal|Arboreal|Crepuscular animals are active in twilight.
2|Which is the largest living land animal?|African elephant|Rhinoceros|Hippopotamus|Giraffe|African bush elephants can weigh over 6 tonnes.
1|What do caterpillars turn into?|Butterflies or moths|Beetles|Bees|Dragonflies|Caterpillars metamorphose into butterflies or moths.
2|What is the process of water turning into vapour called?|Evaporation|Condensation|Precipitation|Sublimation|Liquid water becomes gas through evaporation.
3|Which gemstone is a form of the mineral corundum and is red?|Ruby|Emerald|Garnet|Topaz|Red corundum is ruby; other colours are sapphire.
2|Which plant is the source of natural rubber?|Rubber tree (Hevea)|Oak|Palm|Bamboo|Latex is tapped from Hevea brasiliensis.

# Human Body
1|How many bones are in the adult human body?|206|186|226|300|Babies have about 300, many of which fuse.
1|Which organ pumps blood around the body?|Heart|Lungs|Liver|Kidneys|The heart is a muscular pump.
2|What is the largest organ of the human body?|Skin|Liver|Brain|Lungs|Skin covers about 2 square metres in adults.
2|Where is the smallest bone in the body?|The ear|The toe|The nose|The finger|The stapes in the middle ear is the smallest bone.
1|How many teeth does an adult usually have?|32|28|30|36|Including the four wisdom teeth.
2|Which blood cells fight infection?|White blood cells|Red blood cells|Platelets|Plasma cells only|White blood cells are part of the immune system.
2|Which organ filters blood to make urine?|Kidneys|Liver|Bladder|Spleen|The kidneys filter waste from the blood.
3|What is the longest bone in the human body?|Femur|Tibia|Humerus|Spine|The femur (thigh bone) is the longest and strongest.
1|Which sense is linked to the tongue?|Taste|Smell|Touch|Hearing|Taste buds are on the tongue.
2|What carries oxygen in red blood cells?|Haemoglobin|Insulin|Collagen|Keratin|Haemoglobin binds oxygen in the lungs.
2|What is the coloured part of the eye called?|Iris|Pupil|Retina|Cornea|The iris controls how much light enters.
3|Which gland produces insulin?|Pancreas|Thyroid|Pituitary|Adrenal|Beta cells in the pancreas release insulin.
1|What do the lungs help us do?|Breathe|Digest|See|Think|Lungs exchange oxygen and carbon dioxide.
2|What is the strongest muscle relative to its size, often cited?|Masseter (jaw)|Biceps|Heart|Calf|The masseter closes the jaw with great force.
2|Hair and nails are made mainly of which protein?|Keratin|Collagen|Elastin|Melanin|Keratin is a tough structural protein.
3|How many chambers does the human heart have?|4|2|3|6|Two atria and two ventricles.
1|Which organ do we think with?|Brain|Heart|Stomach|Liver|The brain controls thought.
2|What is the name of the tube connecting the mouth to the stomach?|Oesophagus|Trachea|Intestine|Larynx|Food travels down the oesophagus.
2|Which vitamin does the skin make in sunlight?|Vitamin D|Vitamin C|Vitamin A|Vitamin K|UVB light triggers vitamin D production.
3|Which part of the brain coordinates balance and movement?|Cerebellum|Cerebrum|Medulla|Hypothalamus|The cerebellum fine-tunes motor control.
1|How many lungs do humans have?|2|1|3|4|A left lung and a right lung.
2|What is the normal human body temperature, approximately?|37 °C|35 °C|39 °C|40 °C|About 37 °C (98.6 °F) on average.
2|Which joint connects the upper arm to the shoulder?|Ball-and-socket joint|Hinge joint|Pivot joint|Gliding joint|The shoulder is a ball-and-socket joint.
3|What is the medical name for the kneecap?|Patella|Scapula|Clavicle|Sternum|The patella protects the knee joint.
1|Which organ helps you smell?|Nose|Ear|Tongue|Eye|Smell receptors are in the nose.

# Inventions
2|Who is credited with inventing the telephone (patent 1876)?|Alexander Graham Bell|Thomas Edison|Nikola Tesla|Guglielmo Marconi|Bell received the US telephone patent in 1876.
2|Who developed the first practical light bulb in 1879?|Thomas Edison|Joseph Swan only|Benjamin Franklin|James Watt|Edison's long-lasting carbon filament bulb (Swan worked in parallel in Britain).
1|Who invented the World Wide Web?|Tim Berners-Lee|Bill Gates|Steve Jobs|Alan Turing|Berners-Lee proposed the web at CERN in 1989.
2|Which brothers made the first powered aeroplane flight in 1903?|The Wright brothers|The Lumière brothers|The Montgolfier brothers|The Grimm brothers|Orville and Wilbur Wright flew at Kitty Hawk.
2|Who invented the printing press with movable type in Europe?|Johannes Gutenberg|Leonardo da Vinci|Galileo|Isaac Newton|Gutenberg's press appeared around 1440.
3|Which ancient civilisation invented paper?|China|Egypt|Greece|Rome|Cai Lun refined papermaking in China around 105 CE.
2|Who discovered penicillin?|Alexander Fleming|Louis Pasteur|Marie Curie|Edward Jenner|Fleming noticed mould killing bacteria in 1928.
2|Who created the first vaccine (for smallpox)?|Edward Jenner|Louis Pasteur|Jonas Salk|Robert Koch|Jenner used cowpox in 1796.
1|What did Karl Benz build in 1885–86?|A petrol-powered car|A telephone|A radio|A camera|The Benz Patent-Motorwagen is considered the first modern car.
3|Who invented the alternating-current induction motor?|Nikola Tesla|Thomas Edison|Michael Faraday|James Watt|Tesla patented AC motors in 1888.
2|Who improved the steam engine with a separate condenser?|James Watt|George Stephenson|Isaac Newton|Robert Fulton|Watt's 1769 improvement made steam engines efficient.
2|Who is credited with inventing the radio telegraph?|Guglielmo Marconi|Alexander Bell|Samuel Morse|Heinrich Hertz|Marconi sent long-distance radio signals in the 1890s.
1|What did Galileo famously improve and point at the sky?|Telescope|Microscope|Compass|Clock|Galileo's telescope revealed Jupiter's moons in 1610.
3|Who invented dynamite?|Alfred Nobel|Robert Oppenheimer|Gottlieb Daimler|John Dalton|Nobel patented dynamite in 1867 and later founded the Nobel Prizes.
2|Which code of dots and dashes did Samuel Morse help develop?|Morse code|Braille|Binary|Semaphore|Morse code was used on the telegraph.
2|Who invented a reading system of raised dots for blind people?|Louis Braille|Helen Keller|Samuel Morse|Anne Sullivan|Louis Braille devised it as a teenager in 1824.
3|Which scientist built the first battery, the voltaic pile?|Alessandro Volta|Luigi Galvani|André-Marie Ampère|Georg Ohm|Volta's pile (1800) produced steady current; the volt is named after him.
1|Which invention lets us see very small things like cells?|Microscope|Telescope|Periscope|Stethoscope|Microscopes magnify tiny objects.
2|Who designed the first mechanical general-purpose computer, the Analytical Engine?|Charles Babbage|Alan Turing|Blaise Pascal|John von Neumann|Babbage designed it in the 1830s.
2|Who is considered the first computer programmer?|Ada Lovelace|Grace Hopper|Charles Babbage|Margaret Hamilton|Lovelace wrote an algorithm for Babbage's engine.
3|Which invention did Willis Carrier pioneer in 1902?|Air conditioning|Refrigerator|Electric fan|Vacuum cleaner|Carrier designed the first modern air-conditioning system.
1|What does a compass needle point towards?|Magnetic north|The Sun|The equator|True south|The magnetised needle aligns with Earth's magnetic field.
2|Who discovered X-rays in 1895?|Wilhelm Röntgen|Marie Curie|Ernest Rutherford|Max Planck|Röntgen won the first Nobel Prize in Physics for it.
2|What did Tim Berners-Lee also write: the first web ___?|Browser|Game|Operating system|Spreadsheet|He built the first browser/editor, called WorldWideWeb.
3|Which ancient people are credited with early use of the wheel around 3500 BCE?|Mesopotamians|Romans|Aztecs|Vikings|Early wheels appear in Mesopotamia.

# Words & Language
1|What is the opposite of "ancient"?|Modern|Old|Antique|Historic|Ancient means very old; modern means recent.
1|How many letters are in the English alphabet?|26|24|28|25|A to Z makes 26 letters.
2|What is a word that reads the same backwards called?|Palindrome|Anagram|Homophone|Acronym|Examples: level, radar, noon.
2|What is a word formed from the first letters of other words, like NASA?|Acronym|Synonym|Antonym|Idiom|NASA = National Aeronautics and Space Administration.
2|"Their", "there" and "they're" are examples of what?|Homophones|Synonyms|Antonyms|Palindromes|They sound the same but differ in meaning.
1|Which is the plural of "child"?|Children|Childs|Childes|Childrens|"Children" is an irregular plural.
2|What does the prefix "bi-" mean?|Two|Half|Many|Around|Bicycle, biannual, bilingual.
2|Which language has the most native speakers in the world?|Mandarin Chinese|English|Spanish|Hindi|Mandarin has over 900 million native speakers.
3|What is the longest word in standard English dictionaries that is a lung disease?|Pneumonoultramicroscopicsilicovolcanoconiosis|Supercalifragilisticexpialidocious|Antidisestablishmentarianism|Floccinaucinihilipilification|It has 45 letters.
1|What do you call a word that means the same as another word?|Synonym|Antonym|Homonym|Verb|Big and large are synonyms.
2|Which punctuation mark ends a question?|Question mark|Full stop|Comma|Colon|A question mark (?) ends direct questions.
2|What is the official language of Brazil?|Portuguese|Spanish|Brazilian|French|Brazil was a Portuguese colony.
3|What is the name for a sentence that uses every letter of the alphabet?|Pangram|Palindrome|Lipogram|Anagram|"The quick brown fox jumps over the lazy dog" is a pangram.
1|What is the opposite of "brave"?|Cowardly|Bold|Heroic|Fearless|A coward lacks courage.
2|What does "bonjour" mean in English?|Hello / good day|Goodbye|Thank you|Please|It's a French greeting.
2|Which letter is the most commonly used in English?|E|A|T|S|E appears most often in English text.
3|What is a "lipogram"?|Text that avoids a particular letter|A love letter|A very short poem|A spelling mistake|Some novels avoid the letter E entirely.
1|Which word is a verb: run, blue, quickly, happy?|Run|Blue|Quickly|Happy|Run is an action word.
2|Which script is used to write Hindi?|Devanagari|Latin|Cyrillic|Arabic|Hindi uses the Devanagari script.
2|Which alphabet is used to write Russian?|Cyrillic|Latin|Greek|Georgian|Russian uses Cyrillic letters.
3|The word "alphabet" comes from the first two letters of which alphabet?|Greek|Latin|Hebrew|Phoenician only|Alpha and beta are the first Greek letters.
1|What is the plural of "mouse" (the animal)?|Mice|Mouses|Meese|Mices|"Mice" is an irregular plural.
2|What is an "antonym" of "generous"?|Stingy|Kind|Giving|Lavish|Stingy means unwilling to give.
3|In which language does "danke" mean thank you?|German|Dutch|Swedish|Danish|Danke is German for thanks.
2|Which word describes a group of words that has a meaning different from the individual words, like "break a leg"?|Idiom|Simile|Pun|Clause|Idioms have figurative meanings.

# Space
1|Which planet is known as the Red Planet?|Mars|Venus|Jupiter|Mercury|Iron oxide dust makes Mars look red.
1|What is the closest star to Earth?|The Sun|Proxima Centauri|Sirius|Polaris|The Sun is our nearest star.
2|Which is the largest planet in the Solar System?|Jupiter|Saturn|Neptune|Earth|Jupiter is over 11 times Earth's diameter.
2|Who was the first human in space (1961)?|Yuri Gagarin|Neil Armstrong|Alan Shepard|John Glenn|Gagarin orbited Earth in Vostok 1.
2|Who was the first person to walk on the Moon?|Neil Armstrong|Buzz Aldrin|Michael Collins|Yuri Gagarin|Armstrong stepped out on 20/21 July 1969.
1|How many planets are in the Solar System?|8|9|7|10|Pluto was reclassified as a dwarf planet in 2006.
2|Which planet has the most famous rings?|Saturn|Jupiter|Uranus|Neptune|Saturn's rings are made of ice and rock.
3|Which planet rotates on its side?|Uranus|Neptune|Venus|Mars|Uranus has an axial tilt of about 98°.
2|What is the name of our galaxy?|Milky Way|Andromeda|Triangulum|Sombrero|We live in the Milky Way.
2|Which planet is closest to the Sun?|Mercury|Venus|Earth|Mars|Mercury orbits about 58 million km from the Sun.
3|Which planet is the hottest?|Venus|Mercury|Mars|Jupiter|Venus's thick CO₂ atmosphere traps heat.
1|What does the Moon orbit?|Earth|The Sun only|Mars|Jupiter|The Moon is Earth's natural satellite.
2|How long does light from the Sun take to reach Earth?|About 8 minutes|About 8 seconds|About 1 hour|About 1 day|Roughly 8 minutes 20 seconds.
3|What is the name of the boundary around a black hole beyond which nothing escapes?|Event horizon|Photon sphere|Singularity|Accretion disk|Light cannot escape from inside the event horizon.
2|What is a shooting star really?|A meteor|A dying star|A comet tail|A satellite|It's a small rock burning up in the atmosphere.
1|What shape is Earth's orbit around the Sun?|Slightly elliptical|Square|Perfectly straight|Triangular|It is an ellipse close to a circle.
2|Which space telescope was launched in 1990?|Hubble|James Webb|Kepler|Spitzer|Hubble was launched aboard Space Shuttle Discovery.
3|What is the largest volcano in the Solar System?|Olympus Mons|Mauna Kea|Mount Everest|Maxwell Montes|Olympus Mons on Mars is about 22 km high.
2|What is the name of Mars's larger moon?|Phobos|Deimos|Titan|Europa|Mars has two moons: Phobos and Deimos.
2|Which planet has a Great Red Spot?|Jupiter|Mars|Saturn|Neptune|It's a storm larger than Earth.
1|What do we call the Sun, Moon and Earth lining up to block sunlight?|Eclipse|Equinox|Solstice|Orbit|A solar eclipse occurs when the Moon blocks the Sun.
3|What is the largest moon in the Solar System?|Ganymede|Titan|Callisto|The Moon|Jupiter's Ganymede is larger than Mercury.
2|Which dwarf planet was a planet until 2006?|Pluto|Ceres|Eris|Makemake|The IAU reclassified Pluto in 2006.
3|What is a light-year a measure of?|Distance|Time|Brightness|Speed|The distance light travels in one year.
2|Which country launched Sputnik 1, the first artificial satellite?|Soviet Union|United States|China|France|Sputnik 1 launched on 4 October 1957.

# Art & Music
2|Who painted the Mona Lisa?|Leonardo da Vinci|Michelangelo|Raphael|Rembrandt|Painted in the early 1500s, it hangs in the Louvre.
2|Who painted "The Starry Night"?|Vincent van Gogh|Claude Monet|Pablo Picasso|Salvador Dalí|Van Gogh painted it in 1889.
1|How many strings does a standard guitar have?|6|4|5|8|Standard guitars have six strings.
2|How many keys does a standard modern piano have?|88|76|92|64|52 white and 36 black keys.
1|What are the three primary colours in traditional painting?|Red, yellow, blue|Red, green, blue|Orange, purple, green|Black, white, grey|Traditional colour theory uses red, yellow and blue.
2|Which composer wrote the "Moonlight Sonata"?|Ludwig van Beethoven|Wolfgang Mozart|Johann Bach|Frédéric Chopin|Beethoven's Piano Sonata No. 14 (1801).
2|Who painted the ceiling of the Sistine Chapel?|Michelangelo|Leonardo da Vinci|Raphael|Donatello|He painted it between 1508 and 1512.
3|Which art movement is Salvador Dalí associated with?|Surrealism|Cubism|Impressionism|Baroque|Dalí's melting clocks are surrealist icons.
2|Pablo Picasso co-founded which art movement?|Cubism|Pop art|Romanticism|Expressionism|With Georges Braque, around 1907.
1|What instrument has black and white keys?|Piano|Violin|Flute|Drum|Pianos have black and white keys.
2|Which family of instruments does the trumpet belong to?|Brass|Woodwind|Strings|Percussion|Trumpets are brass instruments.
3|Which composer became deaf but kept composing?|Beethoven|Mozart|Vivaldi|Handel|Beethoven wrote his Ninth Symphony while profoundly deaf.
2|Claude Monet is a leading figure of which movement?|Impressionism|Cubism|Surrealism|Renaissance|His painting "Impression, Sunrise" named the movement.
1|How many musicians are in a quartet?|4|3|5|8|Quartet = four performers.
2|Which instrument does a sitar player play?|A plucked string instrument|A drum|A wind instrument|A keyboard|The sitar is a long-necked Indian string instrument.
2|What is the Italian word used in music for "loud"?|Forte|Piano|Allegro|Lento|Forte = loud; piano = soft.
3|Who sculpted "The Thinker"?|Auguste Rodin|Michelangelo|Donatello|Henry Moore|Rodin made it in the 1880s.
2|What do you call a painting of a person?|Portrait|Landscape|Still life|Mural|A portrait shows a person.
2|What is the name of a painting done on wet plaster?|Fresco|Collage|Mosaic|Etching|Fresco pigments bind as plaster dries.
1|Which instrument is played with a bow: violin or trumpet?|Violin|Trumpet|Both|Neither|Violins are bowed string instruments.
3|Which composer wrote "The Four Seasons"?|Antonio Vivaldi|J. S. Bach|Joseph Haydn|George Handel|Vivaldi's violin concertos date from about 1720.
2|How many lines are in a standard musical staff?|5|4|6|7|A staff (stave) has five lines.
2|Which Dutch artist painted "Girl with a Pearl Earring"?|Johannes Vermeer|Rembrandt|Van Gogh|Frans Hals|Vermeer painted it around 1665.
3|What is the tabla?|A pair of hand drums|A flute|A string instrument|A dance|The tabla is a pair of Indian hand drums.
1|What colour do you get by mixing blue and yellow paint?|Green|Purple|Orange|Brown|Blue + yellow = green.

# Around the World
1|What is the capital of France?|Paris|Lyon|Marseille|Nice|Paris has been France's capital for centuries.
1|Which country is shaped like a boot?|Italy|Greece|Spain|Chile|Italy's peninsula looks like a boot.
2|In which country are the ancient pyramids of Giza?|Egypt|Mexico|Peru|Sudan|They stand on the Giza plateau near Cairo.
2|The Taj Mahal is in which Indian city?|Agra|Delhi|Jaipur|Mumbai|It was built by Shah Jahan in Agra.
2|Canberra is the capital of which country?|Australia|New Zealand|Canada|South Africa|Canberra was purpose-built as Australia's capital.
2|What is the currency of Japan?|Yen|Won|Yuan|Ringgit|The Japanese yen (¥).
1|Which is the longest wall ever built?|Great Wall of China|Hadrian's Wall|Berlin Wall|Western Wall|The Great Wall stretches thousands of kilometres.
2|The Statue of Liberty was a gift to the USA from which country?|France|UK|Spain|Italy|Dedicated in 1886, it was designed by Bartholdi.
3|Machu Picchu was built by which civilisation?|Inca|Maya|Aztec|Olmec|The Incas built it in the 15th century in Peru.
2|Which city is famous for its canals and gondolas?|Venice|Amsterdam|Bruges|Stockholm|Venice is built on islands in a lagoon.
1|Which country is home to kangaroos in the wild?|Australia|Brazil|South Africa|India|Kangaroos are native to Australia.
2|What is the capital of Japan?|Tokyo|Kyoto|Osaka|Hiroshima|Tokyo became the capital in 1868.
3|What is the smallest country in the world by area?|Vatican City|Monaco|Malta|San Marino|Vatican City covers about 0.44 km².
2|Which river flows through Cairo?|Nile|Congo|Niger|Tigris|The Nile runs through Egypt's capital.
2|Which country has the largest land area?|Russia|Canada|China|USA|Russia spans about 17 million km².
1|What is the capital of the United Kingdom?|London|Manchester|Edinburgh|Birmingham|London is the UK capital.
3|Petra, the "Rose City", is in which country?|Jordan|Egypt|Israel|Syria|Petra was carved by the Nabataeans.
2|The Eiffel Tower was built for which event in 1889?|World's Fair (Exposition Universelle)|The Olympics|A royal wedding|The end of a war|It was the entrance arch for the 1889 fair.
2|Which country's flag has a maple leaf?|Canada|Lebanon|Japan|Switzerland|Canada's flag features a red maple leaf.
1|What is the capital of India?|New Delhi|Mumbai|Kolkata|Chennai|New Delhi is India's capital.
3|Angkor Wat is located in which country?|Cambodia|Thailand|Vietnam|Laos|It's the world's largest religious monument.
2|Which country is famous for tulips and windmills?|Netherlands|Denmark|Belgium|Sweden|The Dutch are famous for both.
2|What is the national animal of India?|Bengal tiger|Lion|Elephant|Peacock|The tiger; the peacock is the national bird.
3|Which country has the most natural lakes?|Canada|Finland|Russia|USA|Canada holds more lakes than the rest of the world combined.
1|On which continent is Brazil?|South America|Africa|Europe|North America|Brazil is the largest country in South America.
`;

export const TRIVIA = parseBank(RAW, 'tr');
