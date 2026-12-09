import { parseBank } from '../bank';

const RAW = `
# Arithmetic
1|What is 7 × 8?|56|54|48|64|7 × 8 = 56.
1|What is 144 ÷ 12?|12|11|14|10|12 × 12 = 144.
1|What is 15 + 27?|42|32|43|52|15 + 27 = 42.
1|What is 100 − 37?|63|73|67|53|100 − 37 = 63.
2|What is 25 × 16?|400|350|420|380|25 × 16 = 25 × 4 × 4 = 400.
2|What is 2⁵?|32|25|10|64|2 × 2 × 2 × 2 × 2 = 32.
2|What is the square root of 169?|13|12|14|17|13 × 13 = 169.
2|What is 9 + 6 × 2?|21|30|24|18|Multiplication first: 6 × 2 = 12, then 9 + 12.
2|What is (9 + 6) × 2?|30|21|24|17|Brackets first: 15 × 2 = 30.
2|What is 1000 ÷ 8?|125|120|150|80|8 × 125 = 1000.
3|What is 17 × 23?|391|381|401|371|17 × 23 = 340 + 51 = 391.
2|What is the cube of 4?|64|16|12|48|4 × 4 × 4 = 64.
1|What is 9 × 9?|81|72|90|99|Nine nines are 81.
3|What is the LCM of 12 and 18?|36|6|72|24|Multiples of 18: 18, 36 — 36 is the first divisible by 12.
2|What is the HCF (GCD) of 24 and 36?|12|6|8|18|12 divides both.
3|What is 2¹⁰?|1024|1000|512|2048|2¹⁰ = 1024.
1|What is half of 250?|125|120|150|100|250 ÷ 2 = 125.
2|What is 13²?|169|156|144|196|13 × 13 = 169.
3|What is 999 × 3?|2997|2999|2979|3007|(1000 − 1) × 3 = 3000 − 3.
2|What is 0.5 × 0.5?|0.25|1|0.5|2.5|½ × ½ = ¼.

# Algebra
1|If x + 5 = 12, what is x?|7|17|5|6|Subtract 5 from both sides.
1|If 3x = 21, what is x?|7|18|24|63|Divide both sides by 3.
2|Solve: 2x − 4 = 10|7|3|5|14|2x = 14, so x = 7.
2|Simplify: 3a + 2a − a|4a|5a|6a|3a|3 + 2 − 1 = 4.
2|If y = 2x + 1 and x = 4, what is y?|9|8|7|10|2 × 4 + 1 = 9.
2|Expand: 2(x + 3)|2x + 6|2x + 3|x + 6|2x + 5|Multiply each term by 2.
3|Expand: (x + 2)(x + 3)|x² + 5x + 6|x² + 6x + 5|x² + 5x + 5|x² + 6|x·x + 3x + 2x + 6.
3|Factorise: x² − 9|(x − 3)(x + 3)|(x − 9)(x + 1)|(x − 3)²|x(x − 9)|Difference of two squares.
2|What is the value of 5x when x = −2?|−10|10|−3|3|5 × (−2) = −10.
3|Solve: x² = 49 (positive root)|7|−7|49|24.5|√49 = 7.
2|What is the slope of y = 3x + 2?|3|2|5|1/3|In y = mx + c, m is the slope.
3|What is the y-intercept of y = 4x − 5?|−5|4|5|−4|c = −5 in y = mx + c.
2|If a = 3 and b = 4, what is a² + b²?|25|49|12|7|9 + 16 = 25.
3|Solve the system: x + y = 10, x − y = 2. What is x?|6|4|8|5|Add the equations: 2x = 12.
1|What is x if x − 8 = 0?|8|0|−8|16|Add 8 to both sides.
3|What are the roots of x² − 5x + 6 = 0?|2 and 3|1 and 6|−2 and −3|5 and 6|(x − 2)(x − 3) = 0.
2|Simplify: x³ × x²|x⁵|x⁶|x|2x⁵|Add exponents: 3 + 2.
3|Simplify: (x⁴)²|x⁸|x⁶|x¹⁶|2x⁴|Multiply exponents.
2|What is 4x if 2x = 9?|18|4.5|11|36|Double both sides.
3|For f(x) = x² + 1, what is f(3)?|10|7|9|16|3² + 1 = 10.

# Geometry
1|How many degrees are in a right angle?|90°|180°|45°|360°|A quarter turn.
1|What is the sum of angles in a triangle?|180°|360°|90°|270°|Always 180° in flat geometry.
2|What is the sum of interior angles of a quadrilateral?|360°|180°|540°|720°|Two triangles: 2 × 180°.
2|What is the area of a rectangle 8 cm by 5 cm?|40 cm²|26 cm²|13 cm²|80 cm²|Length × width.
2|What is the perimeter of a square with side 6 cm?|24 cm|36 cm|12 cm|18 cm|4 × 6.
2|What is the area of a triangle with base 10 and height 6?|30|60|16|36|½ × base × height.
3|What is the circumference of a circle with radius 7 (use π ≈ 22/7)?|44|22|154|49|2πr = 2 × 22/7 × 7.
3|What is the area of a circle with radius 7 (π ≈ 22/7)?|154|44|49|22|πr² = 22/7 × 49.
2|How many sides does a pentagon have?|5|6|4|8|Penta = five.
3|What is the sum of interior angles of a hexagon?|720°|540°|360°|900°|(6 − 2) × 180°.
2|A triangle with all sides equal is called?|Equilateral|Isosceles|Scalene|Right|All sides and angles are equal.
3|In a right triangle with legs 6 and 8, what is the hypotenuse?|10|14|12|9|√(36 + 64) = 10.
2|What is the volume of a cube with side 3 cm?|27 cm³|9 cm³|18 cm³|81 cm³|3³ = 27.
2|An angle greater than 90° but less than 180° is called?|Obtuse|Acute|Reflex|Straight|Acute < 90°, reflex > 180°.
3|What is the volume of a cylinder with r = 1 and h = 10 (in terms of π)?|10π|20π|π|100π|πr²h.
1|How many sides does a hexagon have?|6|5|8|7|Hexa = six.
2|Each angle of an equilateral triangle measures?|60°|90°|45°|30°|180° ÷ 3.
3|Each exterior angle of a regular octagon is?|45°|135°|60°|40°|360° ÷ 8.
2|What is the diameter of a circle with radius 9?|18|9|4.5|27|d = 2r.
3|How many diagonals does a pentagon have?|5|10|3|6|n(n − 3)/2 = 5 × 2 / 2.

# Trigonometry
2|What is sin 90°?|1|0|½|√2/2|sin 90° = 1.
2|What is cos 0°?|1|0|−1|½|cos 0° = 1.
2|What is tan 45°?|1|0|√3|½|Opposite = adjacent at 45°.
2|What is sin 30°?|½|√3/2|1|0|A standard value.
3|What is cos 60°?|½|√3/2|1|0|cos 60° = sin 30°.
3|What is sin²θ + cos²θ?|1|0|2|tan θ|The Pythagorean identity.
2|In a right triangle, sine = opposite ÷ ?|Hypotenuse|Adjacent|Opposite|Area|SOH: sine = opposite/hypotenuse.
2|Cosine = adjacent ÷ ?|Hypotenuse|Opposite|Adjacent|Perimeter|CAH.
2|Tangent = opposite ÷ ?|Adjacent|Hypotenuse|Opposite|Base area|TOA.
3|What is tan 60°?|√3|1/√3|1|√2|sin60/cos60 = (√3/2)/(½).
3|How many radians are in 180°?|π|2π|π/2|1|180° = π radians.
3|What is sin 0°?|0|1|−1|½|sin 0° = 0.
3|What is cos 90°?|0|1|−1|½|cos 90° = 0.
3|What is 1 + tan²θ equal to?|sec²θ|cosec²θ|cot²θ|1|Divide sin² + cos² = 1 by cos².
2|90° in radians is?|π/2|π|2π|π/4|Half of π.
3|What is sin 45°?|√2/2|½|√3/2|1|1/√2.
3|What is the period of sin x (in degrees)?|360°|180°|90°|720°|sin repeats every 360°.
2|What does "SOH CAH TOA" help you remember?|Trigonometric ratios|Order of operations|Area formulas|Prime numbers|Sine, cosine, tangent definitions.
3|If sin θ = 3/5 in a right triangle, what is cos θ?|4/5|3/4|5/3|5/4|3-4-5 triangle: adjacent = 4.
3|What is cosec 30°?|2|½|√3|1|1/sin 30° = 2.

# Fractions & Percentages
1|What is ½ + ¼?|¾|⅔|⅓|1|2/4 + 1/4 = 3/4.
1|What is 50% of 200?|100|50|150|20|Half of 200.
2|What is 20% of 150?|30|20|15|35|0.2 × 150.
2|What is ⅔ of 90?|60|30|45|70|90 ÷ 3 × 2.
2|Convert ¾ to a percentage.|75%|34%|43%|80%|3 ÷ 4 = 0.75.
2|What is 0.4 as a fraction in lowest terms?|2/5|4/100|1/4|4/5|4/10 = 2/5.
2|What is ⅓ + ⅙?|½|2/9|1/9|⅔|2/6 + 1/6 = 3/6.
3|A price of 80 rises by 25%. What is the new price?|100|105|95|125|80 × 1.25.
3|A price of 200 falls by 15%. What is the new price?|170|185|175|150|200 × 0.85.
2|Simplify 18/24.|3/4|2/3|9/12|6/8|Divide by 6.
3|What is ⅗ ÷ ⅖?|3/2|6/25|1|2/3|Multiply by the reciprocal: 3/5 × 5/2.
2|What is 10% of 45?|4.5|45|0.45|9|Move the decimal one place.
3|Which is largest: 0.6, ⅝, 3/5 or 55%?|⅝|0.6|3/5|55%|⅝ = 0.625.
2|What is ¾ × ⅔?|½|⅚|9/8|5/7|6/12 = ½.
3|If 30% of a number is 27, what is the number?|90|81|57|100|27 ÷ 0.3.
1|What is 25% as a fraction?|¼|½|⅕|⅓|25/100.
2|What is 1 ½ as an improper fraction?|3/2|1/2|2/3|5/2|1 + ½ = 3/2.
3|A shirt costs 400 after a 20% discount. What was the original price?|500|480|420|320|400 ÷ 0.8.
2|What is 5% of 600?|30|60|3|300|0.05 × 600.
3|Simple interest on 1000 at 10% per year for 2 years?|200|100|210|1200|1000 × 0.10 × 2.

# Number Systems
1|Which of these is a prime number?|13|15|21|9|13 has exactly two factors.
2|What is binary 101 in decimal?|5|3|6|101|4 + 0 + 1.
2|What is decimal 8 in binary?|1000|111|1001|100|2³ = 8.
3|What is hexadecimal F in decimal?|15|16|14|10|A–F stand for 10–15.
2|What is the Roman numeral for 50?|L|C|D|V|L = 50.
3|What is MCMXC in Arabic numerals?|1990|1890|2010|1910|1000 + 900 + 90.
2|Is 0 an even number?|Yes|No|It's neither|Only in binary|0 is divisible by 2.
2|What is the smallest prime number?|2|1|3|0|1 is not prime.
3|How many prime numbers are less than 20?|8|7|9|10|2, 3, 5, 7, 11, 13, 17, 19.
2|Which is an irrational number?|√2|½|0.25|4|√2 cannot be written as a fraction.
3|What is binary 1111 in decimal?|15|16|11|14|8 + 4 + 2 + 1.
2|What is the place value of 7 in 4,732?|700|7|70|7000|Hundreds place.
3|What is the octal number 17 in decimal?|15|17|9|23|1 × 8 + 7.
2|What is the Roman numeral for 9?|IX|VIIII|XI|IIX|One before ten.
1|What is the next even number after 98?|100|99|102|96|Even numbers go up by 2.
3|Which number is both a perfect square and a perfect cube?|64|16|27|36|64 = 8² = 4³.
2|What is the sum of the first five natural numbers?|15|10|20|25|1 + 2 + 3 + 4 + 5.
3|What is 2⁰?|1|0|2|Undefined|Any non-zero number to the power 0 is 1.
2|Which of these is divisible by 3: 124, 231, 422, 545?|231|124|422|545|2 + 3 + 1 = 6, divisible by 3.
3|What is the 10th Fibonacci number (starting 1, 1)?|55|34|89|45|1, 1, 2, 3, 5, 8, 13, 21, 34, 55.
`;

export const MATH = parseBank(RAW, 'math');
