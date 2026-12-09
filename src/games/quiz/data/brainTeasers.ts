import { parseBank } from '../bank';

// difficulty|question|answer|wrong|wrong|wrong|explanation|hint
const RAW = `
# Logic
1|A farmer has 17 sheep. All but 9 run away. How many sheep are left?|9|8|17|0|"All but 9" means 9 stay behind.|Read "all but" carefully.
1|How many months have 28 days?|12|1|2|6|Every month has at least 28 days; February just stops there.|Not "only 28 days".
1|If you overtake the person in second place in a race, what position are you in?|Second|First|Third|Last|You take their place, so you are now second.|Whose place do you take?
2|Mary's father has five daughters: Nana, Nene, Nini, Nono. What is the fifth daughter's name?|Mary|Nunu|Nina|Nanu|The riddle opens with "Mary's father", so Mary is the fifth daughter.|Re-read the first two words.
1|What can you hold in your right hand but never in your left hand?|Your left hand|A pen|A coin|Your right elbow|You can hold your left hand with your right hand, but a hand cannot hold itself.|Think about hands themselves.
2|A rooster lays an egg on a sloping roof. Which way does it roll?|Roosters don't lay eggs|Left|Right|Down the steeper side|Only hens lay eggs; roosters are male.|Check the premise.
2|If there are 3 apples and you take away 2, how many apples do you have?|2|1|3|0|You took 2, so you have 2 (one is left in the pile).|Who is "you"?
2|A doctor gives you 3 pills and says take one every half hour. How long until they're all gone?|1 hour|1.5 hours|30 minutes|2 hours|Take one at 0, one at 30 and one at 60 minutes.|The first pill is taken immediately.
2|All roses are flowers. Some flowers fade quickly. Which statement must be true?|None of these must be true|Some roses fade quickly|All roses fade quickly|No roses fade quickly|The fading flowers might not include any roses, so nothing follows about roses.|"Some" flowers might be other flowers.
3|Three boxes are labelled Apples, Oranges and Mixed; every label is wrong. Which box should you pick one fruit from to relabel all three?|The one labelled Mixed|Apples|Oranges|You need two picks|The "Mixed" box must hold only one kind, so one fruit tells you its contents, and the other labels follow.|Which label is guaranteed to be most wrong?
2|A man looks at a photo and says: "Brothers and sisters I have none, but that man's father is my father's son." Who is in the photo?|His son|Himself|His father|His nephew|"My father's son" with no brothers is the man himself, so the photo shows his son.|Simplify "my father's son" first.
1|Which weighs more: a kilogram of feathers or a kilogram of iron?|They weigh the same|Iron|Feathers|It depends on air pressure|Both are one kilogram.|Compare the amounts, not the materials.
2|You're in a dark room with a candle, a wood stove and a gas lamp, and one match. What do you light first?|The match|The candle|The gas lamp|The stove|Nothing else can be lit until the match is lit.|What must happen before anything else?
3|Knights always tell the truth and knaves always lie. A says "We are both knaves." What are A and B?|A is a knave, B is a knight|Both knights|Both knaves|A is a knight, B is a knave|A knight couldn't say it; so A is a knave and the statement is false, so B is a knight.|Could a knight ever say that sentence?
2|Some months have 31 days, some have 30. How many have 28?|All 12|1|0|2|Every month has (at least) 28 days.|"Have" doesn't mean "only have".
3|If all Bloops are Razzies and all Razzies are Lazzies, which must be true?|All Bloops are Lazzies|All Lazzies are Bloops|Some Razzies are not Bloops|No Lazzies are Bloops|Bloops ⊂ Razzies ⊂ Lazzies, so every Bloop is a Lazzie.|Draw nested circles.
2|What gets wetter the more it dries?|A towel|A sponge|Rain|Soap|A towel gets wet as it dries other things.|Think bathroom.
1|What has keys but can't open locks?|A piano|A door|A map|A diary|Pianos (and keyboards) have keys that are not for locks.|Music!
2|Forward I am heavy, backward I am not. What am I?|Ton|Rock|Lead|Iron|"Ton" backward is "not".|Spell the word backwards.
3|Two fathers and two sons go fishing and catch three fish, one each. How is this possible?|They are grandfather, father and son|One didn't fish|One fish was shared|They counted wrong|The middle man is both a father and a son, so there are only three people.|Can one person be both?

# Patterns
1|What comes next: 2, 4, 6, 8, ?|10|12|9|16|Add 2 each time.|Look at the gaps.
1|What comes next: 1, 4, 9, 16, 25, ?|36|30|35|49|These are square numbers: 6² = 36.|1×1, 2×2, 3×3…
2|What comes next: 1, 1, 2, 3, 5, 8, ?|13|11|12|16|Each term is the sum of the previous two (Fibonacci).|Add neighbours.
2|What comes next: 3, 6, 12, 24, ?|48|36|30|42|Each term doubles.|Multiply.
2|What comes next: J, F, M, A, M, J, ?|J|A|S|M|First letters of the months: July comes next.|Think calendar.
2|What comes next: O, T, T, F, F, S, S, ?|E|N|T|O|First letters of One, Two, Three… Eight.|Count out loud.
2|What comes next: 2, 3, 5, 7, 11, ?|13|12|15|17|These are prime numbers.|Which numbers have exactly two factors?
3|What comes next: 1, 2, 6, 24, 120, ?|720|240|600|840|Factorials: multiply by 2, 3, 4, 5, then 6.|The multiplier grows.
2|What comes next: 100, 90, 81, 73, 66, ?|60|59|61|58|Subtract 10, 9, 8, 7, then 6.|The amount subtracted shrinks.
3|What comes next: 1, 11, 21, 1211, 111221, ?|312211|1112221|122111|311221|Look-and-say: "one 3, two 1s, two 2s, one 1" → 312211.|Read the previous term aloud.
1|What comes next: A, C, E, G, ?|I|H|J|K|Skip one letter each time.|Every other letter.
2|What comes next: Z, X, V, T, ?|R|S|Q|U|Backwards through the alphabet, skipping one letter.|Go backwards.
2|What comes next: 1, 8, 27, 64, ?|125|100|81|216|Cubes: 5³ = 125.|n × n × n
2|What comes next: 5, 10, 20, 35, 55, ?|80|75|70|85|Differences are 5, 10, 15, 20, 25.|Look at the differences.
3|What comes next: 2, 6, 12, 20, 30, ?|42|40|36|44|n × (n + 1): 6 × 7 = 42.|1×2, 2×3, 3×4…
1|Which shape completes the pattern: ●▲●▲●?|▲|●|■|◆|The two shapes alternate.|Repeat the cycle.
2|What comes next: 81, 27, 9, 3, ?|1|0|2|1/3|Divide by 3 each time.|Each term is a third of the last.
3|What comes next: 0, 1, 3, 6, 10, 15, ?|21|20|25|18|Triangular numbers: add 1, 2, 3, 4, 5, then 6.|Add one more each time.
2|What comes next: Mon, Wed, Fri, ?|Sun|Sat|Thu|Tue|Every second day of the week.|Skip a day.
3|What comes next: 4, 9, 25, 49, 121, ?|169|144|131|196|Squares of primes: 2, 3, 5, 7, 11, then 13² = 169.|Square roots are special numbers.

# Numbers
1|What is half of 2 + 2?|3|2|4|1|Order of operations: half of 2 is 1, plus 2 is 3.|Division happens before addition.
2|A bat and a ball cost $1.10 together. The bat costs $1.00 more than the ball. How much is the ball?|5 cents|10 cents|1 cent|15 cents|Ball = x, bat = x + 1.00; 2x + 1.00 = 1.10, so x = 0.05.|It's not 10 cents.
2|If 5 machines make 5 widgets in 5 minutes, how long do 100 machines take to make 100 widgets?|5 minutes|100 minutes|20 minutes|1 minute|Each machine makes one widget in 5 minutes.|Work out one machine's rate.
3|A lily patch doubles every day and covers a lake in 48 days. When did it cover half the lake?|Day 47|Day 24|Day 46|Day 36|It doubles from half to full in one day.|Work backwards one day.
1|How many times can you subtract 5 from 25?|Once|5 times|4 times|Infinitely|After the first subtraction you're subtracting from 20, not 25.|After one subtraction, is it still 25?
2|What number do you get by multiplying all the numbers on a phone keypad?|0|362880|1|3628800|The keypad includes 0, so the product is 0.|Is zero on the keypad?
2|Divide 30 by half, then add 10. What do you get?|70|25|35|40|30 ÷ ½ = 60; 60 + 10 = 70.|Dividing by a half is not halving.
1|I am an odd number. Take away one letter and I become even. What number am I?|Seven|Five|Nine|Eleven|Remove the "s" from seven to get "even".|Think about the spelling.
2|What is the smallest whole number spelled with the letter "a" in English?|One thousand|One hundred|Eleven|One billion|No number below 1000 contains an "a" when spelled out (and "and" isn't used).|Count up a long way.
3|How many squares are on a standard 8×8 chessboard (all sizes)?|204|64|65|128|Sum of k² for k = 1…8 = 204.|Count 1×1, 2×2, … 8×8 squares.
2|A clock shows 3:15. What is the angle between the hands?|7.5°|0°|15°|30°|The hour hand has moved a quarter of 30° = 7.5° past the 3.|The hour hand moves too.
2|If you write all numbers from 1 to 100, how many times do you write the digit 9?|20|10|11|19|10 times in the units (9, 19…99) and 10 times in the tens (90–99).|Count units and tens separately.
1|What is 1 + 2 + 3 + … + 10?|55|50|45|100|n(n+1)/2 = 10 × 11 / 2 = 55.|Pair 1+10, 2+9…
3|Using only addition, how can eight 8s make 1000?|888 + 88 + 8 + 8 + 8|800 + 200|8 × 125|888 + 112|888 + 88 = 976; 976 + 8 + 8 + 8 = 1000, using exactly eight 8s.|Start with 888.
2|Which is larger: 2⁵ or 5²?|2⁵|5²|They are equal|Impossible to say|2⁵ = 32 and 5² = 25.|Calculate both.
2|A number doubled and then increased by 7 is 31. What is the number?|12|14|19|24|2x + 7 = 31, so x = 12.|Undo the steps in reverse.
3|What is the next number with the same digits in the same order when read upside down: 1961, 6009, ?|6119|6969|8008|9116|Looking for the next "strobogrammatic" year after 6009: 6119 reads the same upside down.|Digits 0, 1, 6, 8, 9 can flip.
1|What is 25% of 80?|20|25|16|40|A quarter of 80 is 20.|25% = ¼.
2|Three consecutive numbers add up to 72. What is the largest?|25|24|26|23|x + (x+1) + (x+2) = 72 → x = 23, largest = 25.|The middle number is 72 ÷ 3.
3|A snail climbs 3 m up a 10 m well by day and slips 2 m at night. On which day does it reach the top?|Day 8|Day 10|Day 7|Day 9|After 7 days it's at 7 m; on day 8 it climbs 3 m to the top before slipping.|It doesn't slip once it's out.

# Visual Thinking
1|How many sides does a hexagon have?|6|5|7|8|"Hexa" means six.|Think of a honeycomb cell.
1|If you fold a square piece of paper diagonally, what shape do you get?|A triangle|A rectangle|A smaller square|A pentagon|A diagonal fold makes a right-angled isosceles triangle.|Corner to corner.
2|How many faces does a cube have?|6|8|12|4|A cube has six square faces (and 8 vertices, 12 edges).|Think of a die.
2|How many edges does a cube have?|12|6|8|24|4 on top, 4 on bottom, 4 vertical.|Top, bottom and sides.
2|Which letter looks the same when rotated 180°?|N|E|R|G|N maps onto itself under a half turn (as do H, I, O, S, X, Z).|Turn it upside down.
2|A clock in a mirror shows 3:00. What time is it really?|9:00|3:00|6:00|12:00|A mirror flips left and right: 3 o'clock becomes 9 o'clock.|Mirror left ↔ right.
3|How many triangles are in a triangle divided by lines from one vertex to 3 points on the opposite side?|10|4|6|8|With 5 points along the base (2 corners + 3), every pair makes a triangle: C(5,2) = 10.|Count pairs of base points.
2|Which 3D shape has one curved face and one flat circular face?|Cone|Cylinder|Sphere|Pyramid|A cone has a circular base and a curved surface.|Think ice-cream.
1|What do you see if you look at the letter "b" in a mirror?|d|p|q|b|A mirror flips horizontally, turning b into d.|Left-right flip.
2|How many squares are in a 3×3 grid of squares (all sizes)?|14|9|10|13|9 small + 4 of size 2×2 + 1 large = 14.|Count bigger squares too.
3|A cube painted red is cut into 27 equal cubes. How many small cubes have exactly two red faces?|12|8|6|4|One on each of the 12 edges (corners have 3, face centres have 1).|Edges, not corners.
3|In the same 27-cube puzzle, how many small cubes have no paint at all?|1|0|6|8|Only the very centre cube is hidden inside.|Which cube can't be seen?
2|Which net folds into a cube: a cross shape of six squares or a straight row of six squares?|A cross shape|A straight row|Both|Neither|A row of six overlaps itself; the cross (like +) folds into a cube.|Picture folding it.
2|How many lines of symmetry does a square have?|4|2|1|8|Two diagonals plus the vertical and horizontal centre lines.|Fold it every way.
1|How many lines of symmetry does a circle have?|Infinitely many|1|2|360|Any line through the centre is a mirror line.|Any diameter.
2|Turn a "6" upside down. What do you see?|9|6|0|8|Rotating 6 by 180° gives 9.|Half turn.
3|What is the minimum number of colours needed to colour any map so neighbours differ?|4|3|5|6|This is the Four Colour Theorem, proved in 1976.|A famous theorem.
2|A pizza is cut with 3 straight cuts. What is the maximum number of pieces?|7|6|8|9|Lazy caterer sequence: 1 + n(n+1)/2 = 7.|Cuts don't all need to cross the centre.
2|How many corners (vertices) does a triangular prism have?|6|5|8|9|Two triangles × 3 corners = 6.|Count both ends.
1|Which shape has all points the same distance from the centre?|Circle|Square|Oval|Hexagon|That is the definition of a circle.|Use a compass to draw it.

# Reasoning
1|What has to be broken before you can use it?|An egg|A promise|A window|A record|You crack an egg before cooking with it.|Breakfast.
1|What has a neck but no head?|A bottle|A shirt|A guitar|A giraffe|Bottles have necks but no heads.|Something you pour from.
2|The more you take, the more you leave behind. What are they?|Footsteps|Photos|Breaths|Coins|Every step leaves a footprint behind.|Walking.
2|What goes up but never comes down?|Your age|A balloon|Smoke|A rocket|Age only increases.|Birthdays.
2|I speak without a mouth and hear without ears. What am I?|An echo|A radio|A phone|The wind|An echo repeats sound without a body.|Mountains and caves.
2|What can travel around the world while staying in a corner?|A stamp|A globe|The sun|A satellite|A stamp sits in the corner of an envelope.|Letters.
2|What has one eye but cannot see?|A needle|A storm|A potato|A cyclops|A needle has an "eye" for thread.|Sewing.
1|What gets bigger the more you take away from it?|A hole|A debt|A shadow|A balloon|Digging out more earth makes a hole bigger.|Digging.
2|A plane crashes exactly on the US–Canada border. Where do they bury the survivors?|You don't bury survivors|USA|Canada|Both countries|Survivors are alive.|Re-read "survivors".
3|A man pushes his car to a hotel and tells the owner he's bankrupt. Why?|He's playing Monopoly|His car broke down|He lost his wallet|He gambled at the hotel|In Monopoly you move a car token and can go bankrupt on hotels.|Think board games.
2|Which is correct: "The yolk of the egg is white" or "The yolk of the egg are white"?|Neither — yolks are yellow|The first|The second|Both|Egg yolks are yellow, so both statements are false.|Picture an egg.
3|A woman shoots her husband, holds him under water, then hangs him. Later they go out to dinner. How?|She's a photographer|It's a dream|He's a ghost|It's a play|She shot a photo, developed it in water, and hung it to dry.|Old-fashioned film.
2|Which word is spelled incorrectly in every dictionary?|Incorrectly|Dictionary|Misspelled|Wrong|The word "incorrectly" is always spelled i-n-c-o-r-r-e-c-t-l-y.|Take the question literally.
2|What runs but never walks, has a mouth but never talks?|A river|A clock|A dog|A tap|Rivers run and have mouths.|Geography.
1|What has hands but cannot clap?|A clock|A glove|A statue|A robot|Clocks have hands that point.|Tells time.
3|A cowboy rides into town on Friday, stays three days, and leaves on Friday. How?|His horse is named Friday|He left a week later|Time zones|He arrived at midnight|The horse's name is Friday.|Who or what is "Friday"?
2|What is full of holes but still holds water?|A sponge|A net|A sieve|A bucket|A sponge soaks water into its holes.|Kitchen sink.
2|What belongs to you but other people use it more than you?|Your name|Your phone|Your car|Your house|Others say your name far more often than you do.|What do people call you?
3|A boy and his father crash; the surgeon says "I can't operate, he's my son." Who is the surgeon?|His mother|His stepfather|His uncle|A priest|The surgeon is the boy's mother.|Question your assumptions.
1|What can you catch but not throw?|A cold|A ball|A fish|A bus|You catch a cold but can't throw one.|Sneezing.
`;

export const BRAIN_TEASERS = parseBank(RAW, 'bt');
