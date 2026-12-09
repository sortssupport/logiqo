import { parseBank } from '../bank';

const RAW = `
# Genres
1|What genre features cowboys, sheriffs and the American frontier?|Western|Film noir|Musical|Science fiction|Westerns were hugely popular from the 1930s to the 1960s.
1|What genre tells real-life stories with real footage?|Documentary|Fantasy|Thriller|Animation|Documentaries record reality.
1|Which genre is designed mainly to scare the audience?|Horror|Comedy|Romance|Musical|Horror aims to frighten.
2|What is a "biopic"?|A film about a real person's life|A film about biology|A short animated film|A nature documentary|Biographical picture.
2|Which genre is known for shadowy visuals, cynical detectives and femmes fatales?|Film noir|Musical|Western|Slapstick|Classic noir peaked in the 1940s–50s.
2|What is a "rom-com"?|Romantic comedy|Roman comedy|Robot comedy|Romantic composition|Love story plus humour.
2|What are "spaghetti westerns"?|Westerns made by Italian filmmakers|Cooking films|American musicals|Westerns about food|Sergio Leone is the best-known director.
2|"Wuxia" films are associated with which country's martial arts tradition?|China|Japan|Korea|Thailand|Chivalrous martial heroes.
2|Godzilla belongs to which Japanese genre of giant monster films?|Kaiju|Anime|Jidaigeki|Tokusatsu only|Kaiju means "strange beast".
2|What is a "mockumentary"?|A fictional film presented as a documentary|A documentary about mocking|A silent comedy|A film without actors|E.g. "This Is Spinal Tap".
1|Which genre uses drawn, modelled or computer-generated images instead of live action?|Animation|Documentary|Noir|Western|Animation brings images to life frame by frame.
2|Which genre features characters who break into song as part of the story?|Musical|Thriller|Noir|Mockumentary|Musicals integrate songs into the plot.
3|A "masala film" in Indian cinema mixes what?|Several genres such as action, comedy, romance and drama|Only cooking scenes|Only songs|Only action|Named after a spice mix.
2|Which genre involves space travel, future technology or aliens?|Science fiction|Fantasy|Western|Period drama|Sci-fi explores scientific possibilities.
2|What is a "period piece"?|A film set in an earlier historical era|A short film|A film about a school period|A horror film|Also called a costume drama.

# Famous Films
1|Which 1997 film about a doomed ocean liner won 11 Academy Awards?|Titanic|Avatar|The Abyss|Poseidon|Directed by James Cameron.
1|Which 1939 film follows Dorothy along the yellow brick road?|The Wizard of Oz|Alice in Wonderland|Peter Pan|Gone with the Wind|Based on L. Frank Baum's book.
2|Which 1995 film was the first feature-length film made entirely with computer animation?|Toy Story|Shrek|A Bug's Life|Antz|Made by Pixar.
2|Which 1993 Steven Spielberg film brought dinosaurs back to life?|Jurassic Park|The Land Before Time|King Kong|Godzilla|Based on Michael Crichton's novel.
2|Which 1977 film began the "Star Wars" saga?|Star Wars (A New Hope)|The Empire Strikes Back|Return of the Jedi|The Phantom Menace|Written and directed by George Lucas.
2|Which 1972 crime film features the Corleone family?|The Godfather|Goodfellas|Scarface|The Untouchables|Directed by Francis Ford Coppola.
2|Which 1942 film is set in a nightclub in wartime Morocco?|Casablanca|Citizen Kane|The Maltese Falcon|Notorious|Starring Humphrey Bogart.
2|Which 1975 film about a great white shark is often called the first summer blockbuster?|Jaws|The Deep|Orca|Piranha|Directed by Steven Spielberg.
2|Which 1999 film features Neo and "the red pill"?|The Matrix|Inception|Blade Runner|Tron|Directed by the Wachowskis.
3|Which 1941 film by Orson Welles centres on the word "Rosebud"?|Citizen Kane|Sunset Boulevard|Vertigo|Rebecca|Often voted one of the greatest films.
2|Which 1994 film has the line "Life is like a box of chocolates"?|Forrest Gump|The Shawshank Redemption|Big|Cast Away|Starring Tom Hanks.
2|Which 2010 Christopher Nolan film is about entering people's dreams?|Inception|Interstellar|Memento|Tenet|Featuring a spinning top.
3|Which 1960 Alfred Hitchcock thriller features the Bates Motel?|Psycho|Vertigo|The Birds|Rear Window|Its shower scene is famous.
2|Which 1994 Disney animated film features Simba?|The Lion King|The Jungle Book|Tarzan|Bambi|Set in the African Pride Lands.
3|Which 1968 Stanley Kubrick film features the computer HAL 9000?|2001: A Space Odyssey|A Clockwork Orange|Dr. Strangelove|The Shining|Co-written with Arthur C. Clarke.

# Directors
2|Who is known as the "Master of Suspense"?|Alfred Hitchcock|Stanley Kubrick|Orson Welles|Fritz Lang|Director of Psycho and Vertigo.
2|Who directed "Jaws", "E.T." and "Jurassic Park"?|Steven Spielberg|George Lucas|James Cameron|Ridley Scott|A leading blockbuster director.
2|Who directed "Titanic" (1997) and "Avatar" (2009)?|James Cameron|Peter Jackson|Michael Bay|Ron Howard|Both broke box-office records.
2|Who directed "The Lord of the Rings" trilogy?|Peter Jackson|Guillermo del Toro|Sam Raimi|Chris Columbus|Filmed in New Zealand.
3|Who directed "Seven Samurai" (1954)?|Akira Kurosawa|Yasujirō Ozu|Kenji Mizoguchi|Takeshi Kitano|A hugely influential Japanese filmmaker.
2|Which director co-founded Studio Ghibli and made "Spirited Away"?|Hayao Miyazaki|Isao Takahata|Makoto Shinkai|Satoshi Kon|Spirited Away won the Oscar for Best Animated Feature.
2|Who directed "The Dark Knight" (2008)?|Christopher Nolan|Zack Snyder|Tim Burton|Sam Mendes|The middle film of his Batman trilogy.
3|Who was the first woman to win the Academy Award for Best Director?|Kathryn Bigelow|Jane Campion|Sofia Coppola|Greta Gerwig|For "The Hurt Locker" (2009).
2|Who directed "Pulp Fiction" (1994)?|Quentin Tarantino|Martin Scorsese|Guy Ritchie|David Fincher|It won the Palme d'Or.
3|Who directed "Parasite" (2019)?|Bong Joon-ho|Park Chan-wook|Kim Ki-duk|Lee Chang-dong|A South Korean film.
2|Who directed "Taxi Driver" (1976)?|Martin Scorsese|Brian De Palma|Sidney Lumet|Coppola|Starring Robert De Niro.
3|Who directed the silent film "Metropolis" (1927)?|Fritz Lang|F. W. Murnau|Sergei Eisenstein|Charlie Chaplin|A German science-fiction classic.
2|Who directed "Slumdog Millionaire" (2008)?|Danny Boyle|Mira Nair|Richard Attenborough|Ang Lee|It won eight Oscars.
2|Who directed "Life of Pi" (2012)?|Ang Lee|Danny Boyle|Shekhar Kapur|M. Night Shyamalan|He won Best Director for it.
3|Who directed and starred in "The Great Dictator" (1940)?|Charlie Chaplin|Buster Keaton|Orson Welles|Harold Lloyd|A satire of Hitler.

# Actors
2|Which comic actor created the character "the Tramp"?|Charlie Chaplin|Buster Keaton|Harold Lloyd|Laurel|Introduced in 1914.
3|Which actress won a record four Academy Awards for Best Actress?|Katharine Hepburn|Meryl Streep|Bette Davis|Ingrid Bergman|Her wins span 1933–1981.
3|Which actor won a record three Academy Awards for Best Actor?|Daniel Day-Lewis|Jack Nicholson|Marlon Brando|Tom Hanks|For My Left Foot, There Will Be Blood and Lincoln.
2|Which actor won back-to-back Best Actor Oscars for "Philadelphia" and "Forrest Gump"?|Tom Hanks|Al Pacino|Denzel Washington|Kevin Costner|1993 and 1994.
2|Which actor played the first James Bond in the Eon film series ("Dr. No", 1962)?|Sean Connery|Roger Moore|Pierce Brosnan|David Niven|Connery starred in six official Eon Bond films.
2|Which martial artist starred in "Enter the Dragon" (1973)?|Bruce Lee|Jackie Chan|Jet Li|Chuck Norris|Released shortly after his death.
3|Who won a posthumous Oscar for playing the Joker in "The Dark Knight"?|Heath Ledger|Jack Nicholson|Joaquin Phoenix|Jared Leto|He died in January 2008.
3|Who was the first Black actor to win the Academy Award for Best Actor?|Sidney Poitier|Denzel Washington|James Earl Jones|Morgan Freeman|For "Lilies of the Field" (1963).
2|Which actress starred as Holly Golightly in "Breakfast at Tiffany's"?|Audrey Hepburn|Marilyn Monroe|Grace Kelly|Elizabeth Taylor|Released in 1961.
2|Which Indian actor is nicknamed "Shahenshah" and the "angry young man" of the 1970s?|Amitabh Bachchan|Rajesh Khanna|Dharmendra|Vinod Khanna|Breakthrough in "Zanjeer" (1973).
2|Which Indian actor was known as the "Tragedy King"?|Dilip Kumar|Raj Kapoor|Dev Anand|Guru Dutt|For intense dramatic roles.
3|Which actor starred as Superman in the 1978 film?|Christopher Reeve|Henry Cavill|Brandon Routh|George Reeves|Directed by Richard Donner.
2|Which Tamil superstar starred in "Baasha" and "Enthiran"?|Rajinikanth|Kamal Haasan|Vijay|Ajith Kumar|Famous for his style.
3|Who played Mahatma Gandhi in the 1982 film "Gandhi"?|Ben Kingsley|Naseeruddin Shah|Om Puri|Anthony Hopkins|He won the Best Actor Oscar.
2|Who played Dracula in the 1931 Universal film?|Bela Lugosi|Boris Karloff|Christopher Lee|Lon Chaney|An iconic horror role.

# Film History
2|Which brothers held one of the first public film screenings, in Paris in 1895?|Lumière brothers|Wright brothers|Warner brothers|Grimm brothers|Auguste and Louis Lumière.
2|Which 1927 film is known as the first feature-length "talkie"?|The Jazz Singer|Metropolis|Wings|The Birth of a Nation|It had synchronised dialogue and songs.
2|In which year were the first Academy Awards presented?|1929|1919|1939|1949|Held in Hollywood in May 1929.
3|Which film won the first Academy Award for Best Picture (then "Outstanding Picture")?|Wings|Sunrise|The Jazz Singer|Metropolis|A 1927 WWI aviation film.
2|Which 1902 French film shows a rocket landing in the Moon's eye?|A Trip to the Moon|Metropolis|Nosferatu|The Great Train Robbery|By Georges Méliès.
2|What was Disney's first full-length animated feature (1937)?|Snow White and the Seven Dwarfs|Pinocchio|Fantasia|Bambi|A huge success.
2|Which film festival, first held in 1932, is the oldest still running?|Venice Film Festival|Cannes Film Festival|Berlin Film Festival|Sundance|Part of the Venice Biennale.
3|In which year was the first Cannes Film Festival held?|1946|1932|1956|1960|Its top prize is the Palme d'Or.
2|What did the Hollywood sign originally say when built in 1923?|Hollywoodland|Hollywood City|Hollywood Studios|Holly Woods|It advertised a housing development.
2|What were films without recorded dialogue called?|Silent films|Talkies|Shorts|Newsreels|Text cards showed dialogue.
3|Which colour process became famous through films like "The Wizard of Oz"?|Technicolor|Kodachrome|Eastmancolor|Cinerama|Three-strip Technicolor.
2|What is the golden Oscar statuette officially called?|Academy Award of Merit|The Golden Globe|The Palme d'Or|The Golden Bear|Nicknamed "Oscar".
3|What is the top prize at the Berlin International Film Festival?|Golden Bear|Golden Lion|Palme d'Or|Silver Shell|The Golden Lion is Venice's top prize.
2|What top prize does the Cannes Film Festival award?|Palme d'Or|Golden Lion|Golden Bear|Oscar|"Golden Palm".
3|Which 1915 American silent film is notorious for glorifying the Ku Klux Klan despite technical innovations?|The Birth of a Nation|Intolerance|The General|Nosferatu|Directed by D. W. Griffith.

# International Cinema
2|Which South Korean film was the first non-English-language film to win Best Picture?|Parasite|Oldboy|Train to Busan|Burning|It won in 2020.
2|"Amélie" (2001) is a film from which country?|France|Italy|Belgium|Canada|Directed by Jean-Pierre Jeunet.
2|"Crouching Tiger, Hidden Dragon" (2000) is a martial arts film directed by whom?|Ang Lee|Zhang Yimou|John Woo|Wong Kar-wai|It won Best Foreign Language Film.
3|"Bicycle Thieves" (1948) is a classic of which film movement?|Italian neorealism|French New Wave|German Expressionism|Soviet montage|Directed by Vittorio De Sica.
3|Which French director made "The 400 Blows" (1959)?|François Truffaut|Jean-Luc Godard|Jean Renoir|Agnès Varda|A key French New Wave film.
2|"Pan's Labyrinth" (2006) was directed by which Mexican filmmaker?|Guillermo del Toro|Alfonso Cuarón|Alejandro G. Iñárritu|Robert Rodriguez|A dark fantasy set in Spain.
2|"Spirited Away" was made in which country?|Japan|China|South Korea|USA|By Studio Ghibli.
3|"City of God" (2002) is set in the favelas of which city?|Rio de Janeiro|São Paulo|Buenos Aires|Lima|A Brazilian crime film.
3|"La Dolce Vita" (1960) was directed by whom?|Federico Fellini|Michelangelo Antonioni|Roberto Rossellini|Luchino Visconti|Famous for the Trevi Fountain scene.
2|"Run Lola Run" (1998) is a film from which country?|Germany|Austria|Switzerland|Netherlands|Directed by Tom Tykwer.
3|"Rashomon" (1950) by Kurosawa is famous for telling one event how?|From several contradictory viewpoints|In reverse|Without dialogue|In one shot|The "Rashomon effect".
2|Which country's film industry is nicknamed "Nollywood"?|Nigeria|New Zealand|Norway|Nepal|One of the world's largest by output.
3|"Cinema Paradiso" (1988) is a film from which country?|Italy|Spain|France|Greece|Directed by Giuseppe Tornatore.
2|"Oldboy" (2003) is a thriller from which country?|South Korea|Japan|China|Taiwan|Directed by Park Chan-wook.
3|German Expressionist horror "Nosferatu" (1922) was directed by whom?|F. W. Murnau|Fritz Lang|Robert Wiene|G. W. Pabst|An unauthorised Dracula adaptation.

# Indian Cinema
2|Which 1913 film is regarded as India's first full-length feature film?|Raja Harishchandra|Alam Ara|Kisan Kanya|Pundalik|Made by Dadasaheb Phalke.
2|Which was India's first sound film (talkie), released in 1931?|Alam Ara|Raja Harishchandra|Devdas|Sant Tukaram|Directed by Ardeshir Irani.
2|Who directed "Pather Panchali" (1955)?|Satyajit Ray|Ritwik Ghatak|Mrinal Sen|Bimal Roy|The first film of the Apu Trilogy.
2|What is India's highest award in cinema?|Dadasaheb Phalke Award|Filmfare Award|Padma Shri|National Film Award for Best Film|Named after the father of Indian cinema.
3|Which was India's first film nominated for the Oscar for Best Foreign Language Film?|Mother India|Lagaan|Salaam Bombay!|Pather Panchali|Nominated in 1958.
2|Who directed "Sholay" (1975)?|Ramesh Sippy|Yash Chopra|Manmohan Desai|Prakash Mehra|A landmark "curry western".
3|Who was the first Indian to win an Academy Award?|Bhanu Athaiya|Satyajit Ray|A. R. Rahman|Resul Pookutty|For costume design on "Gandhi" (1982).
2|Which composer won two Oscars for "Slumdog Millionaire"?|A. R. Rahman|Ilaiyaraaja|Shankar Mahadevan|R. D. Burman|Score and song ("Jai Ho").
2|Which song from "RRR" won the Oscar for Best Original Song?|Naatu Naatu|Jai Ho|Chaiyya Chaiyya|Jai Ho Re|Composed by M. M. Keeravani.
2|Who directed "Baahubali" and "RRR"?|S. S. Rajamouli|Mani Ratnam|Shankar|Sanjay Leela Bhansali|A Telugu filmmaker.
3|Which 1960 epic directed by K. Asif starred Prithviraj Kapoor and Madhubala?|Mughal-e-Azam|Pakeezah|Anarkali|Taj Mahal|Famous for "Pyar Kiya To Darna Kya".
2|What is the Hindi film industry based in Mumbai popularly called?|Bollywood|Tollywood|Kollywood|Mollywood|A blend of Bombay and Hollywood.
2|The Tamil film industry is often nicknamed what?|Kollywood|Tollywood|Sandalwood|Mollywood|From Kodambakkam in Chennai.
3|Which Indian filmmaker received an Honorary Academy Award in 1992?|Satyajit Ray|Raj Kapoor|Guru Dutt|Shyam Benegal|For lifetime achievement.
2|Which film starring Aamir Khan about a cricket match against the British was Oscar-nominated?|Lagaan|Dangal|Taare Zameen Par|Swades|Nominated in 2002.
`;

export const MOVIES = parseBank(RAW, 'mov');

export const MOVIE_ICONS: Record<string, string> = {
  Genres: '🎭',
  'Famous Films': '🎬',
  Directors: '🎥',
  Actors: '⭐',
  'Film History': '🎞️',
  'International Cinema': '🌍',
  'Indian Cinema': '🪔',
};
