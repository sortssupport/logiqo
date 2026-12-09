import { parseBank } from '../bank';

// difficulty|question|answer|wrong|wrong|wrong|explanation|illustration (emoji, rendered locally)
const RAW = `
# Mammals
1|Which is the largest land mammal?|African elephant|Hippopotamus|White rhinoceros|Giraffe|Bush elephants can weigh over 6 tonnes.|🐘
1|What is a baby cow called?|Calf|Foal|Kid|Cub|Calves drink their mother's milk.|🐄
2|Which mammal can truly fly?|Bat|Flying squirrel|Sugar glider|Colugo|Others glide; bats flap their wings.|🦇
2|Which mammal lays eggs?|Platypus|Kangaroo|Koala|Hedgehog|Platypuses and echidnas are monotremes.|🥚
2|What do pandas mainly eat?|Bamboo|Fish|Fruit|Insects|Bamboo makes up about 99% of their diet.|🐼
2|Which is the tallest animal?|Giraffe|Elephant|Camel|Ostrich|Up to about 5.5 m tall.|🦒
2|Which big cat is the fastest runner?|Cheetah|Lion|Leopard|Tiger|Bursts of over 100 km/h.|🐆
3|Which is the largest animal ever known to have lived?|Blue whale|Argentinosaurus|Megalodon|African elephant|Up to about 30 m long.|🐋
2|What is a group of wolves called?|A pack|A herd|A pride|A school|Wolves hunt in packs.|🐺
2|What do kangaroos carry their babies in?|A pouch|A nest|Their mouths|On their backs|Kangaroos are marsupials.|🦘
3|Which mammal has the longest pregnancy?|Elephant|Blue whale|Giraffe|Rhinoceros|About 22 months.|🐘
1|What sound does a dog make?|Bark|Moo|Neigh|Hiss|Dogs bark.|🐕
2|Which primate is the largest?|Gorilla|Chimpanzee|Orangutan|Baboon|Eastern gorillas can weigh over 200 kg.|🦍

# Birds
1|Which bird is a symbol of peace?|Dove|Crow|Eagle|Owl|Doves often carry olive branches in art.|🕊️
1|Which bird is the national bird of India?|Indian peafowl (peacock)|Parrot|Sparrow|Eagle|Declared in 1963.|🦚
2|Which is the largest living bird?|Ostrich|Emu|Albatross|Condor|Up to 2.7 m tall.|🪶
2|Which bird can fly backwards?|Hummingbird|Sparrow|Swallow|Kingfisher|Their wings rotate in a figure-eight.|🐦
2|Which bird is famous for being able to mimic human speech?|Parrot|Pigeon|Crow|Duck|Grey parrots are expert mimics.|🦜
2|Which flightless bird lives in Antarctica?|Emperor penguin|Kiwi|Ostrich|Emu|The largest penguin species.|🐧
2|Which bird is known for hunting at night with silent flight?|Owl|Hawk|Eagle|Falcon|Soft feather edges muffle sound.|🦉
3|Which bird has the largest wingspan?|Wandering albatross|Andean condor|Bald eagle|Pelican|Up to about 3.5 m.|🪶
2|Which bird lays the largest eggs?|Ostrich|Emu|Swan|Eagle|About 1.4 kg each.|🥚
3|Which bird is the fastest in a dive?|Peregrine falcon|Golden eagle|Swift|Frigatebird|Over 300 km/h.|🦅
2|The kiwi is a flightless bird native to which country?|New Zealand|Australia|South Africa|Chile|Also a national symbol.|🥝
2|What do flamingos eat that makes them pink?|Shrimp and algae with pigments|Strawberries|Pink flowers|Beetroot|Carotenoid pigments.|🦩
1|What do birds have that no other living animals have?|Feathers|Wings|Beaks|Eggs|Feathers are unique to birds.|🪶

# Reptiles & Amphibians
1|Which reptile has a hard shell?|Tortoise|Lizard|Snake|Crocodile|The shell is part of its skeleton.|🐢
2|Which is the largest living reptile?|Saltwater crocodile|Komodo dragon|Anaconda|Leatherback turtle|Males can exceed 6 m.|🐊
2|Which is the largest lizard?|Komodo dragon|Iguana|Monitor lizard|Gecko|Up to 3 m long.|🦎
2|Which lizard can change colour?|Chameleon|Gecko|Iguana|Skink|For signalling and temperature control.|🦎
2|Frogs belong to which class of animals?|Amphibians|Reptiles|Mammals|Fish|They live in water and on land.|🐸
2|What is a baby frog called?|Tadpole|Froglet only|Larva fish|Pup|Tadpoles have tails and gills.|🐸
3|Which is the longest venomous snake?|King cobra|Black mamba|Taipan|Rattlesnake|Up to about 5.5 m.|🐍
2|Are snakes cold-blooded (ectothermic)?|Yes|No|Only at night|Only babies|They rely on outside heat.|🐍
3|Which salamander can regrow its limbs and stays aquatic as an adult?|Axolotl|Newt|Fire salamander|Hellbender|Native to lakes near Mexico City.|🦎
2|How do snakes smell?|Using their tongue|Through their ears|Through their skin|They cannot smell|The tongue carries scent to the Jacobson's organ.|🐍
2|Which reptile is the "living fossil" found only in New Zealand?|Tuatara|Gecko|Iguana|Gila monster|It's the last of an ancient order.|🦎
3|What is the gharial known for?|A long, thin snout|Spitting venom|Flying|Changing colour|A fish-eating crocodilian of India.|🐊
1|Do turtles lay eggs?|Yes|No|Only in water|Only once in 100 years|Females bury eggs on land.|🐢

# Aquatic Life
1|Which animal has eight arms?|Octopus|Squid|Starfish|Jellyfish|Squid have eight arms plus two tentacles.|🐙
1|Is a dolphin a fish or a mammal?|Mammal|Fish|Reptile|Amphibian|It breathes air and nurses its young.|🐬
2|How do fish breathe?|Through gills|Through lungs|Through skin only|Through fins|Gills extract oxygen from water.|🐟
2|Which fish can inflate itself into a ball?|Pufferfish|Clownfish|Shark|Salmon|It gulps water to puff up.|🐡
2|Which is the largest fish?|Whale shark|Great white shark|Blue whale|Manta ray|Up to about 18 m long.|🦈
2|Which sea creature has no brain, heart or bones?|Jellyfish|Octopus|Crab|Seahorse|It has a simple nerve net.|🌊
3|In which species does the male carry the eggs until they hatch?|Seahorse|Salmon|Clownfish|Shark|Males have a brood pouch.|🐠
2|Which fish lives among sea anemones?|Clownfish|Tuna|Cod|Eel|A protective mucus prevents stings.|🐠
2|Starfish (sea stars) can regrow what?|Lost arms|Shells|Teeth|Eyes only|Some can regrow from a single arm.|⭐
3|What do whales use to breathe?|A blowhole|Gills|Their mouths only|Skin|It's on top of the head.|🐳
2|Which crustacean has ten legs and a hard shell, and walks sideways?|Crab|Shrimp|Lobster|Barnacle|Crabs scuttle sideways.|🦀
3|Which marine animal is known for its intelligence and tool use, like using sponges?|Bottlenose dolphin|Shark|Tuna|Sea turtle|Seen in Shark Bay, Australia.|🐬
2|Salmon swim from the sea up which kind of water to spawn?|Rivers|Lakes only|Ponds|Puddles|They return to their birth rivers.|🐟

# Insects
1|How many legs does an insect have?|6|8|4|10|Insects have three pairs of legs.|🐜
1|What do caterpillars turn into?|Butterflies or moths|Bees|Beetles|Spiders|Through complete metamorphosis.|🦋
2|What do bees make?|Honey and wax|Silk|Milk|Paper|Honey from nectar; wax from glands.|🐝
2|Is a spider an insect?|No, it's an arachnid|Yes|Only some|Only when young|Spiders have eight legs.|🕷️
2|Which insect produces light?|Firefly|Ant|Grasshopper|Housefly|By bioluminescence.|✨
2|How many body parts does an insect have?|3|2|4|5|Head, thorax and abdomen.|🐜
2|Which insect is famous for silk production?|Silkworm (moth larva)|Bee|Ant|Termite|It spins a silk cocoon.|🐛
3|Which insects live in colonies with a queen?|Ants, bees and termites|Butterflies|Dragonflies|Grasshoppers|They are social insects.|🐜
2|What is the leader of a bee colony called?|Queen|King|Chief|Captain|She lays the eggs.|👑
2|What do ladybirds (ladybugs) mostly eat?|Aphids|Leaves|Wood|Nectar only|Gardeners love them.|🐞
3|What is the hard outer covering of insects called?|Exoskeleton|Shell|Scale|Skin|Made largely of chitin.|🪲
2|Which insect carries the malaria parasite?|Anopheles mosquito|Housefly|Tsetse fly|Bedbug|Only females bite.|🦟
3|Which insect can lift many times its own body weight?|Ant|Butterfly|Mosquito|Moth|Some ants lift 10–50 times their weight.|🐜

# Endangered Species
2|Which big cat is the national animal of India and endangered?|Bengal tiger|Asiatic lion|Leopard|Snow leopard|Protected by Project Tiger (1973).|🐅
2|Where do wild Asiatic lions live today?|Gir Forest, India|Kenya|Sundarbans|Siberia|Gir National Park in Gujarat.|🦁
2|Which bear is a symbol of the WWF?|Giant panda|Polar bear|Sloth bear|Brown bear|The WWF logo since 1961.|🐼
3|Which rhinoceros species has one horn and lives in Assam?|Greater one-horned rhinoceros|Black rhino|White rhino|Sumatran rhino|Kaziranga National Park is its stronghold.|🦏
2|Which bird is extinct and a famous symbol of extinction?|Dodo|Ostrich|Kiwi|Penguin|From Mauritius, gone by the late 1600s.|🦤
2|What is the main threat to many orangutans?|Habitat loss from deforestation|Cold weather|Too much food|Volcanoes|Forests are cleared for plantations.|🦧
3|Which great bustard of India is critically endangered?|Great Indian bustard|Sarus crane|Peafowl|Hornbill|Fewer than a few hundred remain.|🪶
2|Why are elephants poached?|For ivory tusks|For milk|For feathers|For wool|Ivory trade is banned internationally.|🐘
2|What does "endangered" mean?|At high risk of extinction|Already extinct|Very common|Domesticated|Classified by the IUCN Red List.|⚠️
3|Which organisation publishes the Red List of threatened species?|IUCN|UNESCO|WHO|NASA|International Union for Conservation of Nature.|📕
2|Which Arctic animal is threatened by melting sea ice?|Polar bear|Camel|Kangaroo|Penguin|It hunts seals from the ice.|🐻‍❄️
3|Which river dolphin is India's national aquatic animal?|Ganges river dolphin|Bottlenose dolphin|Orca|Irrawaddy dolphin|Nearly blind, it uses echolocation.|🐬
2|Which sea creature is threatened by plastic bags that look like jellyfish?|Sea turtle|Shark|Octopus|Crab|Turtles mistake plastic for food.|🐢

# Habitats
1|Where do polar bears live?|The Arctic|Antarctica|Africa|Amazon|Penguins live in the south, polar bears in the north.|🐻‍❄️
1|Which animal is called the "ship of the desert"?|Camel|Horse|Elephant|Donkey|It can go days without water.|🐫
2|Which continent do penguins mostly live on or around?|Antarctica|Europe|Asia|North America|Most species are in the Southern Hemisphere.|🐧
2|What is a beaver's home called?|A lodge|A burrow|A nest|A den|Built of sticks and mud.|🦫
2|What is a rabbit's underground home called?|A warren (burrow)|A hive|An eyrie|A sett|Warrens are burrow networks.|🐇
2|Where do koalas live?|Eucalyptus forests in Australia|African savanna|Indian jungles|Arctic tundra|They eat eucalyptus leaves.|🐨
2|What is a bird of prey's large nest called?|An eyrie|A hive|A form|A drey|High on cliffs or trees.|🦅
3|What is a squirrel's nest called?|A drey|A sett|A holt|A lair|Made of twigs and leaves.|🐿️
2|In which habitat do lions mostly live?|Savanna grasslands|Rainforest canopy|Arctic tundra|Deep ocean|Open plains of Africa.|🦁
2|Where do orangutans live in the wild?|Borneo and Sumatra|Africa|South America|India|Rainforests of South-East Asia.|🦧
3|What is an otter's den called?|A holt|A drey|A warren|An eyrie|Often in a riverbank.|🦦
2|Which animals live in a hive?|Bees|Ants|Wasps only in mud|Termites|Hives hold honeycomb.|🐝
2|What is the largest rainforest, home to jaguars and sloths?|Amazon|Congo|Daintree|Sundarbans|In South America.|🌳

# Characteristics
1|What do herbivores eat?|Plants|Meat|Insects only|Fish only|Cows, deer and rabbits are herbivores.|🌿
1|What do carnivores eat?|Meat|Plants|Fruit only|Grass|Lions and wolves are carnivores.|🥩
2|Which animal is known for its black-and-white stripes?|Zebra|Okapi|Tapir|Skunk|Each zebra's stripes are unique.|🦓
2|What is hibernation?|A deep sleep through winter|Migration|Shedding skin|Laying eggs|Bears and hedgehogs hibernate.|💤
2|What is migration?|Seasonal long-distance movement|Changing colour|Hibernating|Moulting|Birds, whales and wildebeest migrate.|🧭
2|What is camouflage?|Blending into the surroundings|Making loud noises|Running fast|Living in groups|Helps hide from predators or prey.|🍃
2|Which animal sleeps hanging upside down?|Bat|Owl|Monkey|Squirrel|Bats roost upside down.|🦇
3|What is echolocation?|Using echoes of sounds to locate objects|Seeing in the dark|Smelling prey|Feeling vibrations through feet|Bats and dolphins use it.|🔊
2|What do we call animals that are active at night?|Nocturnal|Diurnal|Crepuscular|Aquatic|Owls and bats are nocturnal.|🌙
2|What do we call animals with a backbone?|Vertebrates|Invertebrates|Arthropods|Molluscs|Fish, amphibians, reptiles, birds and mammals.|🦴
2|Which animal's skin is black under its white fur?|Polar bear|Arctic fox|Snowy owl|Beluga|Black skin absorbs heat.|🐻‍❄️
3|What is a group of crows called?|A murder|A pride|A gaggle|A pod|An old collective noun.|🐦
2|What do we call animals that eat both plants and meat?|Omnivores|Herbivores|Carnivores|Insectivores|Bears and humans are omnivores.|🐻
`;

export const ANIMALS = parseBank(RAW, 'ani');
