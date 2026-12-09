import { parseBank } from '../bank';

const RAW = `
# Tenses
1|Choose the correct form: She ___ to school every day.|goes|go|going|gone|Simple present, third person singular takes -s/-es.
1|Choose the correct form: Yesterday, I ___ a movie.|watched|watch|watching|will watch|"Yesterday" signals the simple past.
1|Choose the correct form: They ___ football right now.|are playing|play|played|plays|"Right now" signals the present continuous.
2|Choose the correct form: I ___ my homework already.|have finished|finished|am finishing|finish|"Already" with a result now uses the present perfect.
2|Choose the correct form: By next year, she ___ her degree.|will have completed|completes|completed|has completed|Future perfect for an action finished before a future time.
2|Choose the correct form: When I arrived, the train ___.|had left|has left|leaves|is leaving|Past perfect for the earlier of two past actions.
2|Choose the correct form: He ___ here since 2015.|has lived|lives|is living|lived|Present perfect with "since" + a point in time.
2|Choose the correct form: Look! It ___.|is raining|rains|rained|has rain|Present continuous for something happening now.
2|Choose the correct form: I ___ TV when the phone rang.|was watching|watched|am watching|watch|Past continuous for the interrupted action.
3|Choose the correct form: She ___ for three hours before she took a break.|had been working|has been working|was worked|is working|Past perfect continuous for duration before a past moment.
1|Choose the correct form: Tomorrow we ___ the museum.|will visit|visited|visit|have visited|Simple future for a plan or prediction.
2|Choose the correct form: Water ___ at 100 °C.|boils|is boiling|boiled|will boiling|Simple present for general truths.
2|Choose the correct form: I ___ to Paris twice.|have been|went|am going|go|Present perfect for life experience.
3|Choose the correct form: This time tomorrow, I ___ on the beach.|will be lying|will lie|lie|am lain|Future continuous for an action in progress at a future time.
2|Choose the correct form: She ___ English for five years now.|has been studying|studies|studied|is studied|Present perfect continuous with "for … now".
1|What is the past tense of "go"?|went|goed|gone|going|"Go" is irregular: go – went – gone.
2|What is the past participle of "write"?|written|wrote|writed|writing|write – wrote – written.

# Articles
1|Choose the correct article: I saw ___ elephant at the zoo.|an|a|the|no article|"An" before a vowel sound.
1|Choose the correct article: She is ___ honest person.|an|a|the|no article|"Honest" starts with a vowel sound (silent h).
1|Choose the correct article: He wants to be ___ engineer.|an|a|the|no article|"Engineer" begins with a vowel sound.
2|Choose the correct article: ___ sun rises in the east.|The|A|An|No article|"The" for unique things.
2|Choose the correct article: She is ___ university student.|a|an|the|no article|"University" begins with a "yoo" consonant sound.
2|Choose the correct article: I need ___ hour to finish.|an|a|the|no article|"Hour" has a silent h.
2|Choose the correct article: ___ Ganga is a sacred river.|The|A|An|No article|Rivers take "the".
2|Choose the correct article: He plays ___ guitar beautifully.|the|a|an|no article|"The" with musical instruments.
2|Choose the correct article: She speaks ___ French fluently.|no article|the|a|an|No article before languages used alone.
3|Choose the correct article: ___ Mount Everest is the highest peak.|No article|The|A|An|Single mountains usually take no article.
2|Choose the correct article: I bought ___ umbrella yesterday.|an|a|the|no article|Vowel sound "um".
2|Choose the correct article: This is ___ best book I have read.|the|a|an|no article|Superlatives take "the".
3|Choose the correct article: He was ___ one-eyed man.|a|an|the|no article|"One" starts with a "w" sound.
2|Choose the correct article: ___ Himalayas are in Asia.|The|A|An|No article|Mountain ranges take "the".
1|Choose the correct article: I have ___ cat and a dog.|a|an|the|no article|"Cat" starts with a consonant sound.
3|Choose the correct article: She went to ___ bed early.|no article|the|a|an|"Go to bed" for its purpose takes no article.
2|Choose the correct article: ___ rich should help the poor.|The|A|An|No article|"The" + adjective for a group of people.

# Prepositions
1|Choose the preposition: The book is ___ the table.|on|in|at|with|"On" for surfaces.
1|Choose the preposition: I was born ___ 2010.|in|on|at|by|"In" for years.
1|Choose the preposition: The meeting is ___ Monday.|on|in|at|by|"On" for days.
1|Choose the preposition: Let's meet ___ 5 o'clock.|at|on|in|by|"At" for clock times.
2|Choose the preposition: She is good ___ painting.|at|in|on|for|"Good at" + skill.
2|Choose the preposition: He is afraid ___ dogs.|of|from|with|by|"Afraid of".
2|Choose the preposition: I have lived here ___ ten years.|for|since|from|by|"For" + duration.
2|Choose the preposition: I have lived here ___ 2015.|since|for|from|at|"Since" + starting point.
2|Choose the preposition: The cat jumped ___ the wall.|over|on|at|in|Movement across the top.
2|Choose the preposition: She is interested ___ music.|in|on|at|for|"Interested in".
3|Choose the preposition: He insisted ___ paying the bill.|on|in|at|for|"Insist on".
2|Choose the preposition: The train arrived ___ the station.|at|to|in|on|"Arrive at" a specific point.
3|Choose the preposition: She was accused ___ theft.|of|for|with|about|"Accused of".
2|Choose the preposition: We walked ___ the park.|through|between|among|over|Moving inside from one side to the other.
2|Choose the preposition: Divide the sweets ___ the two children.|between|among|with|within|"Between" for two.
2|Choose the preposition: Divide the sweets ___ the five children.|among|between|with|in|"Among" for more than two.
3|Choose the preposition: He has been ill ___ last week.|since|for|from|by|"Since" + a point in time.

# Pronouns
1|Choose the pronoun: ___ is my best friend. (Riya)|She|Her|Hers|Herself|Subject pronoun.
1|Choose the pronoun: Give the book to ___.|me|I|mine|myself|Object pronoun after a preposition.
2|Choose the pronoun: This bag is ___.|mine|my|me|I|Possessive pronoun standing alone.
2|Choose the pronoun: They hurt ___ while playing.|themselves|them|their|theirs|Reflexive pronoun.
2|Choose the pronoun: Between you and ___, this is a secret.|me|I|myself|mine|Object case after "between".
2|Choose the pronoun: ___ of these pens is yours?|Which|Who|Whom|Whose|"Which" for a choice among things.
2|Choose the pronoun: The boy ___ won the prize is my cousin.|who|whom|which|whose|"Who" as the subject of the clause.
3|Choose the pronoun: The man ___ I met yesterday is a doctor.|whom|who|which|whose|"Whom" as the object of "met".
2|Choose the pronoun: That is the girl ___ bag was stolen.|whose|who|whom|which|"Whose" shows possession.
2|Choose the pronoun: Everyone must bring ___ own lunch.|their|his|its|our|Singular "their" is standard for mixed groups.
2|Choose the pronoun: She and ___ went to the market.|I|me|myself|mine|Subject case.
3|Choose the pronoun: It was ___ who called you.|she|her|hers|herself|Formal: subject complement after "to be".
2|Choose the pronoun: The dog wagged ___ tail.|its|it's|his|their|"Its" is possessive; "it's" = it is.
1|Choose the pronoun: We love ___ teacher.|our|us|ours|we|Possessive determiner.
2|Choose the pronoun: Neither of the boys did ___ homework.|his|their|them|her|Traditional singular agreement with "neither".
3|Choose the pronoun: I did it ___ (without help).|myself|me|mine|my|Emphatic reflexive.
2|Choose the pronoun: Who is there? It's ___.|me|mine|myself|my|In everyday English, "It's me" is standard.

# Adjectives
1|Which word is an adjective? "The tall boy runs."|tall|boy|runs|the|It describes the boy.
1|Choose the correct form: This box is ___ than that one.|heavier|heavy|heaviest|more heavy|Comparative of "heavy".
2|Choose the correct form: She is the ___ student in class.|cleverest|cleverer|most clever than|more clever|Superlative.
2|Choose the correct form: This is ___ film I have ever seen.|the worst|the baddest|the most bad|worse|Bad – worse – worst.
2|Choose the correct form: My house is ___ than yours.|better|gooder|more good|best|Good – better – best.
2|Choose the correct form: He is ___ intelligent than his brother.|more|most|much|very|Longer adjectives use "more".
2|Choose the correct order: a ___ dress|beautiful long red silk|red long beautiful silk|silk red long beautiful|long silk beautiful red|Opinion, size, colour, material.
2|Choose the correct form: I have ___ money left.|little|few|many|a few|"Little" with uncountable nouns.
2|Choose the correct form: There are ___ apples in the basket.|a few|a little|much|less|"A few" with countable plurals.
3|Choose the correct form: He is the ___ of the two brothers.|elder|eldest|older than|oldest|Comparing two, use the comparative.
2|What type of adjective is "this" in "this book"?|Demonstrative|Possessive|Quantitative|Interrogative|It points out.
2|Choose the correct form: Mount Everest is ___ mountain in the world.|the highest|the higher|highest|more high|Superlative with "the".
3|Choose the correct form: Of the two plans, this is the ___.|better|best|good|most good|Two items → comparative.
2|Choose the correct form: She is as ___ as her mother.|tall|taller|tallest|more tall|"As … as" uses the base form.
2|Which word is an adjective? "She sang a lovely song."|lovely|sang|song|she|"Lovely" ends in -ly but describes the song.
1|What is the opposite of "ancient"?|modern|old|aged|antique|Antonym.
3|Choose the correct form: This road is ___ than that one.|less busy|lesser busy|least busy|busy less|"Less" + adjective for the comparative of inferiority.

# Adverbs
1|Which word is an adverb? "She runs quickly."|quickly|runs|she|none|It describes how she runs.
2|Choose the correct form: He speaks English ___.|well|good|goodly|better than|"Well" is the adverb of "good".
2|Choose the correct form: She sings ___.|beautifully|beautiful|beauty|beautify|Adverb modifies the verb.
2|Choose the adverb of frequency: I ___ drink coffee in the morning.|usually|quick|happy|careful|Adverbs of frequency: always, usually, often…
2|Choose the correct position: She ___ late for work.|is never|never is|is late never|late is never|Frequency adverbs follow "be".
2|Choose the correct form: He drives ___ than his brother.|more carefully|carefuller|most carefully|more careful|Comparative adverb.
2|Which word is an adverb of place? "Come here."|here|come|none|both|"Here" tells where.
3|Choose the correct form: She ___ finished her work.|has just|just has|has justly|justly has|"Just" goes between the auxiliary and main verb.
2|Choose the correct form: The test was ___ difficult.|very|much|many|more|"Very" modifies adjectives.
2|Choose the correct form: He worked ___ to pass the exam.|hard|hardly|hardest|harder than|"Hardly" means almost not.
3|What does "hardly" mean in "I could hardly see"?|Almost not|Very much|With effort|Quickly|"Hardly" = barely.
2|Which is an adverb of time? "I will call you tomorrow."|tomorrow|call|will|you|It tells when.
2|Choose the correct form: She arrived ___.|early|earlily|earliest of|earlier than|"Early" is both adjective and adverb.
3|Choose the correct form: ___ had I left when it started to rain.|Hardly|Hard|Hardest|Harder|Inversion after "hardly".
2|Choose the correct form: He is ___ tall to reach the shelf.|too|so|very|much|"Too" + adjective + to-infinitive.
1|Which word is an adverb? "They talked loudly."|loudly|talked|they|none|Describes how they talked.
3|Choose the correct form: She was ___ tired that she fell asleep.|so|too|such|very|"So … that" shows result.

# Active & Passive Voice
2|Change to passive: "The cat chased the mouse."|The mouse was chased by the cat.|The mouse chased the cat.|The mouse is chased by the cat.|The cat was chased by the mouse.|Past simple → was/were + past participle.
2|Change to passive: "She writes a letter."|A letter is written by her.|A letter was written by her.|A letter is wrote by her.|She is written a letter.|Present simple → is/are + past participle.
2|Change to passive: "They are building a house."|A house is being built by them.|A house is built by them.|A house was being built by them.|A house has been built by them.|Present continuous → is being + past participle.
3|Change to passive: "He has completed the task."|The task has been completed by him.|The task was completed by him.|The task has completed by him.|The task is completed by him.|Present perfect → has been + past participle.
3|Change to passive: "They will announce the results."|The results will be announced by them.|The results would be announced.|The results are announced by them.|The results will announced by them.|Future → will be + past participle.
2|Which sentence is in the passive voice?|The window was broken.|She broke the window.|He is breaking the window.|They break windows.|Subject receives the action.
2|Which sentence is in the active voice?|The chef cooked the meal.|The meal was cooked.|The meal is being cooked.|The meal had been cooked.|Subject performs the action.
3|Change to active: "The song was sung by Asha."|Asha sang the song.|Asha sings the song.|Asha has sung the song.|The song sang Asha.|Past passive → past active.
3|Change to passive: "Who wrote this book?"|By whom was this book written?|Who was written this book?|This book wrote by whom?|Whom wrote this book?|Questions with "who" → "by whom".
2|Change to passive: "Open the door."|Let the door be opened.|The door opened.|The door is open.|Open the door be.|Imperatives use "let … be".
3|Change to passive: "She had finished the work."|The work had been finished by her.|The work was finished by her.|The work has been finished by her.|The work had finished by her.|Past perfect → had been + past participle.
2|Change to passive: "People speak English worldwide."|English is spoken worldwide.|English was spoken worldwide.|English speaks worldwide.|English is speaking worldwide.|Generic agent "people" can be dropped.
3|Change to passive: "You must obey the rules."|The rules must be obeyed.|The rules must obeyed.|The rules must be obey.|The rules are must obeyed.|Modal + be + past participle.
2|Change to passive: "The teacher praised the students."|The students were praised by the teacher.|The students was praised by the teacher.|The students praised the teacher.|The students are praised by the teacher.|Plural subject → "were".
3|Change to passive: "They were repairing the road."|The road was being repaired.|The road was repaired.|The road is being repaired.|The road had been repaired.|Past continuous → was being + past participle.
2|In passive voice, which verb form follows "be"?|Past participle|Present participle|Base form|Infinitive with "to"|E.g. "is eaten".
3|Change to passive: "Someone has stolen my bike."|My bike has been stolen.|My bike was stolen by someone.|My bike has stolen.|My bike is stolen by someone.|Drop vague agents like "someone".

# Direct & Indirect Speech
2|Change to indirect: He said, "I am tired."|He said that he was tired.|He said that I am tired.|He said that he is tired.|He says that he was tired.|Present → past; pronoun shifts.
2|Change to indirect: She said, "I will come."|She said that she would come.|She said that she will come.|She says she would come.|She said that I will come.|Will → would.
3|Change to indirect: He said, "I have finished."|He said that he had finished.|He said that he has finished.|He said that he finished.|He said he have finished.|Present perfect → past perfect.
2|Change to indirect: She said to me, "Close the door."|She told me to close the door.|She said me to close the door.|She told me close the door.|She told that close the door.|Commands → told + object + to-infinitive.
3|Change to indirect: He asked, "Where do you live?"|He asked where I lived.|He asked where do I live.|He asked where did I live.|He asked me where do you live.|Questions become statements in reported speech.
3|Change to indirect: She asked, "Are you hungry?"|She asked if I was hungry.|She asked am I hungry.|She asked was I hungry?|She asked that I was hungry.|Yes/no questions use "if/whether".
2|Change to indirect: He said, "I like tea."|He said that he liked tea.|He said that he likes tea.|He said that I liked tea.|He told that he liked tea.|Present simple → past simple.
3|Change to indirect: She said, "I was reading."|She said that she had been reading.|She said that she was read.|She said that she is reading.|She said that she reads.|Past continuous → past perfect continuous.
2|Change to indirect: He said, "Please help me."|He requested me to help him.|He ordered me help him.|He said please help him.|He requested that help me.|Requests → requested + to-infinitive.
3|Change to indirect: She said, "I can swim."|She said that she could swim.|She said that she can swam.|She said she could swam.|She said that I could swim.|Can → could.
2|Which word usually replaces "today" in indirect speech?|that day|this day|today|yesterday|Time words shift back.
2|Which word usually replaces "tomorrow" in indirect speech?|the next day|tomorrow|yesterday|the previous day|Time words shift back.
3|Change to indirect: He said, "I met her yesterday."|He said that he had met her the previous day.|He said that he met her yesterday.|He said he has met her yesterday.|He said that he meets her the day before.|Past → past perfect; yesterday → the previous day.
3|Change to indirect: The teacher said, "The Earth is round."|The teacher said that the Earth is round.|The teacher said that the Earth was round.|The teacher said the Earth had been round.|The teacher told the Earth is round.|Universal truths keep the present tense.
2|Change to indirect: He said, "Don't shout."|He told me not to shout.|He told me don't shout.|He said me not shout.|He told to not shouting.|Negative commands → not to + verb.
3|Change to indirect: She said, "What a beautiful day!"|She exclaimed that it was a beautiful day.|She said what a beautiful day.|She asked if it was a beautiful day.|She ordered a beautiful day.|Exclamations → exclaimed that…
2|Which word replaces "here" in indirect speech?|there|here|where|this|Place words shift.

# Sentence Correction
2|Choose the correct sentence.|She doesn't like apples.|She don't like apples.|She not like apples.|She doesn't likes apples.|Does + base verb.
2|Choose the correct sentence.|Each of the students has a book.|Each of the students have a book.|Each of the student has a book.|Each students has a book.|"Each" is singular.
2|Choose the correct sentence.|Neither John nor his friends were there.|Neither John nor his friends was there.|Neither John or his friends were there.|Neither John nor his friends is there.|The verb agrees with the nearer subject.
2|Choose the correct sentence.|I have been waiting for an hour.|I am waiting since an hour.|I have been waiting since an hour.|I wait for an hour.|Use "for" with duration in the perfect continuous.
3|Choose the correct sentence.|Hardly had he arrived when it began to rain.|Hardly he had arrived when it began to rain.|Hardly had he arrived than it began to rain.|Hardly did he arrived when it rained.|Hardly … when, with inversion.
2|Choose the correct sentence.|The news is good.|The news are good.|The news were good.|The newses is good.|"News" is uncountable and singular.
2|Choose the correct sentence.|He is one of the best players who have played.|He is one of the best player who has played.|He is one of best players who have played.|He is one of the best players which have played.|"One of the" + plural noun; "who" refers to the plural players.
2|Choose the correct sentence.|I prefer tea to coffee.|I prefer tea than coffee.|I prefer tea over to coffee.|I am prefer tea to coffee.|"Prefer A to B".
2|Choose the correct sentence.|She and I are friends.|Her and me are friends.|Me and her are friends.|She and me are friends.|Subject pronouns.
3|Choose the correct sentence.|Scarcely had we started when the bell rang.|Scarcely we had started when the bell rang.|Scarcely had we started than the bell rang.|Scarcely we started when the bell rang.|Scarcely … when.
2|Choose the correct sentence.|The furniture is new.|The furnitures are new.|The furniture are new.|A furnitures is new.|"Furniture" is uncountable.
2|Choose the correct sentence.|Mathematics is my favourite subject.|Mathematics are my favourite subject.|Mathematic is my favourite subject.|The mathematics are my favourite subjects.|Subjects ending in -ics take singular verbs.
2|Choose the correct sentence.|If I were you, I would apologise.|If I was you, I will apologise.|If I am you, I would apologise.|If I were you, I will apologise.|Subjunctive "were" in hypotheticals.
3|Choose the correct sentence.|No sooner had she left than he arrived.|No sooner had she left when he arrived.|No sooner she left than he arrived.|No sooner did she left than he arrived.|No sooner … than.
2|Choose the correct sentence.|He gave me some useful information.|He gave me some useful informations.|He gave me an useful information.|He gave me a useful informations.|"Information" is uncountable.
2|Choose the correct sentence.|I look forward to meeting you.|I look forward to meet you.|I look forward for meeting you.|I looking forward to meet you.|"To" here is a preposition → -ing.
3|Choose the correct sentence.|The number of students has increased.|The number of students have increased.|A number of students has increased.|The numbers of student has increased.|"The number" is singular; "a number of" is plural.
`;

export const GRAMMAR = parseBank(RAW, 'gram');
