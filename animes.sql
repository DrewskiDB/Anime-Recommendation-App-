/* Animes.sql
 * Drew Bryan
 * create the databse + tables for the Anime Recommendation site
 */

CREATE DATABASE bryan_anime_recs;
USE bryan_anime_recs;



-- Table: Genres
/* stores avaible genres for the dropdown*/
CREATE TABLE genres(
    genre_id INT AUTO_INCREMENT PRIMARY KEY,
    genre_name VARCHAR(50) NOT NULL UNIQUE 
    );

-- Table: Anime
/* Stores anime information and links each anime to a genre */
CREATE TABLE anime (
  anime_id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  release_year INT NOT NULL,
  author VARCHAR(100) NOT NULL,
  about TEXT NOT NULL,
  image_url VARCHAR(255) NOT NULL,
  genre_id INT NOT NULL,
  FOREIGN KEY (genre_id) REFERENCES genres(genre_id)
);

-- Table: Requests (DB write endpoint)
/* Stores user requests (name + selected genre) so we can insert data */
CREATE TABLE requests (
  request_id INT AUTO_INCREMENT PRIMARY KEY,
  user_name VARCHAR(60) NOT NULL,
  genre_id INT NOT NULL,
  FOREIGN KEY (genre_id) REFERENCES genres(genre_id)
);


-- Seed Data: Genres
INSERT INTO genres (genre_name) VALUES
('Shonen'),
('Isekai'),
('Sci-Fi'),
('Fantasy'),
('Sports');

-- Shonen (genre_id = 1)
INSERT INTO anime (title, release_year, author, about, image_url, genre_id) VALUES
    ('Fullmetal Alchemist: Brotherhood', 2009, 'Hiromu Arakawa',
    'Brothers Edward and Alphonse Elric search for the Philsophers Stone, hoping to restore their bodies, which were lost when they attempted to use their alchemy skills to resurrect their deceased mother. Edward, who lost only limbs, joins the State Military, which gives him the freedom to continue the search as he tries to restore his brother, whose soul is tethered to earth by a suit of armor. However, Edward and Alphonse are not the only ones seeking the powerful stone. And as they search, they learn of a plot to transmute the entire country for reasons they cannot comprehend.',
    'images/fmab.jpg', 1),
    ('Attack on Titan', 2013, 'Hajime Isayama',
    'Attack on Titan (Shingeki no Kyojin) is a groundbreaking action anime series with elements of drama, horror, and anime featuring intense storytelling, brutal battles, and deep philosophical themes. Humanity survives behind massive walls against man-eating Titans. After a Colossal Titan destroys his home and kills his mother, Eren Jaeger joins the Scout Regiment with his friends, Mikasa and Armin, only to discover he can transform into a Titan himself. As Eren fights for humanitys survival, he uncovers dark conspiracies, political intrigue, and the terrifying origins of the Titans.',
    'images/aot.jpg', 1),
    ('Jojo Bizarre Adventure', 2012, "Hirohiko Araki",
     "JoJos Bizarre Adventure follows the generations-spanning saga of the Joestar family, cursed to battle supernatural evil, primarily focusing on different descendants (each called JoJo) in unique settings, using evolving powers like Hamon (life energy) and Stands (manifested fighting spirits) to confront threats like vampires (Dio Brando) and ancient beings",
    'images/jojo.jpg', 1 ),
    ('Demon Slayer', 2019, 'Koyoharu Gotouge',
    'Demon Slayer follows Tanjiro Kamado, a kind boy whose life shatters when demons slaughter his family and turn his sister, Nezuko, into one, leading him to join the Demon Slayer Corps to find a cure for Nezuko and avenge his family by hunting the demon king, Muzan Kibutsuji',
    'images/demonslayer.jpg', 1),
    ('My Hero Academia', 2016, 'Kohei Horikoshi',
    'My Hero Academia follows Izuku Midoriya, a quirkless boy in a super-powered world, who dreams of becoming a hero and inherits the legendary Quirk "One For All" from the #1 hero, All Might,leading him to enroll in U.A. High School to train, fight villains, and uncover a larger war between symbols of hope and destruction. ',
    'images/mha.jpg', 1);

 -- Isekai (genre_id = 2)
 INSERT INTO anime (title, release_year, author, about, image_url, genre_id) VALUES
    ('Sword Art Online', 2012, 'Reki Kawahara',
    'Sword Art Online (SAO) starts with 10,000 players trapped in a virtual reality MMO where death in the game means death in real life; the only escape is to clear all 100 floors of the floating castle Aincrad, following protagonist Kirito as he teams up with player Asuna to survive and beat the games creator',
    'images/sao.jpg', 2),
    ("Mushoku Tensei: Jobless Reincarnation", 2022, "Rifujin na Magonote",
    'Mushoku Tensei: Jobless Reincarnation is a Japanese light novel series by Rifujin na Magonote about a 34-year-old NEET who dies and is reincarnated as Rudeus Greyrat in a fantasy world, determined to live his new life without regrets.', 
    'images/jobless.jpg',2),
    ("KonoSuba", 2016, 'Natsume Akatsuki',
    'Konosuba follows shut-in Kazuma Satō, who dies a pathetic death and gets reincarnated into a fantasy world with the useless goddess Aqua as his "cheat" item to defeat the Demon King, but their chaotic adventures involve recruiting equally dysfunctional party members—the explosion-obsessed archwizard Megumin and the masochistic crusader Darkness—leading to comical misadventures, debt, and hilarious struggles for survival rather than glorious quests',
    'images/konosuba.jpg',2),
    ('No Game No Life', 2014, 'Yuu Kamiya',
    'No Game No Life follows shut-in genius gamer siblings Sora and Shiro, known as, who are transported to Disboard, a world where all conflicts, from border disputes to life-and-death struggles, are settled through games, with no violence allowed',
    'images/nogamenolife.jpg', 2),
    ('That Time I Got Reincarnated as a Slime', 2018, 'Fuse',
    'That Time I Got Reincarnated as a Slime follows Satoru Mikami, a 37-year-old Japanese salaryman, who dies and is reborn as a slime monster named Rimuru in a fantasy world, gaining unique skills like [Great Sage] and [Predator]',
    'images/slime.jpg', 2);

-- Sci-Fi (genre_id = 3)
 INSERT INTO anime (title, release_year, author, about, image_url, genre_id) VALUES
    ('Steins;Gate', 2011,  'Chiyomaru Shikura',
    'Steins;Gate follows self-proclaimed mad scientist Rintaro Okabe, who, with his lab members, accidentally invents a microwave that sends text messages(D-Mails) to the past, altering history and creating branching "world lines"',
    'images/steinsgate.jpg', 3),
    ('Cowboy Bebop', 1998, 'Shinichiro Watanabe',
    'Cowboy Bebop follows a crew of bounty hunters—Spike Spiegel, Jet Black, Faye Valentine, Ed, and the dog Ein—aboard the spaceship Bebop in the year 2071,as they drift across the colonized Solar System chasing criminals for money, all while grappling with their own tragic, unresolved pasts. ',
    'images/bebop.jpg', 3),
    ('DanDaDan', 2024, 'Yukinobu Tatsu',
    'DAN DA DAN is a supernatural action-comedy anime based on Yukinobu Tatsus hit manga, blending ghosts, aliens, and teenage romance. When high schooler Momo, who comes from a family of spirit mediums and scoffs at aliens, meets occult-obsessed Okarun, who believes in extraterrestrials, their rivalry leads them to confront real paranormal threats. Momo awakens her spiritual powers, while Okarun gains a cursed ability, forcing them to team up against yokai, UFOs, and otherworldly chaos.',
    'images/dandadan.jpg', 3),
    ('Kaiju NO. 8', 2024, 'Naoya Matsumoto',
    'The story revolves around Kafka Hibino, a 32-year-old longing to join The Defense Force and make good on his promise to a childhood friend,Mina Ashiro. He befriends a new coworker Reno Ichikawa, while cleaning up Kaiju remains, whose determination to join The Defense Force inspires Kafka to fulfill his childhood promise to pass the entrance exam and join Mina to protect humanity. When a small Kaiju burrows itself inside Kafka, he gains superhuman strength and powers fit for fighting Kaiju. He works to earn the trust of his human teammates, defeat increasingly powerful Kaiju, and keep the world safe.',
    'images/kaiju.jpg', 3),
    ('Dr.Stone', 2019, 'Boichi, Riichiro Inagaki',
    'Several thousand years after a mysterious phenomenon that turns all of humanity to stone, the extraordinarily intelligent, science-driven boy, Senku Ishigami, awakens.Facing a world of stone and the total collapse of civilization, Senku makes up his mind to use science to rebuild the world. Starting with his super strong childhood friend Taiju Oki, who awakened at the same time, they will begin to rebuild civilization from nothing',
    'images/stone.jpg', 3);

 -- Fantasy (genre_id = 4)
 INSERT INTO anime (title, release_year, author, about, image_url, genre_id) VALUES
    ('Fairy Tail', 2009, 'Hiro mashima',
    'The story follows a teenage girl named Lucy Heartfilla who is determined to join the notorious magical Fairy Tail Guild.During a daring rescue, she encounters Natsu who is part of the guild and eventually offers her a place. They become teammates performing various missions for the Fairy Tail Guild. Be prepared for an action-packed adventure!',
    'images/fairytail.jpg', 4),
    ('Tsukimichi: Moonlit Fantasy', 2021, 'Kei Azumi',
    'Makoto Misumi was just an average teenager who suddenly was summoned to another world as a "hero." But the goddess of this world called him ugly and took his hero status away from him, then sent him to the ends of the world. He meets dragons, spiders, orcs, dwarves, and many other non-human races in the wastelands. Makoto manages to show promise in the use of magic and fighting, which he wouldnt have been able to do in his former world. He has numerous encounters, but will he be able to survive this new world? A fantasy where a guy who gods and humanity had abandoned tries to reset his life in this new world is about to begin!',
    'images/moonlight.jpg', 4),
    ('Made in Abyss', 2017, 'Akihito Tsukushi',
    'The story follows an orphaned girl named Riko, who finds and befriends a part-robot boy named Reg, and descends with him into the titular "Abyss" that leads deep into the Earth, in hopes of exploring it and finding her mother.',
    'images/abyss.jpg', 4),
    ('Hells Paradise', 2022, 'Yuji Kaku',
    'Gabimaru reigns as the strongest and most ruthless assassin in his village. But now finds himself on death row—with only one way out: retrieve the Elixir of Life from a sinister island. Longing for freedom, he accepts the challenge. But with fellow convicts vying for the same prize and demonic beasts lurking, how will Gabimaru survive this harrowing quest?.',
    'images/paradise.jpg', 4),
    ('Frieren: Beyond Journeys End', 2023, 'Kanehito Yamada',
    'Frieren: Beyond Journeys End follows the millennia-old elf mage Frieren, who, after helping defeat the Demon King with a legendary hero party, realizes she barely understood her short-lived human companions;decades later, with her friends gone, she embarks on a new journey with a young apprentice, Fern, and warrior Stark, to revisit places from her past, learn about humanity, collect magic, and find meaning in her long life, culminating in a quest to see her deceased hero, Himmel, again in the afterlife',
    'images/frieren.jpg', 4);

 -- Sports (genre_id = 5)
 INSERT INTO anime (title, release_year, author, about, image_url, genre_id) VALUES
    ('Haikyuu!!', 2014, 'Haruichi Furudate',
    'Haikyuu!! follows Shoyo Hinata, a short but athletic boy inspired by a volleyball star nicknamed "The Little Giant," who vows to become a great player and defeat rival prodigy Tobio Kageyama',
    'images/haikyuu.jpg', 5),
    ('Kurokos Basketball', 2012, 'Tadatoshi Fujimaki',
    'Kurokos Basketball (Kuroko no Basket) follows Tetsuya Kuroko, the "phantom sixth man" of the legendary Generation of Miracles middle school team, as he joins Seirin High School and partners with Taiga Kagami, a talented player from America, to take down his former teammates, now at different top schools,and make Seirin the best team in Japan, focusing on teamwork and overcoming individual prodigies.',
    'images/kuroko.jpg', 5),
    ('Blue Lock', 2022, 'Muneyuki Kaneshiro',
    'Blue Lock is about Japans Football Union gathering 300 elite high school strikers for a radical, "Hunger Games"-style training program to create the worlds most egotistical, singular, goal-scoring striker to win the World Cup, focusing on individual ambition and survival rather than teamwork, as protagonist Yoichi Isagi develops his "ego" to become the ultimate striker.',
    'images/bluelock.jpg', 5),
    ('Hajime no Ippo', 2000, 'George Morikawa',
    'Hajime no Ippo (Fighting Spirit) follows Ippo Makunouchi, a shy, bullied high schooler who discovers boxing after a pro boxer saves him, transforming his life as he strives to find "what it means to be strong," training from zero to become a professional boxer, honing his skills, overcoming tough opponents, and exploring themes of perseverance, strength, and friendship through intense training and realistic, character-driven matches',
    'images/ippo.jpg', 5),
    ('Yuri on Ice', 2016, 'Mitsurou Kubo',
    'Yuri!!! on Ice follows Japanese figure skater Yuuri Katsuki, who, after a crushing Grand Prix Final defeat, returns home to contemplate retirement, only to have his life upended when his idol, Russian champion Viktor Nikiforov, appears and offers to become his coach.',
    'images/yurionice.jpg', 5);


 





