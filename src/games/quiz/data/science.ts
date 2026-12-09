import { parseBank } from '../bank';

const RAW = `
# Physics
1|What is the SI unit of force?|Newton|Joule|Watt|Pascal|1 newton accelerates 1 kg at 1 m/s².
1|What is the SI unit of energy?|Joule|Newton|Watt|Volt|Named after James Prescott Joule.
1|What does a thermometer measure?|Temperature|Pressure|Mass|Speed|Thermo- relates to heat.
2|What is the formula for speed?|Distance ÷ time|Time ÷ distance|Mass × acceleration|Force × distance|Speed = d / t.
2|Newton's second law states that F equals what?|m × a|m ÷ a|m × v|½mv²|Force = mass × acceleration.
2|What is the unit of electric current?|Ampere|Volt|Ohm|Coulomb|Named after André-Marie Ampère.
2|Ohm's law relates voltage, current and what?|Resistance|Power|Energy|Frequency|V = I × R.
2|Which colour of visible light has the shortest wavelength?|Violet|Red|Green|Yellow|Violet is about 400 nm.
2|What kind of lens is used to correct short-sightedness (myopia)?|Concave (diverging)|Convex (converging)|Cylindrical|Bifocal only|A diverging lens moves the focus back onto the retina.
1|What is the unit of power?|Watt|Joule|Newton|Hertz|1 watt = 1 joule per second.
2|What is the unit of frequency?|Hertz|Decibel|Watt|Tesla|1 Hz = one cycle per second.
3|What is the approximate acceleration due to gravity at Earth's surface?|9.8 m/s²|8.9 m/s²|10.8 m/s²|6.7 m/s²|Often rounded to 9.81 m/s².
2|What happens to light when it passes from air into glass?|It slows and bends (refraction)|It speeds up|It stops|It turns into heat only|Refraction is bending caused by a change in speed.
3|Kinetic energy is given by which formula?|½mv²|mgh|mv|ma|KE = ½ × mass × velocity².
2|What type of wave is sound?|Longitudinal|Transverse|Electromagnetic|Standing only|Sound compresses and stretches the medium along its direction.
3|Who first explained the photoelectric effect using light quanta?|Albert Einstein|Max Planck|Niels Bohr|Heinrich Hertz|Einstein's 1905 paper won him the 1921 Nobel Prize.
1|What does a magnet attract?|Iron|Wood|Plastic|Glass|Iron, nickel and cobalt are magnetic.
2|What is the boiling point of water in Kelvin (at 1 atm)?|373 K|273 K|100 K|473 K|100 °C + 273.15 ≈ 373 K.
3|What is the SI unit of pressure?|Pascal|Bar|Atmosphere|Newton|1 Pa = 1 N/m².
2|Sound cannot travel through what?|A vacuum|Water|Steel|Air|Sound needs a medium.
3|Which particle has no electric charge?|Neutron|Proton|Electron|Positron|Neutrons are neutral.
2|What is potential energy due to height called?|Gravitational potential energy|Kinetic energy|Thermal energy|Elastic energy|PE = mgh.
1|What do we call the push or pull on an object?|Force|Energy|Power|Mass|A force can change motion.
3|In which unit is the loudness of sound commonly measured?|Decibel|Hertz|Watt|Newton|The decibel is a logarithmic scale.
2|What is the main energy change in a solar cell?|Light to electrical|Heat to light|Chemical to heat|Electrical to light|Photovoltaic cells convert light to electricity.

# Chemistry
1|What is the chemical symbol for oxygen?|O|Ox|Om|Og|Oxygen is element 8.
1|What is the chemical formula for table salt?|NaCl|KCl|NaOH|CaCO₃|Sodium chloride.
2|What is the chemical symbol for sodium?|Na|So|Sd|S|From the Latin "natrium".
2|What is the pH of a neutral solution?|7|0|14|1|Below 7 is acidic, above 7 is basic.
2|Which gas is produced when an acid reacts with a metal like zinc?|Hydrogen|Oxygen|Carbon dioxide|Nitrogen|Zn + 2HCl → ZnCl₂ + H₂.
2|Which element has atomic number 1?|Hydrogen|Helium|Lithium|Carbon|Hydrogen has one proton.
2|What is the most reactive group of metals?|Alkali metals|Noble gases|Transition metals|Halogens|Group 1: lithium, sodium, potassium…
2|Which gases are almost completely unreactive?|Noble gases|Halogens|Alkali metals|Metalloids|Their outer electron shells are full.
3|What is the chemical symbol for potassium?|K|P|Po|Pt|From the Latin "kalium".
1|What is the common name for H₂O?|Water|Salt|Sugar|Air|Two hydrogens and one oxygen.
2|What is CO₂?|Carbon dioxide|Carbon monoxide|Calcium oxide|Cobalt oxide|One carbon, two oxygens.
3|How many elements are in the periodic table (officially named)?|118|108|92|128|Element 118, oganesson, completes period 7.
2|What does a catalyst do?|Speeds up a reaction without being used up|Slows a reaction|Stops a reaction|Is always consumed|Catalysts lower activation energy.
2|What is rust chemically?|Iron oxide|Copper sulphate|Sodium chloride|Calcium carbonate|Iron reacts with oxygen and water.
3|What is the lightest element?|Hydrogen|Helium|Lithium|Oxygen|Atomic mass about 1.
2|Litmus turns which colour in acid?|Red|Blue|Green|Yellow|Acids turn blue litmus red.
3|What type of bond involves sharing electrons?|Covalent|Ionic|Metallic|Hydrogen|Covalent bonds share electron pairs.
2|What is the main gas in natural gas?|Methane|Propane|Butane|Ethane|Methane (CH₄).
1|Which state of matter fills any container completely?|Gas|Solid|Liquid|None|Gas particles spread out.
3|What is Avogadro's number, approximately?|6.02 × 10²³|3.14 × 10⁸|9.81 × 10²|1.6 × 10⁻¹⁹|Particles in one mole.
2|Which element is a liquid metal at room temperature?|Mercury|Gallium|Sodium|Lead|Mercury (Hg).
3|What is the chemical symbol for silver?|Ag|Si|Sv|Au|From the Latin "argentum".
2|Baking soda is which compound?|Sodium bicarbonate|Sodium chloride|Calcium carbonate|Potassium nitrate|NaHCO₃.
2|What is the process of a solid turning directly into gas?|Sublimation|Evaporation|Condensation|Melting|Dry ice sublimates.
3|Diamond and graphite are both forms of which element?|Carbon|Silicon|Boron|Sulphur|They are allotropes of carbon.

# Biology
1|What is the basic unit of life?|Cell|Atom|Tissue|Organ|All living things are made of cells.
1|What do plants need to make food?|Sunlight, water and CO₂|Only soil|Only water|Only air|Photosynthesis uses light, water and carbon dioxide.
2|What is the green pigment in plants?|Chlorophyll|Carotene|Melanin|Haemoglobin|Chlorophyll absorbs light.
2|Which organelle contains a cell's genetic material?|Nucleus|Ribosome|Cell membrane|Vacuole|DNA is stored in the nucleus.
2|Which organ produces bile?|Liver|Pancreas|Stomach|Gallbladder|Bile is stored in the gallbladder but made by the liver.
2|What carries oxygen in blood?|Red blood cells|White blood cells|Platelets|Plasma only|Haemoglobin binds oxygen.
2|Which blood cells help clotting?|Platelets|Red blood cells|White blood cells|Plasma|Platelets plug wounds.
3|What is the largest gland in the human body?|Liver|Thyroid|Pancreas|Pituitary|The liver weighs about 1.5 kg.
1|What do herbivores eat?|Plants|Meat|Both|Insects only|Herbivores eat plants.
2|What is the process by which plants lose water from leaves?|Transpiration|Respiration|Digestion|Germination|Water evaporates through stomata.
3|Who proposed the theory of evolution by natural selection?|Charles Darwin|Gregor Mendel|Louis Pasteur|Jean-Baptiste Lamarck|"On the Origin of Species", 1859.
3|Who is known as the father of genetics?|Gregor Mendel|Charles Darwin|James Watson|Francis Crick|Mendel studied pea plants.
2|How many chromosomes do humans normally have?|46|23|44|48|23 pairs.
2|Which part of the plant absorbs water?|Roots|Leaves|Flowers|Stem|Root hairs take up water.
3|What is the scientific name for humans?|Homo sapiens|Homo erectus|Pan troglodytes|Homo habilis|"Wise human".
2|Which vitamin deficiency causes scurvy?|Vitamin C|Vitamin D|Vitamin A|Vitamin B1|Sailors once got scurvy on long voyages.
1|Which animal group lays eggs and has feathers?|Birds|Mammals|Fish|Insects|All birds have feathers.
2|Where does digestion of food begin?|Mouth|Stomach|Small intestine|Oesophagus|Saliva starts breaking down starch.
3|What is the double-helix molecule that stores genetic information?|DNA|RNA|ATP|Protein|Described by Watson and Crick in 1953.
2|Which organ do fish use to breathe?|Gills|Lungs|Skin only|Fins|Gills extract dissolved oxygen.
2|How many chambers does the human heart have?|4|2|3|5|Two atria and two ventricles.
3|Which part of the cell makes proteins?|Ribosomes|Mitochondria|Lysosomes|Nucleolus|Ribosomes translate mRNA.
1|What is a baby frog called?|Tadpole|Cub|Calf|Larva|Tadpoles live in water.
2|Which organ controls the body?|Brain|Heart|Liver|Lungs|The brain sends nerve signals.
3|Insulin regulates the level of what in the blood?|Glucose|Calcium|Oxygen|Sodium|It helps cells absorb sugar.

# Astronomy
1|Which planet is known as the Red Planet?|Mars|Venus|Mercury|Saturn|Iron oxide gives Mars its colour.
1|What is the star at the centre of our Solar System?|The Sun|Sirius|Polaris|Alpha Centauri|The Sun.
2|Which is the largest planet?|Jupiter|Saturn|Uranus|Earth|Jupiter.
2|How many planets are in the Solar System?|8|9|7|10|Mercury to Neptune.
2|What is the name of our galaxy?|Milky Way|Andromeda|Whirlpool|Pinwheel|The Milky Way.
2|Which planet has the most prominent rings?|Saturn|Jupiter|Uranus|Neptune|Saturn's rings are icy.
3|What is the nearest star system to the Sun?|Alpha Centauri|Sirius|Barnard's Star|Vega|About 4.37 light-years away.
2|What causes a lunar eclipse?|Earth's shadow falling on the Moon|The Moon blocking the Sun|Clouds|The Sun moving away|Earth lies between Sun and Moon.
2|What is a light-year?|The distance light travels in a year|A year on another planet|A unit of time|Brightness of stars|About 9.46 trillion km.
3|Which planet has the shortest year?|Mercury|Venus|Mars|Earth|Mercury orbits in 88 days.
2|What is the Sun mostly made of?|Hydrogen and helium|Oxygen and carbon|Iron|Rock|About 73% hydrogen, 25% helium by mass.
3|What is the name for a star that suddenly explodes?|Supernova|Pulsar|Nebula|Quasar|A massive star's explosive death.
2|Which planet is known as the Morning or Evening Star?|Venus|Mars|Jupiter|Mercury|It's very bright near sunrise/sunset.
1|What does the Moon reflect to shine?|Sunlight|Its own fire|Starlight only|Earth's lava|The Moon has no light of its own.
2|How long does the Moon take to orbit Earth (approximately)?|27 days|7 days|365 days|1 day|About 27.3 days (sidereal).
3|What is the largest moon of Saturn?|Titan|Enceladus|Mimas|Rhea|Titan has a thick atmosphere.
2|Which planet is farthest from the Sun?|Neptune|Uranus|Saturn|Pluto|Pluto is a dwarf planet.
3|What is the name of the cloud of icy bodies far beyond Neptune?|Oort Cloud|Asteroid Belt|Van Allen Belt|Magellanic Cloud|A theoretical shell of comets.
2|Where is the asteroid belt?|Between Mars and Jupiter|Between Earth and Mars|Beyond Neptune|Around the Sun's surface|The main belt.
2|Which space agency is India's?|ISRO|NASA|ESA|JAXA|Indian Space Research Organisation.
3|Which Indian mission orbited Mars in 2014 on its first attempt?|Mangalyaan (Mars Orbiter Mission)|Chandrayaan-1|Aditya-L1|Gaganyaan|India's first interplanetary mission.
2|Who was the first person to walk on the Moon?|Neil Armstrong|Buzz Aldrin|Yuri Gagarin|Michael Collins|Apollo 11, 1969.
3|What type of galaxy is the Milky Way?|Barred spiral|Elliptical|Irregular|Lenticular|It has a central bar.
1|What do we call the Moon when it looks fully lit?|Full moon|New moon|Crescent|Half moon|The whole near side is lit.
2|What is a comet mostly made of?|Ice and dust|Molten iron|Gas only|Pure rock|"Dirty snowballs".
`;

export const SCIENCE = parseBank(RAW, 'sci');
