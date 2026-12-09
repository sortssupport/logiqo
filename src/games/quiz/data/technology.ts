import { parseBank } from '../bank';

const RAW = `
# Computers
1|What does CPU stand for?|Central Processing Unit|Computer Power Unit|Central Program Utility|Core Processing Unit|The "brain" of a computer.
1|Which device is used to point and click?|Mouse|Keyboard|Monitor|Printer|A pointing device.
2|What does RAM stand for?|Random Access Memory|Read Access Memory|Rapid Action Memory|Run All Memory|Temporary working memory.
2|How many bits are in a byte?|8|4|16|10|A byte is 8 bits.
2|What is 1 kilobyte in bytes (binary convention)?|1024|1000|512|2048|2¹⁰ bytes.
2|Which storage type has no moving parts?|SSD|HDD|Floppy disk|Tape|Solid-state drive.
2|What does GPU stand for?|Graphics Processing Unit|General Processing Unit|Graphical Power Unit|Game Processing Unit|Handles graphics and parallel maths.
1|Which is an output device?|Monitor|Keyboard|Mouse|Scanner|It displays information.
3|What does BIOS stand for?|Basic Input/Output System|Binary Integrated Operating System|Basic Internal OS|Boot Input Output Setup|Firmware that starts the computer.
2|Which number system do computers use internally?|Binary|Decimal|Hexadecimal|Roman|Ones and zeros.
2|What is the main circuit board of a computer called?|Motherboard|Daughterboard|Breadboard|Keyboard|It connects all components.
3|Which is the largest unit: GB, TB, MB, KB?|TB|GB|MB|KB|Terabyte.
2|What is software that manages hardware and runs programs?|Operating system|Compiler|Browser|Driver only|E.g. Windows, Linux, macOS.

# Artificial Intelligence
2|What does AI stand for?|Artificial Intelligence|Automated Internet|Advanced Interface|Applied Information|Machines that perform intelligent tasks.
2|Who proposed the "Imitation Game" test for machine intelligence?|Alan Turing|John McCarthy|Marvin Minsky|Charles Babbage|The Turing test (1950).
3|Who coined the term "artificial intelligence" in 1955–56?|John McCarthy|Alan Turing|Herbert Simon|Geoffrey Hinton|For the Dartmouth workshop.
2|What is machine learning?|Computers learning patterns from data|Building machines|Teaching typing|Repairing computers|A subfield of AI.
2|What are networks of artificial neurons called?|Neural networks|Spider webs|Logic gates|Databases|Inspired by the brain.
3|Which IBM computer beat chess champion Garry Kasparov in 1997?|Deep Blue|Watson|AlphaGo|HAL|A landmark in AI.
3|Which program defeated Go champion Lee Sedol in 2016?|AlphaGo|Deep Blue|Stockfish|Watson|Built by DeepMind.
2|What is "training data"?|Examples used to teach a model|A gym schedule|Computer manuals|Wi-Fi passwords|Models learn from it.
2|Speech assistants convert speech to text using what?|Speech recognition|Spell check|Compression|Encryption|Automatic speech recognition.
3|What is "deep learning"?|Machine learning with many-layer neural networks|Learning underwater|Studying for long hours|A type of database|"Deep" refers to many layers.
2|Which AI task identifies objects in pictures?|Computer vision|Speech synthesis|Data entry|Spreadsheets|Image recognition.
3|What is natural language processing?|Computers understanding human language|Processing food|Converting units|Making music|Translation, chatbots, summarisation.
2|What do we call AI that generates text, images or audio?|Generative AI|Static AI|Hard AI|Robot AI|It creates new content.

# Robotics
1|What is a robot?|A machine that can carry out tasks automatically|A computer virus|A website|A battery|Often programmable.
2|Who coined the word "robot" in a 1920 play?|Karel Čapek|Isaac Asimov|Alan Turing|Nikola Tesla|In "R.U.R.".
2|Who wrote the "Three Laws of Robotics"?|Isaac Asimov|Arthur C. Clarke|H. G. Wells|Karel Čapek|First in a 1942 story.
2|What do robots use to sense their surroundings?|Sensors|Speakers only|Paint|Batteries only|Cameras, lidar, touch sensors…
2|What part moves a robot's joints?|Actuators (motors)|Sensors|Memory|Screens|Motors and actuators produce motion.
3|What was the first industrial robot used on a General Motors line (1961)?|Unimate|ASIMO|Shakey|Roomba|An arm for die-casting.
3|Which Honda humanoid robot was introduced in 2000?|ASIMO|Atlas|Pepper|Sophia|Advanced Step in Innovative Mobility.
2|Which NASA rovers explored Mars starting in 2004?|Spirit and Opportunity|Voyager 1 and 2|Pioneer 10 and 11|Apollo 11 and 12|Twin Mars Exploration Rovers.
2|What is a "robot arm" commonly used for in factories?|Assembly and welding|Cooking only|Painting walls at home|Writing books|Precise, repeated tasks.
3|What does "autonomous" mean for a robot?|It operates without direct human control|It's remote-controlled|It runs only on solar power|It can't move|Self-governing.
2|Which field combines mechanics, electronics and computing?|Mechatronics|Botany|Geology|Linguistics|The basis of robotics.
2|A robotic vacuum cleaner is an example of what kind of robot?|Domestic/service robot|Industrial robot|Military robot|Space robot|Used in homes.
3|What does LIDAR use to measure distance?|Laser light|Sound waves|Radio waves only|Magnetism|Light Detection and Ranging.

# Internet
1|What does WWW stand for?|World Wide Web|World Wide Wire|Web World Wide|Wide World Web|Invented by Tim Berners-Lee.
2|What does URL stand for?|Uniform Resource Locator|Universal Routing Link|Uniform Reference Line|Unique Resource Link|A web address.
2|What does HTTP stand for?|HyperText Transfer Protocol|High Transfer Text Protocol|Hyperlink Text Transfer Program|Home Tool Transfer Protocol|The web's communication protocol.
2|What does the "S" in HTTPS mean?|Secure|Speed|Server|Site|Encrypted with TLS.
2|What converts domain names into IP addresses?|DNS|HTML|FTP|USB|Domain Name System.
3|What was the forerunner of the internet, launched in 1969?|ARPANET|ETHERNET|NSFNET|USENET|A US defence research network.
2|What is a web browser?|Software to view websites|A search engine company|A type of cable|An email server|Chrome, Firefox, Edge, Safari…
2|What does Wi-Fi provide?|Wireless network access|Electricity|Cable TV|GPS location only|Uses radio waves.
3|How many bits long is an IPv4 address?|32|64|128|16|IPv6 addresses are 128 bits.
2|What is email spam?|Unwanted bulk messages|A virus scanner|A chat app|A backup|Junk mail.
2|What is "the cloud" in computing?|Servers accessed over the internet|Weather data|A type of hard drive|Wireless keyboards|Remote storage and computing.
3|Who is credited as a "father of the internet" for TCP/IP?|Vint Cerf and Bob Kahn|Bill Gates and Paul Allen|Steve Jobs and Wozniak|Larry Page and Sergey Brin|Designed TCP/IP in the 1970s.
2|What is bandwidth?|The data rate a connection can carry|Cable length|Screen size|Battery life|Measured in bits per second.

# Programming
1|What is a computer program?|A set of instructions|A hardware part|A cable|A type of screen|Programs tell computers what to do.
2|Which language is mainly used to style web pages?|CSS|SQL|C|Python|Cascading Style Sheets.
2|Which language structures web page content?|HTML|CSS|Java|PHP|HyperText Markup Language.
2|What is a "bug" in programming?|An error in code|A fast program|A comment|A keyboard key|Fixing bugs is debugging.
2|What is a loop used for?|Repeating instructions|Storing images|Connecting to Wi-Fi|Printing|for, while…
2|What is a variable?|A named storage for a value|A type of loop|A program error|A computer brand|E.g. x = 5.
3|Who created the Python programming language?|Guido van Rossum|James Gosling|Dennis Ritchie|Bjarne Stroustrup|First released in 1991.
3|Who created the C programming language?|Dennis Ritchie|Ken Thompson|Linus Torvalds|James Gosling|At Bell Labs, early 1970s.
2|What does "if" do in most languages?|Runs code only when a condition is true|Repeats code forever|Ends the program|Declares a class|Conditional logic.
3|Which language was created by Brendan Eich in 1995 for web browsers?|JavaScript|Java|Python|Ruby|Written in about 10 days.
2|What is an algorithm?|A step-by-step procedure to solve a problem|A programming language|A computer virus|A hardware chip|Like a recipe.
3|What does "compile" mean?|Translate source code into machine code|Delete files|Draw graphics|Encrypt data|Done by a compiler.
2|What is a "function" in programming?|A reusable block of code|A type of keyboard|A web address|An error|Can take inputs and return outputs.

# Cybersecurity
2|What is phishing?|Tricking people into revealing information|Catching fish online|Speeding up internet|Backing up data|Often via fake emails.
2|What makes a strong password?|Long, with mixed characters and unique|Your name|123456|Your birthday|Length and unpredictability matter.
2|What is malware?|Malicious software|Email software|A firewall|A browser|Viruses, worms, ransomware…
2|What does a firewall do?|Filters network traffic|Cools the CPU|Stores passwords|Speeds up games|Blocks unauthorised connections.
3|What is ransomware?|Malware that locks files and demands payment|Free software|A password manager|An antivirus|Back up your files to defend against it.
2|What does 2FA stand for?|Two-factor authentication|Two-file access|Twice-fast access|Two-frame animation|A second proof of identity.
3|What is encryption?|Scrambling data so only authorised parties can read it|Deleting data|Copying data|Compressing photos|Uses keys and algorithms.
2|What should you do with suspicious email attachments?|Don't open them|Open them quickly|Forward to friends|Reply with your password|They may contain malware.
3|What is a "zero-day" vulnerability?|A flaw unknown to the vendor with no fix yet|A bug fixed on day zero|A virus that runs at midnight|An expired certificate|Attackers exploit it before patches exist.
2|What is antivirus software for?|Detecting and removing malware|Making websites|Editing photos|Typing faster|It scans files and programs.
3|What is a DDoS attack?|Flooding a service with traffic to make it unavailable|Stealing a password|Encrypting files|Sending spam|Distributed Denial of Service.
2|Why should software be kept updated?|Updates fix security holes|Updates slow computers|To change wallpaper|It is never needed|Patches close vulnerabilities.
3|What is "social engineering"?|Manipulating people into breaking security|Building bridges|Designing social media|Writing code together|Hackers exploit trust.

# Electronics
2|What does LED stand for?|Light Emitting Diode|Low Energy Device|Light Electric Display|Laser Emitting Diode|Semiconductor light source.
2|What component stores electric charge?|Capacitor|Resistor|Diode|Inductor|Measured in farads.
2|What component limits current?|Resistor|Capacitor|Transistor|Battery|Measured in ohms.
3|What device acts as a switch or amplifier in electronics?|Transistor|Resistor|Fuse|Capacitor|Invented at Bell Labs in 1947.
2|What material are most computer chips made from?|Silicon|Copper|Gold|Plastic|A semiconductor.
2|What does a diode do?|Lets current flow in one direction|Stores energy|Amplifies sound|Measures voltage|Like a one-way valve.
3|What is Moore's law about?|Transistor counts doubling about every two years|Speed of light|Battery life|Internet users|Observed by Gordon Moore.
2|What unit measures electrical potential difference?|Volt|Ampere|Ohm|Watt|Named after Alessandro Volta.
2|What protects a circuit by melting if current is too high?|Fuse|Diode|Switch|Resistor|It breaks the circuit.
2|What does AC stand for in electricity?|Alternating Current|Active Current|Automatic Circuit|Amplified Charge|Household mains supply.
3|What does an integrated circuit contain?|Many components on one chip|A single resistor|Only a battery|A speaker|The basis of microchips.
2|Which instrument measures voltage, current and resistance?|Multimeter|Thermometer|Barometer|Odometer|A common electronics tool.
3|Which electronic component is used in a basic computer memory cell (DRAM) along with a transistor?|Capacitor|Inductor|Fuse|Speaker|One transistor plus one capacitor.

# Tech History
2|Who co-founded Apple with Steve Wozniak in 1976?|Steve Jobs|Bill Gates|Larry Ellison|Paul Allen|In California.
2|Who co-founded Microsoft with Paul Allen?|Bill Gates|Steve Jobs|Mark Zuckerberg|Jeff Bezos|In 1975.
2|Who invented the World Wide Web?|Tim Berners-Lee|Vint Cerf|Bill Gates|Marc Andreessen|At CERN in 1989.
3|What was ENIAC?|An early electronic general-purpose computer|A programming language|A web browser|A smartphone|Completed in 1945.
2|Who founded Google in 1998?|Larry Page and Sergey Brin|Bill Gates and Paul Allen|Steve Jobs and Wozniak|Jeff Bezos|At Stanford University.
3|Which company introduced the first commercial microprocessor, the 4004, in 1971?|Intel|IBM|AMD|Motorola|A 4-bit CPU.
2|Who created the Linux kernel in 1991?|Linus Torvalds|Richard Stallman|Dennis Ritchie|Ken Thompson|As a student in Finland.
3|What year was the first iPhone released?|2007|2005|2010|2001|Announced in January 2007.
2|Who is considered the first computer programmer?|Ada Lovelace|Grace Hopper|Alan Turing|Charles Babbage|For Babbage's Analytical Engine.
3|Who popularised the term "debugging" after finding a moth in a computer?|Grace Hopper|Ada Lovelace|Alan Turing|John von Neumann|Harvard Mark II, 1947.
2|What does the "@" symbol separate in an email address?|Username and domain|Two users|Subject and body|Date and time|user@domain.
3|Who sent the first network email in 1971?|Ray Tomlinson|Tim Berners-Lee|Vint Cerf|Bill Gates|He chose the @ symbol.
2|Which company made the first widely used personal computer "IBM PC" in 1981?|IBM|Apple|Dell|HP|It set the PC standard.
`;

export const TECHNOLOGY = parseBank(RAW, 'tech');
