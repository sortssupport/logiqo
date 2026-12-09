/** Locally bundled themed word lists with short clues. */
export type WordEntry = { word: string; clue: string };

const RAW: Record<string, string> = {
  Animals: `
CAT:A small domesticated feline
DOG:Man's best friend
LION:The king of the jungle
TIGER:Large striped big cat
ZEBRA:Striped African horse relative
GIRAFFE:Tallest land animal
ELEPHANT:Largest land animal, has a trunk
MONKEY:Playful primate that loves bananas
KANGAROO:Hopping Australian marsupial
PENGUIN:Flightless bird of the Antarctic
DOLPHIN:Intelligent marine mammal
RABBIT:Long-eared hopping mammal
TURTLE:Reptile with a shell
EAGLE:Large bird of prey
OWL:Nocturnal bird that hoots
FOX:Cunning wild canine with a bushy tail
WOLF:Wild ancestor of the dog
BEAR:Large mammal that hibernates
HORSE:Animal you can ride
CAMEL:Desert animal with humps
SQUIRREL:Bushy-tailed nut collector
HIPPO:Large river-dwelling African mammal
CHEETAH:Fastest land animal
PANDA:Black-and-white bamboo eater
KOALA:Eucalyptus-eating marsupial
OTTER:Playful river swimmer
BEAVER:Dam-building rodent
CROCODILE:Large reptile of rivers
PARROT:Colourful talking bird
HEDGEHOG:Small spiny mammal
`,
  Fruits: `
APPLE:Keeps the doctor away
BANANA:Long yellow fruit
ORANGE:Citrus fruit and a colour
GRAPE:Grows in bunches on vines
MANGO:Tropical fruit, India's national fruit
CHERRY:Small red stone fruit
LEMON:Sour yellow citrus
PEACH:Fuzzy-skinned stone fruit
PEAR:Fruit shaped like a bell
PLUM:Purple stone fruit
KIWI:Fuzzy brown fruit with green flesh
MELON:Large juicy fruit with a rind
PAPAYA:Tropical fruit with black seeds
GUAVA:Tropical fruit with pink or white flesh
LYCHEE:Small fruit with rough red skin
COCONUT:Hard-shelled tropical fruit
PINEAPPLE:Spiky tropical fruit
APRICOT:Small orange stone fruit
STRAWBERRY:Red berry with seeds on the outside
BLUEBERRY:Small blue berry
RASPBERRY:Red berry made of drupelets
WATERMELON:Big green fruit with red flesh
POMEGRANATE:Fruit full of juicy red seeds
FIG:Soft sweet fruit with many tiny seeds
DATE:Sweet fruit of a desert palm
AVOCADO:Creamy green fruit used in guacamole
CARROT:Orange root vegetable
POTATO:Starchy tuber
TOMATO:Red fruit used as a vegetable
ONION:Bulb that can make you cry
`,
  Countries: `
INDIA:South Asian country with the Taj Mahal
CHINA:Home of the Great Wall
JAPAN:Island nation, land of the rising sun
FRANCE:Home of the Eiffel Tower
ITALY:Boot-shaped European country
SPAIN:Country of flamenco and paella
BRAZIL:Largest country in South America
CANADA:Second-largest country by area
MEXICO:Country south of the USA
EGYPT:Land of the pyramids
KENYA:East African country famous for safaris
NEPAL:Home of Mount Everest's south side
PERU:Home of Machu Picchu
CHILE:Long narrow South American country
GERMANY:Country whose capital is Berlin
RUSSIA:Largest country in the world
NORWAY:Scandinavian land of fjords
SWEDEN:Scandinavian country, capital Stockholm
GREECE:Birthplace of the Olympic Games
TURKEY:Country spanning Europe and Asia
ICELAND:Nordic island of fire and ice
IRELAND:The Emerald Isle
POLAND:Central European country, capital Warsaw
ARGENTINA:Land of the tango
AUSTRALIA:Country and continent
THAILAND:Southeast Asian kingdom, capital Bangkok
VIETNAM:Southeast Asian country, capital Hanoi
MOROCCO:North African country, capital Rabat
GHANA:West African country, capital Accra
CUBA:Caribbean island nation
`,
  Sports: `
CRICKET:Bat-and-ball game with wickets
FOOTBALL:The world's most popular sport
TENNIS:Racket sport played at Wimbledon
HOCKEY:Played with sticks and a ball or puck
GOLF:Sport with clubs and eighteen holes
RUGBY:Oval-ball contact sport
BOXING:Combat sport with gloves
CHESS:Board game of kings and queens
KABADDI:Indian contact team sport
BADMINTON:Racket sport with a shuttlecock
VOLLEYBALL:Ball hit over a high net
BASKETBALL:Ball thrown through a hoop
BASEBALL:American bat-and-ball sport
ARCHERY:Shooting arrows at a target
CYCLING:Riding bicycles competitively
SWIMMING:Racing through water
DIVING:Jumping into water with style
ROWING:Racing boats with oars
SKIING:Sliding down snowy slopes
SURFING:Riding ocean waves
FENCING:Sword-fighting sport
JUDO:Japanese martial art of throws
KARATE:Japanese martial art of strikes
WRESTLING:Grappling combat sport
MARATHON:Long-distance running race
SNOOKER:Cue sport with red balls
POLO:Played on horseback
SQUASH:Racket sport in a walled court
SKATING:Gliding on ice or wheels
SAILING:Racing boats powered by wind
`,
  Science: `
ATOM:Smallest unit of an element
MOLECULE:Group of bonded atoms
ENERGY:Capacity to do work
GRAVITY:Force that pulls objects together
OXYGEN:Gas we need to breathe
CARBON:Element in all living things
PROTON:Positive particle in the nucleus
NEUTRON:Neutral particle in the nucleus
ELECTRON:Negative particle orbiting the nucleus
MAGNET:Attracts iron
FRICTION:Force that resists motion
VELOCITY:Speed in a given direction
CELL:Basic unit of life
GENE:Unit of heredity
VIRUS:Tiny infectious agent
ENZYME:Biological catalyst
PHOTON:Particle of light
PLASMA:Fourth state of matter
ACID:Substance with pH below seven
CATALYST:Speeds up a reaction
FOSSIL:Preserved remains of ancient life
CRYSTAL:Solid with a repeating structure
LASER:Concentrated beam of light
VOLT:Unit of electric potential
NEWTON:Unit of force
LENS:Curved glass that bends light
PRISM:Splits white light into colours
NUCLEUS:Centre of an atom or cell
SPECTRUM:Range of colours or wavelengths
ORBIT:Path around a planet or star
`,
  Space: `
PLANET:Large body orbiting a star
GALAXY:Huge system of stars
COMET:Icy body with a glowing tail
METEOR:Shooting star
ASTEROID:Rocky body orbiting the Sun
NEBULA:Cloud of gas and dust
ROCKET:Vehicle that launches into space
SATELLITE:Object that orbits a planet
MOON:Earth's natural satellite
SUN:Our star
MARS:The red planet
VENUS:Hottest planet
JUPITER:Largest planet
SATURN:Planet with spectacular rings
URANUS:Planet that spins on its side
NEPTUNE:Farthest planet from the Sun
MERCURY:Closest planet to the Sun
ECLIPSE:When one body blocks another's light
TELESCOPE:Instrument for viewing distant objects
ASTRONAUT:Space traveller
COSMOS:The universe
QUASAR:Extremely bright galactic core
PULSAR:Rapidly spinning neutron star
SUPERNOVA:Exploding star
CRATER:Bowl-shaped impact hole
ORBITER:Spacecraft that circles a planet
GRAVITY:What keeps planets in orbit
STARDUST:Tiny particles from space
SOLAR:Relating to the Sun
LUNAR:Relating to the Moon
`,
  Ocean: `
WHALE:Largest animal on Earth
SHARK:Predatory fish with many teeth
OCTOPUS:Eight-armed sea creature
SQUID:Ten-armed cephalopod
JELLYFISH:Stinging see-through creature
STARFISH:Five-armed sea star
SEAHORSE:Fish whose males carry the young
CORAL:Reef-building marine animals
CRAB:Sideways-walking crustacean
LOBSTER:Clawed crustacean
SEAL:Flippered marine mammal
WALRUS:Tusked Arctic mammal
TIDE:Rise and fall of the sea
WAVE:Moving ridge of water
REEF:Underwater ridge of coral or rock
ISLAND:Land surrounded by water
LAGOON:Shallow water cut off by a reef
CURRENT:Steady flow of ocean water
ANCHOR:Keeps a ship in place
HARBOUR:Sheltered place for ships
SUBMARINE:Underwater vessel
PEARL:Gem made inside an oyster
SEAWEED:Ocean algae
PLANKTON:Tiny drifting organisms
TSUNAMI:Giant wave caused by an earthquake
BEACH:Sandy shore
SHELL:Hard protective covering
DOLPHIN:Clever marine mammal
MANATEE:Gentle sea cow
STINGRAY:Flat fish with a barbed tail
`,
  Music: `
PIANO:Keyboard instrument with 88 keys
GUITAR:Six-stringed instrument
VIOLIN:Bowed string instrument
DRUM:Percussion instrument you hit
FLUTE:Woodwind played sideways
TRUMPET:Brass instrument with valves
SITAR:Long-necked Indian string instrument
TABLA:Pair of Indian hand drums
HARP:Large instrument with many strings
CELLO:Large bowed string instrument
SAXOPHONE:Brass-bodied woodwind used in jazz
MELODY:A tune
RHYTHM:Pattern of beats
CHORD:Several notes played together
TEMPO:Speed of music
LYRICS:Words of a song
CHOIR:Group of singers
ORCHESTRA:Large group of musicians
OPERA:Drama set to music
CONCERT:Live music performance
BALLAD:Slow story song
JAZZ:Improvised music style
NOTE:Single musical sound
SCALE:Sequence of notes
HARMONY:Notes that sound good together
BANJO:Round-bodied string instrument
CLARINET:Single-reed woodwind
TROMBONE:Brass instrument with a slide
ACCORDION:Squeezebox instrument
XYLOPHONE:Percussion with wooden bars
`,
};

export const WORD_CATEGORIES: Record<string, WordEntry[]> = Object.fromEntries(
  Object.entries(RAW).map(([cat, txt]) => [
    cat,
    txt
      .trim()
      .split('\n')
      .map((l) => {
        const i = l.indexOf(':');
        return { word: l.slice(0, i).trim().toUpperCase(), clue: l.slice(i + 1).trim() };
      }),
  ]),
);
export const CATEGORY_NAMES = Object.keys(WORD_CATEGORIES);
export const ALL_WORDS: WordEntry[] = Object.values(WORD_CATEGORIES).flat();
