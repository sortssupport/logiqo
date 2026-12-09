import { parseBank } from '../bank';

const RAW = `
# Hardware
1|Which part is considered the "brain" of the computer?|CPU|RAM|Hard disk|Monitor|The CPU executes instructions.
1|Which is an input device?|Keyboard|Monitor|Speaker|Printer|It sends data into the computer.
2|Which memory is volatile (lost when power is off)?|RAM|ROM|SSD|Hard disk|RAM needs power to keep data.
2|Which port is commonly used to connect flash drives?|USB|HDMI|VGA|Ethernet|Universal Serial Bus.
2|HDMI is mainly used to carry what?|Video and audio|Electricity only|Network data|Printer data only|High-Definition Multimedia Interface.
2|What does PSU stand for?|Power Supply Unit|Processor Speed Unit|Primary Storage Unit|Peripheral System Unit|Converts mains power for components.
3|What does "clock speed" of a CPU measure?|Cycles per second|Memory size|Temperature|Screen refresh|Measured in GHz.
2|Which component cools the CPU?|Heat sink and fan|Hard disk|Power cable|Keyboard|Removes heat.
3|What is cache memory?|Small, very fast memory near the CPU|External storage|A type of monitor|Cloud storage|Speeds up access to frequent data.
2|Which device prints on paper?|Printer|Scanner|Plotter only|Projector|An output device.
2|Which storage device uses spinning platters?|Hard disk drive|SSD|RAM|Flash drive|HDDs have moving parts.
3|What does a NIC provide?|Network connectivity|Sound|Graphics|Power|Network Interface Card.
2|Which is a touch-based input device on laptops?|Touchpad|Joystick|Plotter|Webcam|Also called a trackpad.

# Software
1|What is software?|Programs and instructions|Physical parts|Cables|Monitors|Software runs on hardware.
2|Which is application software?|Word processor|Device driver|BIOS|Kernel|Applications do user tasks.
2|Which is system software?|Operating system|Spreadsheet|Game|Photo editor|It manages the computer.
2|What is "open-source" software?|Software whose source code is freely available|Software that is always free of bugs|Paid software|Software for open spaces|Anyone can study and modify it.
2|What is a software "update" or "patch"?|A fix or improvement to software|A new computer|A virus|A cable|Often fixes security holes.
2|What is a device driver?|Software that lets the OS control hardware|A type of car|A printer cable|A mouse button|E.g. a graphics driver.
3|What is freeware?|Software free to use but not necessarily open|Software you must pay for|Pirated software|Hardware|Free of charge.
2|Which program is used to browse the web?|Web browser|Compiler|Antivirus|Spreadsheet|E.g. Firefox, Chrome.
2|What file extension usually indicates a Windows executable?|.exe|.txt|.jpg|.mp3|Executable files.
3|What is "firmware"?|Software stored in hardware's non-volatile memory|Firm plastic|A secure cloud|A web framework|E.g. router firmware.
2|What do you call a program that translates high-level code all at once?|Compiler|Interpreter|Assembler|Editor|Produces an executable.
3|What does an interpreter do?|Executes code line by line|Compiles everything first|Formats disks|Draws graphics|E.g. Python's interpreter.
2|Which file extension is commonly used for compressed archives?|.zip|.exe|.doc|.png|ZIP compression.

# Operating Systems
1|Which of these is an operating system?|Linux|Python|HTML|Chrome|Linux is an OS kernel.
2|Which company makes Windows?|Microsoft|Apple|Google|IBM|First released in 1985.
2|Which OS is made by Apple for Mac computers?|macOS|Windows|Android|Ubuntu|Formerly OS X.
2|Android is based on which kernel?|Linux|Windows NT|Unix BSD|DOS|Android uses the Linux kernel.
2|What is a GUI?|Graphical User Interface|General Utility Instruction|Global User Internet|Graphic Unit Integration|Windows, icons, menus, pointer.
3|What is the core part of an OS that manages resources?|Kernel|Shell|Desktop|BIOS|It sits between hardware and programs.
2|What is multitasking?|Running several programs at once|Using two monitors|Typing fast|Copying files|The OS shares CPU time.
3|What is virtual memory?|Using disk space as extra RAM|Cloud storage|A VR headset|Cache memory|Paging moves data between RAM and disk.
2|What is a file system?|How data is organised on storage|A filing cabinet|A network|A browser|E.g. NTFS, ext4, APFS.
3|Which command-line shell is common on Linux?|Bash|PowerPoint|Excel|Paint|Bourne Again SHell.
2|What is "booting"?|Starting up a computer|Shutting down|Installing a game|Printing|Loading the OS.
3|Which Linux command lists files in a directory?|ls|cd|rm|cp|"cd" changes directory.
2|What is a "process" in an OS?|A running program|A file|A cable|A web page|Each has its own memory.

# Networking
2|What does LAN stand for?|Local Area Network|Large Access Network|Long Area Node|Linked Access Node|Network in a small area.
2|What does WAN stand for?|Wide Area Network|Wireless Access Network|Web Area Node|World Access Network|Covers large distances.
2|What device forwards data between networks?|Router|Monitor|Keyboard|Scanner|Routes packets.
2|What is an IP address?|A numeric label identifying a device on a network|A password|An email|A website name|E.g. 192.168.1.1.
3|Which protocol reliably delivers data in order?|TCP|UDP|IP|HTTP|Transmission Control Protocol.
3|Which port is standard for HTTPS?|443|80|21|25|HTTP uses 80.
2|What does a modem do?|Converts signals for internet connection|Prints documents|Cools the computer|Stores files|Modulator-demodulator.
2|What does a switch do on a LAN?|Connects devices and forwards frames|Provides power|Stores web pages|Encrypts data|Works within a local network.
3|What does DHCP do?|Automatically assigns IP addresses|Translates names|Encrypts traffic|Blocks viruses|Dynamic Host Configuration Protocol.
2|What does Ethernet use to connect devices?|Cables|Radio only|Satellites|Bluetooth|Wired networking standard.
2|What is Bluetooth used for?|Short-range wireless connections|Long-distance internet|Power supply|Printing only|E.g. headphones.
3|How many layers does the OSI model have?|7|4|5|9|Physical to Application.
2|What is a "ping"?|A test of whether a host is reachable|A virus|An email|A type of cable|Uses ICMP echo.

# Databases
2|What does SQL stand for?|Structured Query Language|Simple Question Language|System Query Logic|Sequential Query List|Used for relational databases.
2|In a database table, what is a row also called?|Record|Field|Key|Index|Each row is one record.
2|In a database table, what is a column also called?|Field (attribute)|Record|Row|File|Describes one property.
2|What is a primary key?|A unique identifier for each record|The first column always|A password|A backup|No two rows share it.
3|What is a foreign key?|A field linking to another table's primary key|A key from another country|An encryption key|A deleted key|Creates relationships.
2|Which SQL command retrieves data?|SELECT|INSERT|DELETE|UPDATE|SELECT … FROM …
2|Which SQL command adds new rows?|INSERT|SELECT|DROP|ALTER|INSERT INTO …
3|Which SQL clause filters rows?|WHERE|ORDER BY|GROUP BY|FROM|WHERE age > 18.
3|What does DBMS stand for?|Database Management System|Data Binary Memory System|Disk Based Main Storage|Digital Backup Management Service|E.g. MySQL, PostgreSQL.
2|Which SQL command removes rows?|DELETE|REMOVE|ERASE|CUT|DELETE FROM … WHERE …
3|What is normalisation in databases?|Organising tables to reduce redundancy|Making data bigger|Encrypting data|Backing up data|Normal forms 1NF, 2NF, 3NF…
2|Which SQL clause sorts results?|ORDER BY|SORT|GROUP BY|ARRANGE|ORDER BY name ASC.
3|What is a "NoSQL" database?|A non-relational database|A database with no data|A SQL error|A spreadsheet|E.g. document or key-value stores.

# Programming Fundamentals
1|What is a bug?|An error in a program|A fast program|A virus only|A keyboard|Debugging removes bugs.
2|What data type stores true/false?|Boolean|Integer|String|Float|Named after George Boole.
2|What data type stores text?|String|Integer|Boolean|Float|A sequence of characters.
2|What is a loop?|Code that repeats|A type of variable|An error|A comment|for, while…
2|What is an array?|An ordered collection of elements|A single number|A function|A loop|Indexed from 0 in many languages.
2|What does an "if" statement do?|Makes a decision based on a condition|Repeats code|Defines a class|Ends a program|Conditional execution.
3|What is recursion?|A function calling itself|A loop that never ends|A type of variable|A syntax error|Needs a base case.
2|What is a comment in code?|Text ignored by the computer to explain code|An error message|User feedback|A function|E.g. // or #.
3|What does "OOP" stand for?|Object-Oriented Programming|Open Online Program|Ordered Operation Process|Output Of Program|Classes and objects.
2|What is a function's "return value"?|The result it gives back|Its name|An error|Its parameters|Returned to the caller.
3|What is the time complexity of binary search?|O(log n)|O(n)|O(n²)|O(1)|It halves the search space each step.
2|What does "syntax" mean?|The rules for writing code correctly|The speed of code|The output|A type of loop|Like grammar for code.
3|What is a "stack" data structure?|Last in, first out|First in, first out|Random access|Sorted tree|Like a stack of plates.

# Computer Architecture
2|What does ALU stand for?|Arithmetic Logic Unit|Advanced Logic Unit|Automatic Load Unit|Array Logic Utility|Performs calculations.
3|Who described the stored-program computer architecture in 1945?|John von Neumann|Alan Turing|Charles Babbage|Claude Shannon|The von Neumann architecture.
2|What does the control unit do?|Directs the operation of the processor|Stores files|Displays images|Supplies power|Fetches and decodes instructions.
3|What is the "fetch-decode-execute" cycle?|How a CPU processes instructions|A printer process|A boot sequence|A network protocol|The instruction cycle.
2|What is a register?|A tiny, fast storage inside the CPU|A cash machine|A file|A web form|Holds data being processed.
2|What does "64-bit" processor mean?|It processes 64-bit words|It has 64 cores|It runs at 64 GHz|It has 64 GB RAM|Word size.
3|What is a "core" in a CPU?|An independent processing unit|A cooling fan|A memory chip|A power pin|Multi-core CPUs run tasks in parallel.
2|What is a bus in computer architecture?|A pathway that carries data between components|A vehicle|A cable to a printer only|A type of memory|Data, address and control buses.
3|What does RISC stand for?|Reduced Instruction Set Computer|Rapid Integrated System Chip|Random Instruction Set Code|Registered Intel System Core|Simpler instructions, e.g. ARM.
3|What is pipelining in CPUs?|Overlapping instruction stages|Water cooling|Connecting monitors|Network routing|Improves throughput.
2|Which memory is non-volatile and read-only?|ROM|RAM|Cache|Registers|Read-Only Memory.
3|What is the memory hierarchy from fastest to slowest?|Registers, cache, RAM, disk|Disk, RAM, cache, registers|RAM, registers, disk, cache|Cache, disk, RAM, registers|Faster memory is smaller and costlier.
2|What is a motherboard's chipset responsible for?|Managing data flow between CPU and other components|Displaying graphics only|Cooling|Storing files|It's the communication hub.

# Keyboard Shortcuts
1|Which shortcut copies selected text on Windows?|Ctrl + C|Ctrl + V|Ctrl + X|Ctrl + Z|C for copy.
1|Which shortcut pastes on Windows?|Ctrl + V|Ctrl + C|Ctrl + P|Ctrl + A|Paste.
1|Which shortcut undoes the last action?|Ctrl + Z|Ctrl + Y|Ctrl + U|Ctrl + X|Undo.
2|Which shortcut selects all?|Ctrl + A|Ctrl + S|Ctrl + E|Ctrl + L|Select all.
2|Which shortcut saves a document?|Ctrl + S|Ctrl + V|Ctrl + D|Ctrl + Q|Save.
2|Which shortcut cuts selected text?|Ctrl + X|Ctrl + C|Ctrl + K|Ctrl + T|Cut.
2|Which shortcut prints?|Ctrl + P|Ctrl + R|Ctrl + O|Ctrl + I|Print.
2|Which shortcut opens Find in most apps?|Ctrl + F|Ctrl + H|Ctrl + G|Ctrl + J|Find.
2|What does Alt + Tab do on Windows?|Switches between open windows|Closes a window|Opens the menu|Takes a screenshot|Task switching.
3|What does Ctrl + Shift + Esc open on Windows?|Task Manager|Settings|File Explorer|Control Panel|Directly opens Task Manager.
2|On macOS, which key replaces Ctrl for most shortcuts?|Command (⌘)|Option|Fn|Shift|E.g. ⌘ + C to copy.
3|What does Windows key + L do?|Locks the computer|Logs off permanently|Opens Linux|Launches a browser|Quick lock.
2|Which shortcut redoes an action in most Windows apps?|Ctrl + Y|Ctrl + Z|Ctrl + R|Ctrl + W|Redo.
`;

export const COMPUTER = parseBank(RAW, 'comp');
