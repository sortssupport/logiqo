/** Locally bundled crossword clue datasets, grouped by difficulty. */
export type Clue = { answer: string; clue: string };

const parse = (txt: string): Clue[] =>
  txt
    .trim()
    .split('\n')
    .map((l) => {
      const i = l.indexOf('|');
      return { answer: l.slice(0, i).trim().toUpperCase(), clue: l.slice(i + 1).trim() };
    });

export const CROSSWORD_SETS: Record<'Easy' | 'Medium' | 'Hard', Clue[]> = {
  Easy: parse(`
CAT|Purring household pet
DOG|Animal that barks
SUN|Star at the centre of our solar system
MOON|It orbits the Earth and lights the night
TREE|Tall plant with a trunk
BOOK|You read it, page by page
RAIN|Water falling from clouds
SNOW|Frozen flakes in winter
FISH|It swims and has gills
BIRD|Feathered animal that may fly
APPLE|Red or green fruit, keeps the doctor away
BREAD|Baked loaf made from flour
CHAIR|Seat with a back and four legs
TABLE|Furniture you eat at
HOUSE|Building where people live
WATER|H2O
GREEN|Colour of grass
ORANGE|Citrus fruit or a colour
PENCIL|Writing tool with graphite
SCHOOL|Where students learn
TIGER|Striped big cat
HORSE|Animal ridden by jockeys
TRAIN|Runs on rails
PLANE|Flies with wings and engines
CLOCK|It tells the time
MILK|White drink from cows
EGG|Laid by a hen
HAT|Worn on the head
CAKE|Sweet baked dessert for birthdays
STAR|Twinkling light in the night sky
BALL|Round toy you kick or throw
DOOR|You open it to enter a room
RIVER|Flowing body of fresh water
OCEAN|Huge body of salt water
SMILE|Happy expression
GARDEN|Place to grow flowers
WINDOW|Glass opening in a wall
FLOWER|Rose or tulip, for example
DUCK|Bird that quacks
LION|King of the jungle
PIANO|Instrument with black and white keys
MUSIC|Songs and melodies
SHOE|Footwear
CLOUD|Fluffy white shape in the sky
SPOON|Utensil for soup
`),
  Medium: parse(`
VOLCANO|Mountain that can erupt with lava
GALAXY|Huge system of stars like the Milky Way
PYRAMID|Ancient Egyptian tomb shape
ISLAND|Land surrounded by water
DESERT|Dry, sandy region
GLACIER|Slow-moving river of ice
CANYON|Deep valley carved by a river
MAGNET|Object that attracts iron
OXYGEN|Gas we breathe, symbol O
PLANET|Mars or Venus, for example
COMPASS|Tool whose needle points north
LIBRARY|Building full of books to borrow
DOCTOR|Medical professional
PENGUIN|Flightless bird of the south
GIRAFFE|Animal with a very long neck
CASTLE|Fortified home of a medieval lord
DRAGON|Fire-breathing creature of legend
KNIGHT|Armoured medieval warrior
ORBIT|Path of a satellite
THUNDER|Sound that follows lightning
RAINBOW|Arc of colours after rain
HARVEST|Gathering of crops
JOURNEY|A long trip
MUSEUM|Place displaying art or history
BRIDGE|Structure crossing a river
TUNNEL|Passage under the ground
CAMERA|Device that takes photos
ROCKET|Vehicle launched into space
SKETCH|Quick rough drawing
VIOLIN|Bowed string instrument
TROPHY|Cup awarded to a winner
MARATHON|Race of about 42 kilometres
ALPHABET|A to Z
ECLIPSE|When the Moon blocks the Sun
FOSSIL|Remains of ancient life in rock
CLIMATE|Long-term weather pattern
HABITAT|Natural home of an animal
NECTAR|Sweet liquid bees collect
PARROT|Bird that can mimic speech
COMET|Icy visitor with a glowing tail
LANTERN|Portable light in a case
PUZZLE|Problem to be solved for fun
WIZARD|Magic user in fantasy tales
ANCHOR|Heavy weight that holds a ship
SUMMIT|Top of a mountain
`),
  Hard: parse(`
EQUINOX|When day and night are of equal length
PHOTON|Particle of light
ENIGMA|A mystery or puzzle
ZEPHYR|Gentle west wind
QUARTZ|Common crystalline mineral used in watches
LABYRINTH|Complex maze
ARCHIPELAGO|Group of islands
CHLOROPHYLL|Green pigment in plants
METAPHOR|Figure of speech, not literal
TELESCOPE|Instrument for viewing distant stars
ALGORITHM|Step-by-step procedure for solving a problem
ODYSSEY|Long adventurous journey
SOLSTICE|Longest or shortest day of the year
NEBULA|Interstellar cloud of dust and gas
TSUNAMI|Huge sea wave caused by an earthquake
MONSOON|Seasonal wind bringing heavy rain
PARADOX|Statement that contradicts itself
CATALYST|Substance that speeds up a reaction
ISOTOPE|Atom variant with a different number of neutrons
PENINSULA|Land almost surrounded by water
SYMPHONY|Long piece for an orchestra
HIERARCHY|Ranking system of levels
EPHEMERAL|Lasting a very short time
UBIQUITOUS|Found everywhere
MERIDIAN|Line of longitude
ESTUARY|Where a river meets the sea
ZENITH|Highest point
NADIR|Lowest point
CIPHER|Secret code
AMPHIBIAN|Frog or newt, for example
RENAISSANCE|European cultural rebirth
FJORD|Narrow sea inlet between cliffs
OBSIDIAN|Black volcanic glass
VORTEX|Whirling mass of fluid
PRISM|Glass that splits light into colours
DYNASTY|Line of hereditary rulers
QUORUM|Minimum number for a valid meeting
JUBILEE|Special anniversary celebration
KALEIDOSCOPE|Tube of mirrors showing patterns
MOSAIC|Picture made of small tiles
PHOENIX|Mythical bird reborn from ashes
SAVANNA|Grassy plain with scattered trees
TUNDRA|Treeless Arctic plain
PLATEAU|Raised flat area of land
AURORA|Polar lights in the night sky
`),
};
