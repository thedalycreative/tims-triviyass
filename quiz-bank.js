// Tim's Trivi-yass question bank.
// Every question lists the RIGHT answer first; makeQuizQuestions shuffles the answers for each game.
// To add a question, copy a line in the right topic and keep the right answer first.
const q = (category, question, answers, explanation) => ({ category, question, answers, correct: 0, explanation });

export const categoryGroups = [
  { name: 'Pop & party mix', categories: [
    { name: 'Pop Culture', emoji: '🌟' }, { name: 'Music', emoji: '🎤' }, { name: 'Movies', emoji: '🎬' },
    { name: 'TV', emoji: '📺' }, { name: 'Australiana', emoji: '🦘' }, { name: 'Food & Drink', emoji: '🍹' },
    { name: 'General Knowledge', emoji: '🧠' }
  ] },
  { name: 'Queer culture', categories: [{ name: 'Queer Culture', emoji: '🏳️‍🌈' }, { name: 'Drag', emoji: '👑' }] },
  { name: 'Who Am I?', categories: [{ name: 'Who Am I?', emoji: '🕵️' }] },
  { name: 'Nerdy & tech', categories: [
    { name: 'Science', emoji: '🔬' }, { name: 'Tech', emoji: '🤖' }, { name: 'Gaming', emoji: '🎮' }, { name: 'Internet Culture', emoji: '📱' }
  ] },
  { name: 'Seasonal', categories: [{ name: 'Christmas', emoji: '🎄' }, { name: 'Easter', emoji: '🐣' }, { name: 'Birthdays', emoji: '🎂' }] }
];

export const questions = [
  // ── Pop Culture ──
  q('Pop Culture', 'Who played Barbie in the 2023 Barbie movie?', ['Margot Robbie', 'Emma Stone', 'Florence Pugh', 'Anne Hathaway'], 'Aussie Margot Robbie played Barbie, with Ryan Gosling as Ken.'),
  q('Pop Culture', 'Which Kardashian founded the shapewear brand Skims?', ['Kim', 'Khloé', 'Kourtney', 'Kendall'], 'Kim Kardashian co-founded Skims in 2019.'),
  q('Pop Culture', "What is the name of Beyoncé's 2024 country album?", ['Cowboy Carter', 'Renaissance', 'Lemonade', 'Yeehaw Queen'], 'Cowboy Carter won Album of the Year at the 2025 Grammys.'),
  q('Pop Culture', 'Which Disney movie features the song "Let It Go"?', ['Frozen', 'Moana', 'Tangled', 'Encanto'], 'Idina Menzel sang it as Elsa in Frozen (2013).'),
  q('Pop Culture', 'Harry Styles first found fame in which band?', ['One Direction', 'The Wanted', 'Take That', '5 Seconds of Summer'], 'One Direction formed on The X Factor UK in 2010.'),
  q('Pop Culture', '"Brat summer" in 2024 was named after an album by…', ['Charli XCX', 'Dua Lipa', 'Olivia Rodrigo', 'Billie Eilish'], "Charli XCX's album Brat came with its famous lime-green cover."),
  q('Pop Culture', 'Which prince married Meghan Markle in 2018?', ['Prince Harry', 'Prince William', 'Prince Edward', 'Prince Andrew'], 'They married at Windsor Castle in May 2018.'),
  q('Pop Culture', "What are Lady Gaga's fans called?", ['Little Monsters', 'Gaga Gang', 'Paws Up Posse', 'The Haus'], 'Gaga calls herself Mother Monster and her fans Little Monsters.'),
  q('Pop Culture', 'Which fashion event is held on the first Monday in May at a New York museum?', ['The Met Gala', 'The Costume Ball', 'Fashion Week Opening', 'The Vogue Awards'], 'The Met Gala raises money for the Metropolitan Museum of Art\'s Costume Institute.'),
  q('Pop Culture', "What was the name of Beyoncé's 2023 world tour?", ['Renaissance World Tour', 'Formation World Tour', 'On the Run Tour', 'Cowboy Carter Tour'], 'The Renaissance World Tour came with its own concert film.'),
  q('Pop Culture', 'Which singer\'s fans are known as Swifties?', ['Taylor Swift', 'Sabrina Carpenter', 'Selena Gomez', 'Katy Perry'], "Taylor's Eras Tour became the highest-grossing tour ever."),
  q('Pop Culture', 'Who is the "Material Girl"?', ['Madonna', 'Cyndi Lauper', 'Kylie Minogue', 'Paula Abdul'], 'Material Girl was a 1985 hit for Madonna.'),

  // ── Music ──
  q('Music', 'Which band recorded "Bohemian Rhapsody"?', ['Queen', 'The Beatles', 'Led Zeppelin', 'ABBA'], 'Freddie Mercury wrote it for Queen in 1975.'),
  q('Music', 'Which 1990 Madonna hit took ballroom dancing to the charts?', ['Vogue', 'Like a Prayer', 'Holiday', 'Frozen'], 'Vogue was inspired by the moves of New York ballroom culture.'),
  q('Music', 'Which ABBA song is also the title of a 2008 musical film?', ['Mamma Mia!', 'Dancing Queen', 'Waterloo', 'Fernando'], 'Mamma Mia! starred Meryl Streep and a lot of overalls.'),
  q('Music', 'Which 2023 Kylie Minogue song went viral?', ['Padam Padam', 'Can\'t Get You Out of My Head', 'Spinning Around', 'Tension'], 'Padam Padam became a 2023 club and Pride anthem.'),
  q('Music', 'Which 1998 Cher hit made Auto-Tune famous?', ['Believe', 'Strong Enough', 'If I Could Turn Back Time', 'Gypsys, Tramps & Thieves'], 'The robotic vocal effect on Believe was nicknamed "the Cher effect".'),
  q('Music', 'Which Aussie band recorded "Highway to Hell"?', ['AC/DC', 'INXS', 'Midnight Oil', 'Cold Chisel'], 'AC/DC released Highway to Hell in 1979.'),
  q('Music', "Who wrote the lyrics for most of Elton John's hits?", ['Bernie Taupin', 'Tim Rice', 'George Michael', 'Andrew Lloyd Webber'], 'Elton and Bernie Taupin have written together since 1967.'),
  q('Music', 'What does "a cappella" mean?', ['Singing without instruments', 'Singing very loudly', 'Singing in Italian', 'Singing in a church'], 'A cappella is voices only.'),
  q('Music', '"I Will Always Love You" was written and first recorded by…', ['Dolly Parton', 'Whitney Houston', 'Celine Dion', 'Shania Twain'], 'Dolly released it in 1974; Whitney\'s cover came in 1992.'),
  q('Music', 'How many Spice Girls were there?', ['5', '4', '3', '6'], 'Scary, Sporty, Baby, Ginger and Posh.'),
  q('Music', 'Which country won Eurovision in 2024?', ['Switzerland', 'Sweden', 'Croatia', 'Ukraine'], 'Nemo won for Switzerland with "The Code".'),
  q('Music', 'Which Beatle released the solo song "Imagine"?', ['John Lennon', 'Paul McCartney', 'George Harrison', 'Ringo Starr'], 'Imagine came out in 1971.'),
  q('Music', 'How many keys does a standard piano have?', ['88', '76', '96', '64'], '52 white keys and 36 black keys.'),

  // ── Movies ──
  q('Movies', 'In The Devil Wears Prada, what is the name of Meryl Streep\'s magazine editor?', ['Miranda Priestly', 'Margaret Pierce', 'Marilyn Prescott', 'Monica Pryce'], "Miranda runs the fictional fashion magazine Runway."),
  q('Movies', 'In Mean Girls, what do the Plastics wear on Wednesdays?', ['Pink', 'Black', 'Leopard print', 'Denim'], 'On Wednesdays they wear pink.'),
  q('Movies', 'Which film won Best Picture at the 2024 Oscars?', ['Oppenheimer', 'Barbie', 'Poor Things', 'Killers of the Flower Moon'], 'Oppenheimer won seven Oscars that night.'),
  q('Movies', "In the 1939 film The Wizard of Oz, what colour are Dorothy's slippers?", ['Red (ruby)', 'Silver', 'Gold', 'Emerald green'], 'They are silver in the book, but the film made them ruby red.'),
  q('Movies', 'Who played Elphaba in the 2024 film Wicked?', ['Cynthia Erivo', 'Ariana Grande', 'Idina Menzel', 'Zendaya'], 'Ariana Grande played Glinda alongside her.'),
  q('Movies', 'Which Pixar film is about a rat who dreams of being a chef?', ['Ratatouille', 'Luca', 'Coco', 'Soul'], 'Remy the rat cooks in a Paris restaurant.'),
  q('Movies', 'Which Aussie actor played the Joker in The Dark Knight?', ['Heath Ledger', 'Hugh Jackman', 'Chris Hemsworth', 'Eric Bana'], 'Heath Ledger won a posthumous Oscar for the role.'),
  q('Movies', 'Which film has Meg Ryan\'s famous diner scene?', ['When Harry Met Sally', 'Sleepless in Seattle', "You've Got Mail", 'Pretty Woman'], 'The line after the scene is "I\'ll have what she\'s having".'),
  q('Movies', 'Who directed Jaws and E.T.?', ['Steven Spielberg', 'George Lucas', 'James Cameron', 'Ridley Scott'], 'Spielberg directed Jaws (1975) and E.T. (1982).'),
  q('Movies', 'Who played Jack in Titanic (1997)?', ['Leonardo DiCaprio', 'Brad Pitt', 'Matt Damon', 'Johnny Depp'], 'Leo played Jack opposite Kate Winslet\'s Rose.'),
  q('Movies', 'Who created James Bond?', ['Ian Fleming', 'Agatha Christie', 'John le Carré', 'Roald Dahl'], 'Ian Fleming\'s first Bond novel was Casino Royale (1953).'),
  q('Movies', 'In The Sound of Music, how many von Trapp children are there?', ['7', '5', '6', '8'], 'Liesl, Friedrich, Louisa, Kurt, Brigitta, Marta and Gretl.'),

  // ── TV ──
  q('TV', 'What is the name of the coffee shop in Friends?', ['Central Perk', 'The Daily Grind', 'Java Joe\'s', 'Monk\'s Café'], 'Monk\'s Café is from Seinfeld.'),
  q('TV', "In Schitt's Creek, what is David's shop called?", ['Rose Apothecary', 'Rose Boutique', 'The General Store', 'Café Tropical'], 'Café Tropical is where Twyla works.'),
  q('TV', 'Which show features a dark mirror world called the Upside Down?', ['Stranger Things', 'Dark', 'The OA', 'Wednesday'], 'Stranger Things is set in Hawkins, Indiana.'),
  q('TV', 'Heartstopper is based on a webcomic by…', ['Alice Oseman', 'Becky Albertalli', 'Casey McQuiston', 'Adam Silvera'], 'Alice Oseman also wrote the TV scripts.'),
  q('TV', 'Which Aussie soap is set on Ramsay Street?', ['Neighbours', 'Home and Away', 'Packed to the Rafters', 'A Country Practice'], 'Home and Away is set in Summer Bay.'),
  q('TV', "What is Carrie's surname in Sex and the City?", ['Bradshaw', 'Charlotte', 'Hobbes', 'Jones'], 'Carrie Bradshaw writes a column about sex and relationships.'),
  q('TV', 'Which city do The Golden Girls live in?', ['Miami', 'Los Angeles', 'New York', 'San Diego'], 'Dorothy, Rose, Blanche and Sophia share a house in Miami.'),
  q('TV', 'In Will & Grace, what is Will\'s job?', ['Lawyer', 'Doctor', 'Architect', 'Chef'], 'Grace is an interior designer.'),
  q('TV', 'Which paper company is The Office (US) set in?', ['Dunder Mifflin', 'Wernham Hogg', 'Sabre Paper', 'Staples & Co'], 'Wernham Hogg is from the UK version.'),
  q('TV', 'Which streaming service made Squid Game?', ['Netflix', 'Disney+', 'Prime Video', 'Apple TV+'], 'Squid Game is one of Netflix\'s most-watched series ever.'),
  q('TV', 'What does TARDIS stand for in Doctor Who?', ['Time And Relative Dimension In Space', 'Time Augmented Rotating Dimensional Space', 'Travel Around Rooms Disguised In Space', 'Temporal And Rapid Distance Integrated Ship'], 'It is bigger on the inside.'),
  q('TV', "Who is the 'Mother of Dragons' in Game of Thrones?", ['Daenerys Targaryen', 'Cersei Lannister', 'Sansa Stark', 'Arya Stark'], 'She has three dragons: Drogon, Rhaegal and Viserion.'),

  // ── Australiana ──
  q('Australiana', 'What breed of dog is Bluey?', ['Blue Heeler', 'Kelpie', 'Border Collie', 'Staffy'], 'Blue Heelers are also called Australian Cattle Dogs.'),
  q('Australiana', 'Which biscuit is used for a "Tim Tam slam"?', ['Tim Tam', 'Monte Carlo', 'Iced VoVo', 'Scotch Finger'], 'Bite both ends and suck your hot drink through it, quickly.'),
  q('Australiana', 'What is a "servo"?', ['A petrol station', 'A waiter', 'A tennis serve', 'A bottle shop'], 'Short for service station.'),
  q('Australiana', 'Which of these is an egg-laying mammal?', ['Echidna', 'Wombat', 'Koala', 'Kangaroo'], 'Echidnas and platypuses are monotremes: mammals that lay eggs.'),
  q('Australiana', "Which river runs through Perth?", ['Swan River', 'Yarra River', 'Torrens River', 'Brisbane River'], 'Perth sits on the Swan River.'),
  q('Australiana', 'What does "arvo" mean?', ['Afternoon', 'Avocado', 'Arrival', 'Early morning'], '"See ya this arvo."'),
  q('Australiana', 'Which state or territory is Uluru in?', ['Northern Territory', 'South Australia', 'Western Australia', 'Queensland'], 'Uluru is in Uluṟu-Kata Tjuṯa National Park.'),
  q('Australiana', 'What is a "pash"?', ['A long kiss', 'A pasta dish', 'A passport', 'A strong wind'], 'A pash is a passionate kiss.'),
  q('Australiana', 'Which spread is made from leftover brewer\'s yeast?', ['Vegemite', 'Nutella', 'Peanut butter', 'Golden syrup'], 'Vegemite was created in Melbourne in 1922.'),
  q('Australiana', 'Which smiling marsupial is famous on Rottnest Island?', ['Quokka', 'Quoll', 'Bilby', 'Possum'], 'Quokkas are the stars of a thousand selfies.'),
  q('Australiana', 'Which state is known as the Sunshine State?', ['Queensland', 'Western Australia', 'New South Wales', 'Northern Territory'], 'Queensland car number plates used to say so.'),
  q('Australiana', 'What is the nickname of the Sydney Harbour Bridge?', ['The Coathanger', 'The Big Arch', 'The Iron Lady', 'The Rainbow'], 'It opened in 1932.'),
  q('Australiana', 'What is the capital of Australia?', ['Canberra', 'Sydney', 'Melbourne', 'Perth'], 'Canberra was picked as a compromise between Sydney and Melbourne.'),

  // ── Food & Drink ──
  q('Food & Drink', 'What is the main ingredient in guacamole?', ['Avocado', 'Lime', 'Tomato', 'Green capsicum'], 'Avocado, mashed with lime, salt and friends.'),
  q('Food & Drink', 'Which spirit is the base of a margarita?', ['Tequila', 'Vodka', 'Rum', 'Gin'], 'Tequila, lime and orange liqueur.'),
  q('Food & Drink', 'What goes into a classic Negroni?', ['Gin, Campari and sweet vermouth', 'Vodka, Aperol and soda', 'Rum, lime and mint', 'Whisky, sugar and bitters'], 'Equal parts of each, with an orange peel.'),
  q('Food & Drink', 'The pavlova is named after a famous…', ['Ballerina', 'Opera singer', 'Chef', 'Racehorse'], 'Anna Pavlova toured Australia and New Zealand in the 1920s.'),
  q('Food & Drink', 'Which nut is marzipan made from?', ['Almond', 'Hazelnut', 'Cashew', 'Pistachio'], 'Marzipan is ground almonds and sugar.'),
  q('Food & Drink', 'Halloumi cheese comes from which country?', ['Cyprus', 'Greece', 'Turkey', 'Italy'], 'Halloumi is traditionally made in Cyprus.'),
  q('Food & Drink', 'What is the main ingredient of hummus?', ['Chickpeas', 'Lentils', 'Broad beans', 'Eggplant'], 'Chickpeas blended with tahini, lemon and garlic.'),
  q('Food & Drink', 'Which Italian dessert\'s name means "pick me up"?', ['Tiramisu', 'Panna cotta', 'Cannoli', 'Gelato'], 'Thanks to the coffee in it.'),
  q('Food & Drink', 'Real Champagne must come from which country?', ['France', 'Italy', 'Spain', 'Germany'], 'From the Champagne region of France.'),
  q('Food & Drink', 'Kimchi comes from which country?', ['Korea', 'Japan', 'China', 'Vietnam'], 'Kimchi is fermented vegetables, usually cabbage.'),
  q('Food & Drink', 'Saffron comes from which part of a plant?', ['The stigma of a crocus flower', 'The root of a lily', 'The seeds of a poppy', 'The bark of a tree'], 'Each flower gives only three threads, so it is pricey.'),
  q('Food & Drink', 'What is a "snag" at a sausage sizzle?', ['A sausage', 'A bread roll', 'Fried onions', 'Tomato sauce'], 'Snag in bread, onions on the bottom.'),

  // ── General Knowledge ──
  q('General Knowledge', 'How many sides does a hexagon have?', ['6', '5', '7', '8'], 'Hex means six.'),
  q('General Knowledge', 'What is the largest planet in our solar system?', ['Jupiter', 'Saturn', 'Neptune', 'Earth'], 'More than 1,300 Earths could fit inside Jupiter.'),
  q('General Knowledge', 'What is the capital of Canada?', ['Ottawa', 'Toronto', 'Vancouver', 'Montreal'], 'Ottawa is in Ontario.'),
  q('General Knowledge', 'Who painted the Mona Lisa?', ['Leonardo da Vinci', 'Michelangelo', 'Raphael', 'Botticelli'], 'She hangs in the Louvre in Paris.'),
  q('General Knowledge', 'What is the smallest country in the world?', ['Vatican City', 'Monaco', 'San Marino', 'Liechtenstein'], 'Vatican City is under half a square kilometre.'),
  q('General Knowledge', 'How many hearts does an octopus have?', ['3', '1', '2', '8'], 'Two pump blood to the gills and one to the body.'),
  q('General Knowledge', 'What is the currency of Japan?', ['Yen', 'Won', 'Yuan', 'Ringgit'], 'The won is Korean and the yuan is Chinese.'),
  q('General Knowledge', 'In what year did the Titanic sink?', ['1912', '1905', '1921', '1898'], 'It sank on its first voyage in April 1912.'),
  q('General Knowledge', 'How many players does a netball team have on court?', ['7', '5', '6', '9'], 'GS, GA, WA, C, WD, GD and GK.'),
  q('General Knowledge', 'Which planet is called the Red Planet?', ['Mars', 'Venus', 'Mercury', 'Jupiter'], 'Iron oxide (rust) makes it red.'),
  q('General Knowledge', 'In which city is the Colosseum?', ['Rome', 'Athens', 'Florence', 'Istanbul'], 'It was finished in 80 AD.'),
  q('General Knowledge', 'Which ocean is the largest?', ['Pacific', 'Atlantic', 'Indian', 'Southern'], 'The Pacific covers about a third of the planet.'),
  q('General Knowledge', 'Which language has the most native speakers?', ['Mandarin Chinese', 'English', 'Spanish', 'Hindi'], 'Mandarin has close to a billion native speakers.'),

  // ── Queer Culture ──
  q('Queer Culture', 'Who designed the original rainbow Pride flag in 1978?', ['Gilbert Baker', 'Harvey Milk', 'Daniel Quasar', 'Monica Helms'], 'Daniel Quasar designed the 2018 Progress Pride flag.'),
  q('Queer Culture', 'The 1969 uprising that sparked the modern Pride movement happened at which New York bar?', ['The Stonewall Inn', 'Studio 54', "Julius'", 'The Cock'], 'Pride marches started on its first anniversary in 1970.'),
  q('Queer Culture', 'In what year was the first Sydney Mardi Gras?', ['1978', '1984', '1969', '1992'], 'The first march, on 24 June 1978, ended in arrests. The marchers became known as the 78ers.'),
  q('Queer Culture', 'In what year did Australia legalise same-sex marriage?', ['2017', '2013', '2015', '2019'], 'It followed the 2017 postal survey.'),
  q('Queer Culture', 'Which 1990 documentary captured New York\'s ballroom scene?', ['Paris Is Burning', 'Pose', 'Kiki', 'The Queen'], 'Jennie Livingston directed it.'),
  q('Queer Culture', 'Which TV drama about 1980s New York ballroom culture had the largest cast of trans actors in a series?', ['Pose', 'Euphoria', 'Transparent', 'Queer as Folk'], 'Pose ran from 2018 to 2021.'),
  q('Queer Culture', 'The word "sapphic" comes from which ancient Greek poet?', ['Sappho', 'Homer', 'Aphrodite', 'Plato'], 'Sappho lived on the island of Lesbos.'),
  q('Queer Culture', 'Harvey Milk was elected to the Board of Supervisors of which city?', ['San Francisco', 'New York', 'Los Angeles', 'Chicago'], 'He was one of the first openly gay elected officials in the US.'),
  q('Queer Culture', 'In The Adventures of Priscilla, Queen of the Desert, what is Priscilla?', ['A tour bus', 'A drag queen', 'A pet emu', 'A nightclub'], 'Three performers drive her from Sydney to Alice Springs.'),
  q('Queer Culture', 'Which Aussie Olympic swimming legend came out in 2014?', ['Ian Thorpe', 'Grant Hackett', 'Kieren Perkins', 'Matthew Mitcham'], 'Thorpie told Michael Parkinson in a TV interview.'),
  q('Queer Culture', 'What is the 2019 Elton John biopic called?', ['Rocketman', 'Tiny Dancer', 'Your Song', 'Crocodile Rock'], 'Taron Egerton played Elton.'),
  q('Queer Culture', 'What colours are on the transgender Pride flag?', ['Light blue, pink and white', 'Purple, white and green', 'Pink, purple and blue', 'Black, grey and white'], 'Monica Helms designed it in 1999.'),
  q('Queer Culture', 'What colours are on the bisexual Pride flag?', ['Pink, purple and blue', 'Pink, yellow and blue', 'Red, white and blue', 'Orange, white and pink'], 'Michael Page designed it in 1998.'),
  q('Queer Culture', 'Who wrote The Importance of Being Earnest?', ['Oscar Wilde', 'Noël Coward', 'E. M. Forster', 'Tennessee Williams'], 'Wilde\'s comedy premiered in 1895.'),

  // ── Drag ──
  q('Drag', 'What does RuPaul say to the queen going home?', ['Sashay away', 'Shantay you stay', 'Good luck, and don\'t mess it up', 'Pack your bags'], '"Shantay, you stay" is for the queen who wins the lip sync.'),
  q('Drag', 'Who won the very first season of RuPaul\'s Drag Race?', ['BeBe Zahara Benet', 'Nina Flowers', 'Raja', 'Tyra Sanchez'], 'Season 1 aired in 2009.'),
  q('Drag', 'Who won the first season of RuPaul\'s Drag Race Down Under?', ['Kita Mean', 'Art Simone', 'Anita Wigl\'it', 'Karen from Finance'], 'Kita Mean is from New Zealand.'),
  q('Drag', 'In drag slang, "the library is open" means it\'s time to…', ['Throw some shade', 'Do your makeup', 'Learn the choreography', 'Go home'], 'Reading is what made drag famous.'),
  q('Drag', 'Who won season 9 of RuPaul\'s Drag Race?', ['Sasha Velour', 'Shea Couleé', 'Peppermint', 'Trinity Taylor'], 'Remember the rose petals.'),
  q('Drag', 'Before Drag Race, Courtney Act first found fame on which Aussie show?', ['Australian Idol', 'Big Brother', 'The Voice', 'Popstars'], 'Courtney auditioned for Australian Idol in 2003.'),
  q('Drag', 'In the Snatch Game challenge, the queens…', ['Impersonate celebrities', 'Sew a gown from scratch', 'Lip sync blindfolded', 'Run a talk show'], 'It\'s a spoof of the Match Game TV show.'),
  q('Drag', 'Trixie Mattel and Katya co-host which web series?', ['UNHhhh', 'Hey Qween!', 'Whatcha Packin\'', 'Fashion Photo RuView'], 'It began in 2016.'),
  q('Drag', 'Bianca Del Rio won which season of RuPaul\'s Drag Race?', ['Season 6', 'Season 4', 'Season 8', 'Season 2'], 'Season 6 aired in 2014.'),
  q('Drag', 'Who won the first season of Drag Race UK?', ['The Vivienne', 'Baga Chipz', 'Divina de Campo', 'Cheryl Hole'], 'The Vivienne won in 2019.'),
  q('Drag', 'What is a "death drop"?', ['A dramatic dip straight to the floor', 'Getting eliminated', 'A wig falling off', 'A very high heel'], 'It\'s also called a dip.'),
  q('Drag', 'Which Aussie comedian created Dame Edna Everage?', ['Barry Humphries', 'Paul Hogan', 'Shaun Micallef', 'Magda Szubanski'], 'Dame Edna first appeared in 1955.'),
  q('Drag', 'In drag culture, a drag "mother" is…', ['A mentor who guides a newer queen', 'The oldest queen in a show', 'The host of a pageant', 'A queen who only plays mums'], 'Mothers and daughters make up drag families.'),

  // ── Who Am I? ──
  q('Who Am I?', 'I was born in Melbourne, I played Charlene in Neighbours, and I\'m the Princess of Pop. Who am I?', ['Kylie Minogue', 'Dannii Minogue', 'Delta Goodrem', 'Natalie Imbruglia'], 'Kylie played Charlene from 1986.'),
  q('Who Am I?', 'I wrote "Jolene", I\'m from Tennessee, and I have a theme park named after me. Who am I?', ['Dolly Parton', 'Reba McEntire', 'Loretta Lynn', 'Shania Twain'], 'Dollywood opened in 1986.'),
  q('Who Am I?', 'I started out in Destiny\'s Child and my alter ego was Sasha Fierce. Who am I?', ['Beyoncé', 'Kelly Rowland', 'Rihanna', 'Ciara'], 'I Am… Sasha Fierce came out in 2008.'),
  q('Who Am I?', 'I painted The Starry Night and lost part of my ear. Who am I?', ['Vincent van Gogh', 'Claude Monet', 'Pablo Picasso', 'Paul Gauguin'], 'He painted it in 1889.'),
  q('Who Am I?', 'I came up with the theory of relativity and won the 1921 Nobel Prize in Physics. Who am I?', ['Albert Einstein', 'Isaac Newton', 'Niels Bohr', 'Stephen Hawking'], 'E = mc² is my most famous equation.'),
  q('Who Am I?', 'I\'m a singer from Barbados and I founded Fenty Beauty. Who am I?', ['Rihanna', 'Nicki Minaj', 'Cardi B', 'Doja Cat'], 'Fenty is my surname.'),
  q('Who Am I?', 'I was born Reginald Dwight, I wear outrageous glasses, and I wrote "Your Song". Who am I?', ['Elton John', 'Freddie Mercury', 'George Michael', 'Boy George'], 'Sir Elton was knighted in 1998.'),
  q('Who Am I?', 'I was the first woman to win a Nobel Prize, and I won in two different sciences. Who am I?', ['Marie Curie', 'Rosalind Franklin', 'Ada Lovelace', 'Dorothy Hodgkin'], 'Physics in 1903 and Chemistry in 1911.'),
  q('Who Am I?', 'I was Queen of the United Kingdom for 70 years. Who am I?', ['Elizabeth II', 'Victoria', 'Elizabeth I', 'Mary I'], 'I reigned from 1952 to 2022.'),
  q('Who Am I?', 'I\'m a Mexican painter famous for my self-portraits and my monobrow. Who am I?', ['Frida Kahlo', 'Diego Rivera', 'Salma Hayek', 'Georgia O\'Keeffe'], 'My home in Mexico City is the Blue House.'),
  q('Who Am I?', 'I\'m from Sydney, I played Wolverine, and I starred in The Greatest Showman. Who am I?', ['Hugh Jackman', 'Chris Hemsworth', 'Russell Crowe', 'Eric Bana'], 'I also won a Tony for The Boy from Oz.'),
  q('Who Am I?', 'I go by one name, I had hits with Sonny, and I sang "Believe". Who am I?', ['Cher', 'Madonna', 'Bette Midler', 'Liza Minnelli'], 'Believe came out in 1998.'),
  q('Who Am I?', 'I co-founded Microsoft with Paul Allen. Who am I?', ['Bill Gates', 'Steve Jobs', 'Mark Zuckerberg', 'Larry Page'], 'Microsoft was founded in 1975.'),
  q('Who Am I?', 'I was in Wham! and then went solo with "Freedom! \'90". Who am I?', ['George Michael', 'Andrew Ridgeley', 'Boy George', 'Rick Astley'], 'The music video starred five supermodels.'),
  q('Who Am I?', 'I\'m a supermodel, I host the most famous drag competition, and everyone says "good luck, and don\'t mess it up" to me. Who am I?', ['RuPaul', 'Michelle Visage', 'Ross Mathews', 'Carson Kressley'], 'Wait, I say that to them!'),
  q('Who Am I?', 'I gave the "I Have a Dream" speech in Washington in 1963. Who am I?', ['Martin Luther King Jr.', 'Malcolm X', 'John F. Kennedy', 'Barack Obama'], 'I won the Nobel Peace Prize in 1964.'),

  // ── Science ──
  q('Science', 'What is the chemical symbol for gold?', ['Au', 'Ag', 'Gd', 'Go'], 'From the Latin aurum. Ag is silver.'),
  q('Science', 'What is the closest star to Earth?', ['The Sun', 'Proxima Centauri', 'Sirius', 'Alpha Centauri A'], 'Proxima Centauri is the closest star after the Sun.'),
  q('Science', 'How many bones are in an adult human body?', ['206', '186', '226', '300'], 'Babies are born with closer to 300, and some fuse.'),
  q('Science', 'Which gas do plants take in to make food?', ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen'], 'They give out oxygen as a by-product.'),
  q('Science', 'What is the largest organ of the human body?', ['Skin', 'Liver', 'Brain', 'Lungs'], 'An adult has about 2 square metres of skin.'),
  q('Science', 'Which blood type is the universal donor?', ['O negative', 'AB positive', 'A positive', 'B negative'], 'AB positive is the universal receiver.'),
  q('Science', 'What is the hardest natural substance?', ['Diamond', 'Gold', 'Quartz', 'Granite'], 'It is a 10 on the Mohs scale.'),
  q('Science', 'Who proposed the theory of evolution by natural selection?', ['Charles Darwin', 'Gregor Mendel', 'Isaac Newton', 'Louis Pasteur'], 'On the Origin of Species came out in 1859.'),
  q('Science', 'A pH of 7 is…', ['Neutral', 'Strongly acidic', 'Strongly alkaline', 'Radioactive'], 'Pure water has a pH of about 7.'),
  q('Science', 'Which part of the cell is called its "powerhouse"?', ['Mitochondria', 'Nucleus', 'Ribosome', 'Cell wall'], 'Mitochondria make most of the cell\'s energy.'),
  q('Science', 'About how fast does light travel?', ['300,000 km per second', '300 km per second', '30,000 km per hour', '3 million km per second'], 'Sunlight takes about 8 minutes to reach us.'),
  q('Science', 'What is H₂O better known as?', ['Water', 'Hydrogen peroxide', 'Salt', 'Oxygen'], 'Two hydrogen atoms and one oxygen atom.'),

  // ── Tech ──
  q('Tech', 'Who invented the World Wide Web?', ['Tim Berners-Lee', 'Bill Gates', 'Steve Jobs', 'Vint Cerf'], 'Another iconic Tim. He built it at CERN in 1989–1990.'),
  q('Tech', 'Who co-founded Apple with Steve Wozniak and Ronald Wayne?', ['Steve Jobs', 'Bill Gates', 'Elon Musk', 'Jeff Bezos'], 'Apple was founded in 1976.'),
  q('Tech', 'What does CPU stand for?', ['Central Processing Unit', 'Computer Power Unit', 'Core Program Utility', 'Central Peripheral Upload'], 'It is the brain of the computer.'),
  q('Tech', 'Which company makes the AI assistant Claude?', ['Anthropic', 'OpenAI', 'Google', 'Meta'], 'Hello! 👋'),
  q('Tech', 'What does USB stand for?', ['Universal Serial Bus', 'Unified System Board', 'Ultra Speed Bandwidth', 'User Signal Box'], 'And it always takes three tries to plug in.'),
  q('Tech', 'How many bits are in a byte?', ['8', '4', '16', '10'], 'A byte is 8 bits.'),
  q('Tech', 'The Python programming language is named after…', ['Monty Python', 'The snake', 'A Greek god', 'Its creator\'s pet'], 'Guido van Rossum was a Monty Python fan.'),
  q('Tech', 'In what year was the first iPhone released?', ['2007', '2005', '2009', '2010'], 'Steve Jobs unveiled it in January 2007.'),
  q('Tech', 'What does HTML stand for?', ['HyperText Markup Language', 'High Tech Modern Language', 'Home Tool Making Language', 'Hyperlink Text Mode Layout'], 'HTML gives a web page its structure.'),
  q('Tech', 'What does the "QR" in QR code stand for?', ['Quick Response', 'Quality Rating', 'Quiet Read', 'Quantum Reader'], 'Like the one you scanned to play!'),
  q('Tech', 'Which company owns Instagram?', ['Meta', 'Google', 'Snap', 'ByteDance'], 'Facebook (now Meta) bought it in 2012.'),
  q('Tech', 'What does the "S" in HTTPS stand for?', ['Secure', 'Server', 'Speed', 'Site'], 'The connection is encrypted.'),

  // ── Gaming ──
  q('Gaming', "What is the name of Mario's brother?", ['Luigi', 'Wario', 'Toad', 'Yoshi'], 'Luigi first appeared in Mario Bros. (1983).'),
  q('Gaming', 'Creepers are enemies in which game?', ['Minecraft', 'Roblox', 'Fortnite', 'Terraria'], 'Minecraft is the best-selling video game of all time.'),
  q('Gaming', "What is the hero's name in The Legend of Zelda?", ['Link', 'Zelda', 'Ganon', 'Navi'], 'Zelda is the princess.'),
  q('Gaming', 'In Pac-Man, what colour do the ghosts turn after a power pellet?', ['Blue', 'White', 'Green', 'Pink'], 'That is when Pac-Man can eat them.'),
  q('Gaming', "Which Pokémon is Ash's partner?", ['Pikachu', 'Charmander', 'Eevee', 'Squirtle'], 'Pikachu is an Electric-type Pokémon.'),
  q('Gaming', 'Which company makes the Switch console?', ['Nintendo', 'Sony', 'Microsoft', 'Sega'], 'The Switch 2 came out in 2025.'),
  q('Gaming', 'What language do characters speak in The Sims?', ['Simlish', 'Simspeak', 'Plumbob', 'Gibberese'], 'Sul sul! That means hello.'),
  q('Gaming', 'Tetris was created in which country?', ['Soviet Union', 'Japan', 'USA', 'Finland'], 'Alexey Pajitnov made it in Moscow in 1984.'),
  q('Gaming', 'In Among Us, what are the sneaky players called?', ['Impostors', 'Traitors', 'Spies', 'Sus Ones'], 'Everyone else is a Crewmate.'),
  q('Gaming', 'Which raccoon is your landlord in Animal Crossing?', ['Tom Nook', 'Isabelle', 'K.K. Slider', 'Blathers'], 'That home loan never ends.'),
  q('Gaming', 'In Fortnite, dances and celebrations are called…', ['Emotes', 'Moves', 'Grooves', 'Skins'], 'Skins are outfits.'),
  q('Gaming', 'What colour is Sonic the Hedgehog?', ['Blue', 'Red', 'Green', 'Yellow'], 'Sega made him blue to match their logo.'),

  // ── Internet Culture ──
  q('Internet Culture', 'TikTok merged with which app back in 2018?', ['Musical.ly', 'Vine', 'Dubsmash', 'Snapchat'], 'Musical.ly was folded into TikTok in August 2018.'),
  q('Internet Culture', 'What does "GOAT" mean?', ['Greatest Of All Time', 'Going Out All Tonight', 'Good Old Average Taste', 'Get Over A Tantrum'], 'Usually followed by a 🐐 emoji.'),
  q('Internet Culture', 'Rickrolling tricks people into watching a music video by…', ['Rick Astley', 'Rick James', 'Ricky Martin', 'Rick Springfield'], 'The 1987 song is "Never Gonna Give You Up".'),
  q('Internet Culture', 'What was Twitter renamed in 2023?', ['X', 'Threads', 'Bluesky', 'Chirp'], 'The bluebird logo was retired.'),
  q('Internet Culture', 'What does "IRL" mean?', ['In Real Life', 'I Really Laughed', 'Internet Relay Link', 'In Reply Later'], 'As opposed to online.'),
  q('Internet Culture', 'What kind of dog is the "Doge" meme?', ['Shiba Inu', 'Corgi', 'Pomeranian', 'Akita'], 'Her name was Kabosu. Much wow.'),
  q('Internet Culture', 'What does "FOMO" stand for?', ['Fear Of Missing Out', 'Friends Only, Mostly Online', 'Free Of My Obligations', 'Focus On Moving On'], 'That feeling when the group chat goes off without you.'),
  q('Internet Culture', 'If someone "spills the tea", they are…', ['Sharing gossip', 'Being clumsy', 'Making brunch', 'Starting a fight'], 'The phrase comes from Black drag and ballroom culture.'),
  q('Internet Culture', 'A "stan" is an obsessive fan. The word comes from a song by…', ['Eminem', 'Drake', 'Kanye West', 'Lil Nas X'], 'Stan came out in 2000.'),
  q('Internet Culture', 'In slang, what does "NPC" mean?', ['Non-Player Character', 'No Particular Charm', 'New Person Coming', 'Not Paying Close'], 'Gamer talk for someone acting like a background character.'),
  q('Internet Culture', 'What does "delulu" mean?', ['Delusional', 'Delightful', 'Delicious', 'Delayed'], 'Delulu is the solulu.'),
  q('Internet Culture', 'What does it mean when someone says you "ate"?', ['You did something brilliantly', 'You were hungry', 'You were late', 'You told a lie'], 'Ate and left no crumbs.'),

  // ── Christmas ──
  q('Christmas', "What is Rudolph's famous feature?", ['A shiny red nose', 'Golden antlers', 'A sparkly tail', 'Silver hooves'], 'He leads the sleigh through the fog.'),
  q('Christmas', 'Which country started the tradition of the decorated Christmas tree?', ['Germany', 'England', 'USA', 'Norway'], 'Queen Victoria and Prince Albert made it popular in Britain.'),
  q('Christmas', 'Who wrote A Christmas Carol?', ['Charles Dickens', 'Jane Austen', 'Lewis Carroll', 'Oscar Wilde'], 'It was published in 1843.'),
  q('Christmas', "What is Scrooge's first name?", ['Ebenezer', 'Jacob', 'Bob', 'Tiny'], 'Jacob Marley is his old business partner.'),
  q('Christmas', 'Which film is about Kevin defending his house on his own at Christmas?', ['Home Alone', 'Elf', 'The Santa Clause', 'Jingle All the Way'], 'Released in 1990.'),
  q('Christmas', 'What date is Boxing Day?', ['26 December', '24 December', '27 December', '1 January'], 'The day after Christmas.'),
  q('Christmas', 'In the Aussie song "Six White Boomers", what pulls Santa\'s sleigh?', ['Kangaroos', 'Emus', 'Koalas', 'Wombats'], 'An Aussie Christmas classic from 1960.'),
  q('Christmas', "What is the name of the Grinch's dog?", ['Max', 'Rex', 'Buddy', 'Cindy'], 'Cindy Lou Who is the little girl in Whoville.'),
  q('Christmas', 'How many reindeer pull Santa\'s sleigh, counting Rudolph?', ['9', '8', '10', '12'], 'Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner, Blitzen, plus Rudolph.'),
  q('Christmas', 'What is myrrh, one of the gifts of the Three Wise Men?', ['A tree resin', 'A spice', 'A perfume bottle', 'A precious stone'], 'Gold, frankincense and myrrh.'),
  q('Christmas', 'What year did Mariah Carey release "All I Want for Christmas Is You"?', ['1994', '1999', '1989', '2004'], 'It finally hit number one in the US in 2019.'),
  q('Christmas', 'In "The Twelve Days of Christmas", what is the gift on the first day?', ['A partridge in a pear tree', 'Two turtle doves', 'Five gold rings', 'Three French hens'], 'Five gold rings come on day five.'),

  // ── Easter ──
  q('Easter', 'Which Aussie animal is the Easter alternative to the bunny?', ['The Easter Bilby', 'The Easter Wombat', 'The Easter Quokka', 'The Easter Koala'], 'Rabbits are pests in Australia; bilbies are endangered natives.'),
  q('Easter', 'What does the cross on a hot cross bun represent?', ['The crucifixion of Jesus', 'Four seasons', 'A kiss', 'A treasure map'], 'They are traditionally eaten on Good Friday.'),
  q('Easter', 'What are the giant stone statues on Easter Island called?', ['Moai', 'Tiki', 'Totems', 'Menhirs'], 'There are almost 1,000 of them.'),
  q('Easter', 'Easter Island belongs to which country?', ['Chile', 'Peru', 'New Zealand', 'Spain'], 'It is also called Rapa Nui.'),
  q('Easter', 'What is the 40-day period before Easter called?', ['Lent', 'Advent', 'Pentecost', 'Epiphany'], 'Advent is the lead-up to Christmas.'),
  q('Easter', 'Which day is known as Pancake Day?', ['Shrove Tuesday', 'Ash Wednesday', 'Good Friday', 'Easter Monday'], 'Using up rich food before Lent.'),
  q('Easter', 'Which jewelled eggs were made for the Russian tsars?', ['Fabergé eggs', 'Cartier eggs', 'Tiffany eggs', 'Swarovski eggs'], 'Around 50 imperial eggs were made.'),
  q('Easter', 'Which day before Easter Sunday marks the death of Jesus?', ['Good Friday', 'Maundy Thursday', 'Holy Saturday', 'Palm Sunday'], 'Easter Sunday celebrates the resurrection.'),
  q('Easter', 'Which brand makes the Creme Egg?', ['Cadbury', 'Nestlé', 'Lindt', 'Darrell Lea'], 'It has a fondant "yolk".'),
  q('Easter', 'How is the date of Easter Sunday worked out?', ['The first Sunday after the first full moon after the March equinox', 'The last Sunday in March', 'The first Sunday in April', 'Forty days after Christmas'], 'So it moves between 22 March and 25 April.'),

  // ── Birthdays ──
  q('Birthdays', 'What is the birthstone for April?', ['Diamond', 'Emerald', 'Ruby', 'Opal'], 'Opal is October\'s stone.'),
  q('Birthdays', 'What is the star sign for someone born on 25 December?', ['Capricorn', 'Sagittarius', 'Aquarius', 'Scorpio'], 'Capricorn covers about 22 December to 19 January.'),
  q('Birthdays', 'What is a "golden birthday"?', ['Turning the age that matches the day you were born', 'Your 50th birthday', 'A birthday on New Year\'s Day', 'Your first birthday'], 'For example, turning 9 on the 9th.'),
  q('Birthdays', 'Fairy bread is white bread, butter and…', ['Hundreds and thousands', 'Sugar and cinnamon', 'Jam', 'Honey'], 'Cut into triangles. Obviously.'),
  q('Birthdays', 'How many people do you need in a room for a better-than-even chance that two share a birthday?', ['23', '50', '100', '183'], 'This is the birthday paradox.'),
  q('Birthdays', 'If you were born on 29 February, how often is your actual birthday on the calendar?', ['About every 4 years', 'Every year', 'Every 2 years', 'Every 10 years'], 'It only shows up in leap years.'),
  q('Birthdays', 'Which star sign is the crab?', ['Cancer', 'Scorpio', 'Pisces', 'Capricorn'], 'Scorpio is the scorpion.'),
  q('Birthdays', 'Which star sign is the twins?', ['Gemini', 'Libra', 'Aquarius', 'Virgo'], 'Gemini means twins in Latin.'),
  q('Birthdays', 'What is the birthstone for July?', ['Ruby', 'Sapphire', 'Garnet', 'Pearl'], 'Ruby is July\'s stone.'),
  q('Birthdays', 'Which Aussie cookbook is famous for its duck, swimming pool and train cakes?', ["The Women's Weekly Children's Birthday Cake Book", 'The CWA Cookbook', 'The Commonsense Cookery Book', 'Kitchen Magic'], 'It first came out in 1980.'),
  q('Birthdays', 'The tune of "Happy Birthday to You" began as a song called…', ['Good Morning to All', 'Good Night to You', 'Hello to All', 'Joy to the World'], 'Patty and Mildred Hill wrote it in the 1890s.'),
  q('Birthdays', 'What is the birthstone for September?', ['Sapphire', 'Topaz', 'Amethyst', 'Emerald'], 'Amethyst is February\'s stone.')
];

// Fill in how many questions each topic has, for the setup screen.
for (const group of categoryGroups) {
  for (const c of group.categories) c.count = questions.filter(item => item.category === c.name).length;
}
export const categories = categoryGroups.flatMap(g => g.categories.map(c => c.name));

const shuffle = list => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Picks `count` questions spread evenly across the chosen topics, then shuffles each question's answers.
export function makeQuizQuestions(selected, count) {
  const pools = selected.map(name => shuffle(questions.filter(item => item.category === name))).filter(p => p.length);
  const total = pools.reduce((n, p) => n + p.length, 0);
  if (total < count) throw new Error(`Only ${total} questions in those topics. Pick more topics or fewer questions.`);
  const picked = [];
  for (let round = 0; picked.length < count; round++) {
    for (const pool of pools) if (pool[round] && picked.length < count) picked.push(pool[round]);
  }
  return shuffle(picked).map(item => {
    const choices = shuffle(item.answers.map((text, index) => ({ text, correct: index === item.correct })));
    return { ...item, answers: choices.map(choice => choice.text), correct: choices.findIndex(choice => choice.correct) };
  });
}
