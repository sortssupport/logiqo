import { parseBank } from '../bank';

const RAW = `
# Ancient History
1|Which civilisation built the pyramids of Giza?|Ancient Egyptians|Mesopotamians|Romans|Aztecs|The Great Pyramid was built for Pharaoh Khufu around 2560 BCE.
2|The Indus Valley city with the "Great Bath" is?|Mohenjo-daro|Harappa|Lothal|Kalibangan|The Great Bath is at Mohenjo-daro.
2|Which river was central to ancient Mesopotamia along with the Euphrates?|Tigris|Nile|Indus|Jordan|Mesopotamia means "land between rivers".
2|Who wrote the earliest known law code, carved on a stone stele?|Hammurabi|Solon|Draco|Ashoka|Babylonian king, around 1754 BCE.
1|Where were the first Olympic Games held in 776 BCE?|Olympia, Greece|Athens|Rome|Sparta|At the sanctuary of Zeus in Olympia.
3|Who was the teacher of Alexander the Great?|Aristotle|Plato|Socrates|Pythagoras|Aristotle tutored him from about 343 BCE.
2|Which empire was ruled by Cyrus the Great?|Achaemenid Persian Empire|Roman Empire|Maurya Empire|Han Empire|He founded it around 550 BCE.
2|The Great Wall of China was first unified under which emperor?|Qin Shi Huang|Kublai Khan|Emperor Wu|Hongwu|First emperor of unified China (221 BCE).
3|What writing system did the Sumerians develop?|Cuneiform|Hieroglyphs|Sanskrit|Linear B|Wedge-shaped marks on clay tablets.
2|Julius Caesar was assassinated in which year?|44 BCE|27 BCE|14 CE|100 BCE|On the Ides of March.
3|Which Greek city-state was famous for its military society?|Sparta|Athens|Corinth|Thebes|Spartan boys trained from age seven.
2|The Rosetta Stone helped decipher which script?|Egyptian hieroglyphs|Cuneiform|Mayan glyphs|Linear A|Champollion deciphered it in 1822.
3|Which Indian grammarian wrote the Ashtadhyayi?|Panini|Kalidasa|Kautilya|Aryabhata|A foundational Sanskrit grammar.
2|Who wrote the Arthashastra, a treatise on statecraft?|Kautilya (Chanakya)|Kalidasa|Banabhatta|Megasthenes|Associated with the Maurya court.
1|Which ancient wonder was in Babylon?|Hanging Gardens|Colossus|Lighthouse|Great Pyramid|Its existence is still debated.
3|Which Indian mathematician-astronomer wrote the Aryabhatiya (499 CE)?|Aryabhata|Brahmagupta|Bhaskara|Varahamihira|He proposed Earth's rotation.
2|Which Roman city was buried by Vesuvius in 79 CE?|Pompeii|Ostia|Carthage|Ravenna|Herculaneum was also buried.

# Medieval History
2|In which year did the Norman Conquest of England begin?|1066|1215|1100|966|Battle of Hastings.
2|Which plague devastated Europe in the 1340s–50s?|The Black Death|Spanish flu|Smallpox|Cholera|It killed perhaps a third of Europe.
3|Who founded the Delhi Sultanate's Slave (Mamluk) dynasty?|Qutb-ud-din Aibak|Iltutmish|Alauddin Khalji|Balban|He began building the Qutb Minar.
2|Who founded the Mughal Empire in India?|Babur|Akbar|Humayun|Sher Shah Suri|After the First Battle of Panipat (1526).
2|Which Mughal emperor started the syncretic Din-i Ilahi?|Akbar|Jahangir|Aurangzeb|Shah Jahan|Akbar promoted religious dialogue.
3|Which empire had its capital at Vijayanagara (Hampi)?|Vijayanagara Empire|Chola Empire|Bahmani Sultanate|Pala Empire|Flourished 14th–16th centuries.
2|Which Chola king sent a naval expedition to South-East Asia?|Rajendra Chola I|Rajaraja Chola I|Karikala|Kulottunga|Around 1025 CE.
2|Who was the Mongol leader who founded the empire in 1206?|Genghis Khan|Kublai Khan|Timur|Ögedei|Born Temüjin.
3|Which Venetian traveller described the court of Kublai Khan?|Marco Polo|Ibn Battuta|Vasco da Gama|Niccolò Conti|His travels date from 1271–1295.
2|Which document limited the English king's power in 1215?|Magna Carta|Bill of Rights|Domesday Book|Petition of Right|Sealed by King John.
3|Which Moroccan traveller visited India under Muhammad bin Tughlaq?|Ibn Battuta|Al-Biruni|Marco Polo|Fa Xian|He served as a judge in Delhi.
2|Who built the Qutb Minar's first storey?|Qutb-ud-din Aibak|Iltutmish|Akbar|Firoz Shah Tughlaq|Iltutmish completed more storeys.
2|The Crusades were wars mainly over which city?|Jerusalem|Rome|Constantinople|Cairo|Fought from 1096 to 1291.
3|Which Byzantine city fell to the Ottomans in 1453?|Constantinople|Antioch|Nicaea|Thessalonica|Now Istanbul.
2|Who compiled the "Ain-i-Akbari"?|Abul Fazl|Birbal|Tansen|Badauni|Part of the Akbarnama.
3|Who was the founder of Sikhism?|Guru Nanak|Guru Gobind Singh|Guru Arjan|Guru Tegh Bahadur|Born 1469.
2|Which Mughal ruler built the Red Fort in Delhi?|Shah Jahan|Akbar|Babur|Aurangzeb|Completed in 1648.

# Modern History
2|The French Revolution began in which year?|1789|1776|1799|1815|Storming of the Bastille.
2|World War I began in which year?|1914|1939|1905|1918|After the assassination of Archduke Franz Ferdinand.
2|World War II ended in which year?|1945|1944|1946|1950|Victory in Europe and in the Pacific.
2|The United Nations was founded in which year?|1945|1919|1950|1939|The UN Charter came into force on 24 October 1945.
3|Which treaty created the European Economic Community in 1957?|Treaty of Rome|Treaty of Paris|Maastricht Treaty|Lisbon Treaty|A forerunner of the EU.
2|The Berlin Wall fell in which year?|1989|1991|1961|1985|9 November 1989.
2|The Soviet Union dissolved in which year?|1991|1989|1993|1985|December 1991.
2|The American Civil War ended in which year?|1865|1861|1776|1898|Confederate surrender at Appomattox.
3|The Industrial Revolution began in which country?|Great Britain|Germany|USA|France|In the 18th century.
2|India's First War of Independence (Revolt) took place in which year?|1857|1947|1905|1885|Also called the Revolt of 1857.
2|The Indian National Congress was founded in which year?|1885|1857|1905|1920|In Bombay.
3|The Jallianwala Bagh massacre took place in which city?|Amritsar|Lahore|Delhi|Lucknow|On 13 April 1919.
2|Which movement did Gandhi launch in 1942?|Quit India Movement|Non-Cooperation|Civil Disobedience|Khilafat|"Do or die".
3|The partition of Bengal was announced in which year?|1905|1911|1947|1919|By Lord Curzon; reversed in 1911.
2|Who was the first Governor-General of independent India?|Lord Mountbatten|C. Rajagopalachari|Lord Wavell|Lord Irwin|Rajagopalachari was the first Indian Governor-General.
2|Which event started the Great Depression?|The 1929 Wall Street Crash|World War I|The Dust Bowl only|Russian Revolution|October 1929.
3|Which revolution brought the Bolsheviks to power in 1917?|October Revolution|February Revolution|1905 Revolution|Cultural Revolution|Led by Lenin.

# World History
2|Who was the first President of the United States?|George Washington|John Adams|Thomas Jefferson|Benjamin Franklin|In office 1789–1797.
2|Which explorer led the first circumnavigation of the globe (completed 1522)?|Ferdinand Magellan's expedition|Christopher Columbus|James Cook|Francis Drake|Magellan died en route; Elcano completed it.
2|The Renaissance began in which country?|Italy|France|England|Netherlands|Florence in the 14th century.
3|Who led Haiti's revolution against French rule?|Toussaint Louverture|Simón Bolívar|José de San Martín|Miguel Hidalgo|Haiti became independent in 1804.
2|Which leader is called the "Liberator" of much of South America?|Simón Bolívar|Che Guevara|Fidel Castro|Pedro I|He freed several countries from Spanish rule.
2|Apartheid was a system of segregation in which country?|South Africa|USA|Zimbabwe|Namibia only|Officially 1948–1994.
3|Which Chinese leader founded the People's Republic in 1949?|Mao Zedong|Sun Yat-sen|Chiang Kai-shek|Deng Xiaoping|Proclaimed on 1 October 1949.
2|The Meiji Restoration modernised which country?|Japan|China|Korea|Thailand|Beginning in 1868.
2|Which wall divided East and West Berlin?|The Berlin Wall|Hadrian's Wall|The Iron Wall|The Great Wall|Built in 1961.
3|Which empire was the largest contiguous land empire in history?|Mongol Empire|British Empire|Roman Empire|Russian Empire|At its peak in the 13th century.
1|Which ship carried Pilgrims to America in 1620?|Mayflower|Titanic|Santa María|Endeavour|They landed at Plymouth.
2|Which country was first to grant women the national vote (1893)?|New Zealand|UK|USA|Finland|New Zealand, 1893.
3|What was the name of the US programme that landed humans on the Moon?|Apollo|Gemini|Mercury|Artemis|Apollo 11 landed in 1969.
2|Who was the first woman to fly solo across the Atlantic?|Amelia Earhart|Valentina Tereshkova|Bessie Coleman|Amy Johnson|In 1932.
2|The Cuban Missile Crisis happened in which year?|1962|1959|1969|1953|13 days in October 1962.
3|Which emperor was crowned in 800 CE as Emperor of the Romans?|Charlemagne|Otto I|Constantine|Justinian|Crowned by Pope Leo III.
2|Who wrote the Declaration of Independence (main author)?|Thomas Jefferson|George Washington|Benjamin Franklin|John Adams|Adopted on 4 July 1776.

# Indian History
2|India became independent on which date?|15 August 1947|26 January 1950|2 October 1947|15 August 1950|Celebrated as Independence Day.
2|India became a Republic on which date?|26 January 1950|15 August 1947|26 November 1949|30 January 1948|The Constitution came into effect.
2|Who was the first President of India?|Dr Rajendra Prasad|S. Radhakrishnan|Zakir Husain|V. V. Giri|Served 1950–1962.
2|Who is known as the chief architect of the Indian Constitution?|Dr B. R. Ambedkar|Jawaharlal Nehru|Rajendra Prasad|Sardar Patel|Chair of the Drafting Committee.
3|The Battle of Panipat in 1761 was fought between the Marathas and whom?|Ahmad Shah Abdali|Babur|Nadir Shah|The British|Third Battle of Panipat.
2|Which Maratha ruler founded the Maratha kingdom?|Shivaji|Bajirao I|Shahu|Sambhaji|Crowned in 1674.
3|The Dandi March was a protest against which tax?|Salt tax|Land tax|Income tax|Tea tax|March–April 1930.
2|Who gave the slogan "Give me blood, and I will give you freedom"?|Subhas Chandra Bose|Bhagat Singh|Bal Gangadhar Tilak|Lala Lajpat Rai|Leader of the Indian National Army.
2|Who said "Swaraj is my birthright and I shall have it"?|Bal Gangadhar Tilak|Gandhi|Gokhale|Nehru|"Lokmanya" Tilak.
3|In which year was the Non-Cooperation Movement launched?|1920|1930|1942|1915|Called off after Chauri Chaura (1922).
2|Which emperor of the Maurya dynasty spread Buddhism widely?|Ashoka|Chandragupta|Bindusara|Brihadratha|After the Kalinga war (c. 261 BCE).
3|Which Gupta ruler is called the "Napoleon of India"?|Samudragupta|Chandragupta II|Skandagupta|Kumaragupta|Coined by historian V. A. Smith.
2|Which queen fought the British in 1857 from Jhansi?|Rani Lakshmibai|Rani Durgavati|Ahilyabai Holkar|Begum Hazrat Mahal|She died in battle in 1858.
2|Who founded the Indian National Army's women's regiment named after the Rani of Jhansi?|Subhas Chandra Bose|Gandhi|Nehru|Sardar Patel|Led by Lakshmi Sahgal.
3|The Simon Commission (1928) was boycotted because it had no what?|Indian members|British members|Women|Muslim members|Hence "Simon, go back".
2|Who was the last Mughal emperor?|Bahadur Shah Zafar|Aurangzeb|Shah Alam II|Akbar II|Exiled to Rangoon after 1857.
3|Who founded the Brahmo Samaj?|Raja Ram Mohan Roy|Swami Dayanand|Swami Vivekananda|Ishwar Chandra Vidyasagar|In 1828.

# Personalities
2|Who is called the "Father of the Nation" in India?|Mahatma Gandhi|Nehru|Patel|Bose|Gandhi led non-violent resistance.
2|Who was the first Prime Minister of India?|Jawaharlal Nehru|Lal Bahadur Shastri|Indira Gandhi|Morarji Desai|From 1947 to 1964.
2|Who led the US during the Civil War?|Abraham Lincoln|George Washington|Ulysses Grant|Andrew Johnson|16th President.
2|Who was the South African leader jailed for 27 years before becoming president?|Nelson Mandela|Desmond Tutu|Steve Biko|Thabo Mbeki|President 1994–1999.
2|Who led the US civil rights movement and gave the "I Have a Dream" speech?|Martin Luther King Jr.|Malcolm X|Rosa Parks|Frederick Douglass|Delivered in 1963.
3|Who was the French military leader crowned Emperor in 1804?|Napoleon Bonaparte|Louis XIV|Charles de Gaulle|Louis XVI|Defeated at Waterloo in 1815.
2|Who was the British monarch for most of the 19th century?|Queen Victoria|Elizabeth I|George III|Edward VII|Reigned 1837–1901.
2|Who is known as the "Lady with the Lamp"?|Florence Nightingale|Mother Teresa|Clara Barton|Mary Seacole|Nursing pioneer in the Crimean War.
3|Who was the first woman to win two Nobel Prizes?|Marie Curie|Dorothy Hodgkin|Irène Joliot-Curie|Ada Lovelace|Physics 1903, Chemistry 1911.
2|Which Indian monk spoke at the 1893 Parliament of Religions in Chicago?|Swami Vivekananda|Ramakrishna|Dayanand Saraswati|Sri Aurobindo|"Sisters and brothers of America".
2|Who was the first Indian woman to go to space?|Kalpana Chawla|Sunita Williams|Rakesh Sharma|Tessy Thomas|Aboard Columbia in 1997.
3|Who was the first Indian citizen to travel to space (1984)?|Rakesh Sharma|Kalpana Chawla|Ravish Malhotra|Vikram Sarabhai|Aboard Soyuz T-11.
2|Who was Mother Teresa?|A nun who founded the Missionaries of Charity|A queen|A scientist|An explorer|Nobel Peace Prize 1979.
3|Who was the first Chancellor of the German Empire (1871)?|Otto von Bismarck|Kaiser Wilhelm II|Konrad Adenauer|Friedrich Ebert|The "Iron Chancellor".
2|Which leader led India's freedom struggle with "Satyagraha"?|Mahatma Gandhi|Bhagat Singh|Netaji Bose|Tilak|Truth-force, non-violent resistance.
3|Which Mughal emperor introduced the mansabdari system of ranks?|Akbar|Babur|Shah Jahan|Jahangir|Akbar organised officials into numbered ranks.
2|Who founded Microsoft with Paul Allen?|Bill Gates|Steve Jobs|Larry Page|Mark Zuckerberg|Founded in 1975.
`;

export const HISTORY = parseBank(RAW, 'hist');
