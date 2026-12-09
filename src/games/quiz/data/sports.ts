import { parseBank } from '../bank';

const RAW = `
# Cricket
1|How many players are in a cricket team on the field?|11|10|12|9|Eleven per side.
1|How many balls are in a standard over?|6|5|8|4|Six legal deliveries.
2|How long is a cricket pitch?|22 yards|20 yards|24 yards|25 yards|About 20.12 m.
2|What is a score of zero by a batter called?|A duck|A love|A nil|A blank|Out without scoring.
2|What does LBW stand for?|Leg before wicket|Long ball wide|Left behind wicket|Late bat wide|A mode of dismissal.
2|Which country won the first men's Cricket World Cup in 1975?|West Indies|Australia|England|India|Beat Australia in the final.
2|Who captained India to the 1983 World Cup win?|Kapil Dev|Sunil Gavaskar|Mohinder Amarnath|Ravi Shastri|India beat the West Indies at Lord's.
2|Who captained India to the 2011 World Cup win?|M. S. Dhoni|Sachin Tendulkar|Virat Kohli|Sourav Ganguly|India beat Sri Lanka in Mumbai.
3|Who was the first batter to score 100 international centuries?|Sachin Tendulkar|Ricky Ponting|Brian Lara|Jacques Kallis|Reached in 2012.
2|How many runs is a ball hit over the boundary without bouncing?|6|4|5|8|A six.
2|How many stumps are in one wicket?|3|2|4|5|Three stumps topped by two bails.
3|Which famous cricket ground is called the "Home of Cricket"?|Lord's|The Oval|Eden Gardens|MCG|In London.
3|Which Australian batter had a Test average of 99.94?|Don Bradman|Steve Waugh|Ricky Ponting|Greg Chappell|He needed 4 runs in his last innings.
2|The "Ashes" is a Test series between England and which country?|Australia|India|New Zealand|South Africa|Since 1882–83.

# Football
1|How many players does a football (soccer) team have on the field?|11|10|9|12|Including the goalkeeper.
2|How long is a standard professional football match (excluding stoppage)?|90 minutes|80 minutes|60 minutes|100 minutes|Two halves of 45 minutes.
2|Which country won the men's FIFA World Cup in 1958, 1962, 1970, 1994 and 2002?|Brazil|Germany|Italy|Argentina|Brazil won all five of those tournaments.
2|In which year was the first FIFA World Cup held?|1930|1950|1924|1938|In Uruguay.
2|Which country hosted and won the first World Cup?|Uruguay|Brazil|Argentina|Italy|1930.
2|What is it called when a player scores three goals in a match?|Hat-trick|Treble|Brace|Triple|A brace is two.
2|What card does a referee show to send a player off?|Red|Yellow|Green|Blue|Two yellows also mean a red.
3|Which Brazilian is the only player to win three World Cups?|Pelé|Ronaldo|Garrincha|Zico|1958, 1962, 1970.
2|What is the governing body of world football?|FIFA|UEFA|IOC|ICC|Founded in 1904.
2|How far is a penalty spot from the goal line?|11 metres (12 yards)|9 metres|16 metres|20 metres|12 yards.
3|Which Argentine player scored the "Hand of God" goal in 1986?|Diego Maradona|Lionel Messi|Gabriel Batistuta|Mario Kempes|Against England.
1|Which player usually can handle the ball in football?|Goalkeeper|Striker|Defender|Winger|Only inside their own penalty area.
2|How many substitutes per match were traditionally allowed before 2020 in most competitions?|3|5|2|4|Rules later allowed five.

# Basketball
1|How many players per team are on a basketball court?|5|6|7|4|Five a side.
2|Who invented basketball in 1891?|James Naismith|Michael Jordan|Walter Camp|Abner Doubleday|At a YMCA in Massachusetts.
2|How many points is a free throw worth?|1|2|3|0|Each made free throw is one point.
2|How high is a regulation basketball hoop?|10 feet (3.05 m)|9 feet|12 feet|8 feet|Rim height is 10 ft.
2|What is it called when a player moves without dribbling?|Travelling|Fouling|Double dribble|Goaltending|A violation.
3|How many minutes is an NBA game (regulation)?|48|40|60|36|Four 12-minute quarters.
3|How many minutes is a FIBA game (regulation)?|40|48|60|32|Four 10-minute quarters.
2|What is a shot from beyond the arc worth?|3 points|2 points|4 points|1 point|The three-pointer.
2|What is it called when a player jumps and pushes the ball down through the hoop?|Slam dunk|Layup|Jump shot|Hook shot|A dunk.
3|Which famous player wore number 23 for the Chicago Bulls?|Michael Jordan|LeBron James|Kobe Bryant|Magic Johnson|Six NBA titles with the Bulls.
2|Basketball has been an Olympic sport since which year?|1936|1896|1960|1992|Berlin Games.
2|What is the shot clock in the NBA?|24 seconds|30 seconds|35 seconds|20 seconds|Introduced in 1954.
3|What is a "triple-double"?|Double figures in three stat categories|Three dunks|Three fouls|Scoring 222 points|E.g., points, rebounds, assists.

# Tennis
1|What is a score of zero in tennis?|Love|Nil|Duck|Zero|"Love".
2|Which tennis tournament is played on grass in London?|Wimbledon|US Open|French Open|Australian Open|The oldest Grand Slam (1877).
2|The French Open is played on which surface?|Clay|Grass|Hard court|Carpet|At Roland Garros.
2|How many Grand Slam tournaments are there each year?|4|3|5|6|Australian, French, Wimbledon, US.
2|What comes after 15 and 30 in a tennis game score?|40|45|50|35|15, 30, 40, game.
2|What is the score called when both players have 40?|Deuce|Advantage|Tie|Let|Then two clear points are needed.
3|What is a serve that the receiver cannot touch called?|Ace|Let|Volley|Smash|An ace.
3|Which player won a record number of French Open singles titles (14)?|Rafael Nadal|Roger Federer|Novak Djokovic|Björn Borg|The "King of Clay".
2|What is it called when the serve touches the net and lands in?|Let|Fault|Ace|Deuce|The serve is replayed.
2|How many sets must a man win in a Grand Slam singles match?|3|2|4|5|Best of five.
3|What is a "Golden Slam"?|All four majors plus Olympic gold in one year|Winning without losing a set|Four majors in a career|Winning Wimbledon five times|Steffi Graf achieved it in 1988.
2|What is a shot hit before the ball bounces called?|Volley|Lob|Drop shot|Slice|Usually at the net.
2|The US Open is played on which surface?|Hard court|Clay|Grass|Carpet|At Flushing Meadows.

# Badminton
1|What is hit in badminton?|A shuttlecock|A ball|A puck|A disc|Also called a birdie.
2|A badminton game is played to how many points?|21|11|15|25|Rally scoring, win by 2 (max 30).
2|Badminton became an Olympic sport in which year?|1992|1988|1972|2000|Barcelona Games.
2|The modern game is named after Badminton House in which country?|England|India|China|Denmark|Developed from the Indian game "poona".
2|How many players per side in doubles?|2|1|3|4|Two.
3|Which Indian won Olympic silver in badminton in 2016?|P. V. Sindhu|Saina Nehwal|Jwala Gutta|Ashwini Ponnappa|At Rio 2016.
3|Which Indian won India's first Olympic badminton medal (bronze, 2012)?|Saina Nehwal|P. V. Sindhu|Pullela Gopichand|Prakash Padukone|At London 2012.
2|Who won the All England Championship in 2001 and later became India's chief coach?|Pullela Gopichand|Prakash Padukone|Kidambi Srikanth|Chetan Anand|He won the All England in 2001.
3|Who was the first Indian to win the All England Open (1980)?|Prakash Padukone|Pullela Gopichand|Syed Modi|Saina Nehwal|In 1980.
2|What is the maximum points a game can reach in badminton?|30|25|21|29|At 29–29, the next point wins.
2|Shuttlecocks are traditionally made with feathers from which bird?|Goose or duck|Chicken|Peacock|Ostrich|16 feathers.
3|Which trophy is the men's world team championship in badminton?|Thomas Cup|Uber Cup|Sudirman Cup|Davis Cup|Uber Cup is the women's equivalent.
2|What is a powerful downward shot in badminton called?|Smash|Drop|Clear|Drive|The fastest shot in racket sports.

# Olympics
1|How many rings are on the Olympic flag?|5|4|6|7|Five interlocking rings.
2|The first modern Olympics were held in 1896 in which city?|Athens|Paris|London|Rome|Revived by Pierre de Coubertin.
2|Who founded the modern Olympic Games?|Pierre de Coubertin|Avery Brundage|Juan Antonio Samaranch|Jesse Owens|He founded the IOC in 1894.
2|How often are the Summer Olympics held?|Every 4 years|Every 2 years|Every 3 years|Every 5 years|Tokyo 2020 was delayed to 2021.
3|Which athlete won four gold medals at the 1936 Berlin Olympics?|Jesse Owens|Carl Lewis|Paavo Nurmi|Emil Zátopek|100 m, 200 m, long jump, relay.
3|Which swimmer won 23 Olympic gold medals between 2004 and 2016?|Michael Phelps|Usain Bolt|Larisa Latynina|Carl Lewis|Swimming, 2004–2016.
2|What is the Olympic motto (originally)?|Citius, Altius, Fortius|Veni, Vidi, Vici|Carpe Diem|E Pluribus Unum|Faster, Higher, Stronger.
3|Who won India's first individual Olympic gold medal (2008)?|Abhinav Bindra|Neeraj Chopra|Rajyavardhan Rathore|Leander Paes|10 m air rifle in Beijing.
3|Which Indian won Olympic gold in javelin at Tokyo 2020?|Neeraj Chopra|Abhinav Bindra|Milkha Singh|Bajrang Punia|India's first athletics gold.
2|What is lit at the opening ceremony of the Olympics?|The Olympic cauldron|A lighthouse|Fireworks only|A torch tower|The flame is lit in Olympia, Greece.
2|Which city has hosted the Summer Olympics three times (1908, 1948, 2012)?|London|Paris|Los Angeles|Athens|London.
3|In which year did women first compete in the modern Olympics?|1900|1896|1920|1928|At Paris 1900.
2|Which colour ring is NOT on the Olympic flag: blue, yellow, purple, green?|Purple|Blue|Yellow|Green|Blue, yellow, black, green, red.

# Athletics
2|How long is a marathon?|42.195 km|40 km|26 km|50 km|26.2 miles.
2|Which Jamaican sprinter ran 100 m in a world-record 9.58 s in 2009?|Usain Bolt|Yohan Blake|Asafa Powell|Tyson Gay|Set in Berlin.
2|How many hurdles in a 110 m hurdles race?|10|8|12|9|Ten hurdles.
2|How many events are in a decathlon?|10|7|5|12|Heptathlon has seven.
3|What did Roger Bannister first do in 1954?|Ran a mile in under four minutes|Won Olympic gold|Ran a marathon in 2 hours|Set the 100 m record|3:59.4.
2|In a relay race, what is passed between runners?|Baton|Torch|Flag|Ball|The baton.
3|Which Indian athlete was known as the "Flying Sikh"?|Milkha Singh|P. T. Usha|Neeraj Chopra|Hima Das|400 m runner.
3|Which Indian sprinter was called the "Payyoli Express"?|P. T. Usha|Anju Bobby George|Dutee Chand|Hima Das|Fourth in 1984 Olympic 400 m hurdles.
2|How many laps of a standard 400 m track make 1,500 m?|3.75|4|3|5|1500 ÷ 400.
2|In which event do athletes use a long flexible pole?|Pole vault|High jump|Long jump|Triple jump|To clear a high bar.
2|What are the three phases of the triple jump?|Hop, step and jump|Run, skip, jump|Jump, jump, jump|Hop, hop, leap|Hop, step, jump.
3|How heavy is the men's shot put?|7.26 kg|5 kg|10 kg|4 kg|16 lb.
2|Which race has athletes jumping barriers and a water pit?|Steeplechase|Hurdles|Cross-country|Marathon|Usually 3,000 m.

# Sports History
2|Which sport did James Naismith invent?|Basketball|Volleyball|Netball|Handball|In 1891.
3|Volleyball was invented in 1895 by whom?|William G. Morgan|James Naismith|Walter Camp|Abner Doubleday|Originally called "mintonette".
2|Where did the game of chess originate (as chaturanga)?|India|China|Persia|Egypt|Around the 6th century CE.
2|Which sport originated in ancient India and features raids and holding breath?|Kabaddi|Kho kho|Gilli-danda|Mallakhamb|Played in teams of seven.
3|Which country invented the sport of rugby (Rugby School)?|England|Scotland|Wales|New Zealand|Rugby School, early 1800s.
2|Which tennis tournament began in 1877?|Wimbledon|US Open|French Open|Australian Open|The first Championships.
3|The Tour de France was first held in which year?|1903|1923|1896|1950|Cycling's greatest race.
2|Which sport did the Marquess of Queensberry rules standardise?|Boxing|Wrestling|Fencing|Horse racing|Published in 1867.
3|Golf originated in which country?|Scotland|England|Netherlands|USA|St Andrews is the "Home of Golf".
2|In which country did judo originate?|Japan|China|Korea|Thailand|Founded by Kano Jigoro in 1882.
2|The Cricket World Cup was first held in which year?|1975|1983|1971|1987|In England.
2|Which country invented ice hockey in its modern form?|Canada|USA|Russia|Sweden|First organised indoor game in Montreal, 1875.
3|In which year did India win its first Olympic hockey gold?|1928|1932|1936|1948|At Amsterdam.
`;

export const SPORTS = parseBank(RAW, 'spt');
