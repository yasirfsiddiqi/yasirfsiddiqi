import type { BlogPost } from '@/types'

export const blogPosts: BlogPost[] = [
  {
    id: 'post-001',
    slug: 'best-coffee-shops-remote-work-austin',
    title: 'The Best Coffee Shops for Remote Work in Austin',
    excerpt: 'Not all Austin coffee shops are created equal when you need to actually get something done. Here are the ones with the right combination of WiFi, seating, and noise level.',
    authorId: 'author-001',
    publishDate: '2024-06-12',
    category: 'Food & Drink',
    tags: ['coffee', 'remote work', 'WiFi', 'coworking'],
    coverImage: 'https://picsum.photos/seed/blog-coffee-work/1200/675',
    readingTime: 7,
    relatedListings: ['figure-8-coffee-east-austin', 'lazarus-brewing-east-austin', 'epoch-coffee-north-loop'],
    relatedCategories: ['coffee-shops', 'co-working-spaces'],
    content: `<p>Austin's remote worker population has grown steadily since 2020, and the city's coffee shop culture has adapted to meet it. But not every cafe wants to be a de facto office, and not every remote worker wants the energy of a buzzing social space while trying to close a pull request. After spending considerable time testing spots with a laptop and unreasonable standards, here's where we actually recommend working.</p>

<h2>What We Looked For</h2>
<p>The criteria are simple but non-negotiable: fast, reliable WiFi (tested, not just claimed); enough outlets that you don't have to work from the one seat no one takes; reasonable noise levels during peak hours; and staff who are not actively hostile to people ordering one drink and occupying a table for three hours. Bonus points for natural light, good coffee, and the kind of ambient energy that makes you feel like you're somewhere rather than nowhere.</p>

<h2>Figure 8 Coffee Purveyors</h2>
<p>Figure 8 on East 6th is our consistent first recommendation for serious work sessions. The back seating area gets enough natural light to work comfortably without a screen glare problem. The WiFi is on a separate business-grade connection from the point-of-sale system, which matters in peak hours. The staff here have clearly decided that laptop workers are part of the community rather than a nuisance, which shows in small ways — nobody hovers when your cup empties, and the background music stays at conversation level.</p>

<h2>Epoch Coffee — North Loop</h2>
<p>The 24-hour operation makes Epoch uniquely valuable: it is the only serious coffee shop in Austin where you can work at 3am without being at a gas station. The evening and overnight crowds are a mix of UT students, night-shift workers, and the occasional insomniac professional, and the noise level actually drops in the later hours in a way that makes late-night work sessions genuinely productive. The WiFi is good, the coffee is honest, and the space has enough tables that you will almost always find a seat with an outlet nearby.</p>

<h2>Wright Brothers Brew & Brew</h2>
<p>Wright Brothers in the Mueller area occupies a large, light-filled space with tables designed for actual laptop use rather than the narrow surfaces many coffee shops provide. The rotating tap list means you can transition from morning coffee to afternoon beer without leaving your work environment — a feature that sounds frivolous until you've had a long deadline day. The neighborhood energy is calm and professional, which helps.</p>

<h2>Places to Avoid for Serious Work</h2>
<p>We will name no names, but several beloved Austin coffee shops are actively unsuitable for work: the ones with communal tables designed for conversation rather than screens, the ones where the music is mixed to make you feel like you're at a party rather than a cafe, and the ones where the WiFi password changes daily and requires a purchase receipt to obtain. If the shop is primarily a social destination, that is a valid thing to be — it just means your laptop should stay in the bag.</p>

<h2>The Honest Answer</h2>
<p>If you need to do more than three hours of focused work, a coworking space is probably the right answer. Link Coworking on East 6th and Work & Wander on South Congress both offer day passes, and the infrastructure is designed for actual work rather than adapted from it. But for two hours of focused time with good coffee, the shops above will serve you well.</p>`,
  },
  {
    id: 'post-002',
    slug: 'newcomers-guide-east-austin-2024',
    title: "A Newcomer's Guide to East Austin",
    excerpt: "East Austin gets written about constantly, and most of it misses the point. Here's what the neighborhood actually is, what it's becoming, and where to spend time if you've just arrived.",
    authorId: 'author-002',
    publishDate: '2024-03-18',
    category: 'Neighborhoods',
    tags: ['east austin', 'neighborhoods', 'guide', 'newcomer'],
    coverImage: 'https://picsum.photos/seed/blog-east-austin/1200/675',
    readingTime: 10,
    relatedListings: ['white-horse-east-austin', 'veracruz-all-natural-east-austin', 'figure-8-coffee-east-austin'],
    relatedCategories: ['restaurants', 'bars-pubs', 'coffee-shops'],
    content: `<p>East Austin gets written about constantly, and most of the writing is either nostalgic for what it was before the development wave or enthusiastic about what it is now. Both perspectives miss something important about a neighborhood that is genuinely in tension with itself — where a decade-old taqueria and a $20 cocktail bar operate on the same block, and where the longtime residents and the newcomers have not quite figured out how to share the space.</p>

<h2>The History You Should Know</h2>
<p>East Austin was, for most of the twentieth century, the part of the city where Austin's Black and Latino residents were allowed to live. The 1928 "City Plan" explicitly designated East Austin as the Negro District, consolidating Black Austinites east of East Avenue (now I-35) by relocating the only Black school and all Black public facilities to that side of the line. The Latino community followed similar pressures. The highway that became I-35 formalized the segregation physically. Understanding this history is not optional for understanding what is happening in the neighborhood today.</p>

<h2>What's Here Now</h2>
<p>The food and drink scene on East 6th Street and Cesar Chavez has become one of the most concentrated and high-quality in the city. The White Horse remains the definitive honky-tonk — two-stepping, cold beer, and a crowd that runs from genuine cowboys to East Austin creative types who have learned to two-step. Veracruz All Natural has extended to multiple locations but the original truck on East Cesar Chavez still serves what many consider the best breakfast tacos in Austin.</p>

<h2>Where to Actually Spend Time</h2>
<p>The Springdale Road corridor, running north from East 5th through the Mueller area, has developed quietly and well. The Austin Bouldering Project brings a specific kind of community energy. Several good restaurants and bars have opened along this stretch with less fanfare than the East 6th corridor receives.</p>
<p>The residential blocks between Cesar Chavez and East 7th, particularly around the Cherrywood neighborhood to the north, retain more of the older East Austin character — smaller houses, community gardens, local service businesses that have been here longer than the bars and restaurants drawing visitors.</p>

<h2>What to Read</h2>
<p>Before you pronounce on what East Austin is and isn't, spend some time with the East Austin history that's been documented. The Austin History Center has extensive archives. The journalism covering gentrification in the neighborhood over the past decade is substantial and worth reading. The neighborhood you are visiting has a full human history that predates the restaurants you are going to, and knowing that history changes the experience.</p>`,
  },
  {
    id: 'post-003',
    slug: 'best-breakfast-tacos-austin',
    title: 'The Best Breakfast Tacos in Austin (Honest Assessment)',
    excerpt: "Austin's breakfast taco reputation is well-earned but also frequently oversimplified. Here's where to actually go, what to order, and why the breakfast taco conversation is more interesting than it usually gets treated.",
    authorId: 'author-001',
    publishDate: '2023-09-05',
    category: 'Food & Drink',
    tags: ['tacos', 'breakfast', 'Mexican food', 'Austin food'],
    coverImage: 'https://picsum.photos/seed/blog-breakfast-tacos/1200/675',
    readingTime: 8,
    relatedListings: ['veracruz-all-natural-east-austin', 'torchys-tacos-south-congress'],
    relatedCategories: ['restaurants'],
    content: `<p>Austin's breakfast taco has become a civic identity item, which means it also gets discussed with the solemnity usually reserved for more serious topics. Let's try to be useful instead.</p>

<h2>What Makes a Good Breakfast Taco</h2>
<p>The tortilla matters more than most people admit. A fresh flour tortilla — made that morning, soft and slightly chewy, with a small amount of fat in the dough — is the correct vehicle for the egg, potato, cheese, and meat combination that constitutes a standard breakfast taco. The corn tortilla version is also legitimate but different: dryer, more present, better suited to certain fillings. A pre-made tortilla that has been sitting is neither.</p>
<p>The eggs should be cooked properly — scrambled means something specific, not something approximate. The cheese should melt into the egg. The salsa should be bright and present, not decorative.</p>

<h2>Veracruz All Natural</h2>
<p>The migas taco at Veracruz is the most-cited Austin breakfast taco and for good reason: the combination of egg, pico, avocado, and crispy tortilla chips in a fresh-made flour tortilla is constructed with real attention. The line at the original East Cesar Chavez location is worth standing in. The multiple locations that have opened since maintain quality reasonably well, but the original has the energy.</p>

<h2>The Food Trucks Worth Knowing</h2>
<p>Several of the best breakfast tacos in Austin are served from trucks rather than brick-and-mortar restaurants, which means they are seasonal and subject to location changes. The Polvo area on South 1st has historically had truck options that locals guard carefully. East Cesar Chavez has several truck clusters worth exploring in the morning hours.</p>

<h2>The Honest Assessment</h2>
<p>Austin has excellent breakfast tacos. It does not have the only excellent breakfast tacos in Texas; San Antonio would dispute that energetically and not without grounds. The civic pride around the breakfast taco is charming but should not prevent you from developing your own actual opinion about specific tacos at specific establishments. The best breakfast taco is usually the one made by someone who has been making the same taco for twenty years and has it precisely right.</p>`,
  },
  {
    id: 'post-004',
    slug: 'best-dog-friendly-patios-austin',
    title: "Austin's Best Dog-Friendly Patios",
    excerpt: "Austin's outdoor drinking culture and its dog ownership rates make dog-friendly patios a serious civic institution. Here are the ones that are genuinely welcoming rather than merely technically permitted.",
    authorId: 'author-002',
    publishDate: '2024-04-22',
    category: 'Food & Drink',
    tags: ['dogs', 'patios', 'outdoor dining', 'pet-friendly'],
    coverImage: 'https://picsum.photos/seed/blog-dog-patios/1200/675',
    readingTime: 6,
    relatedListings: ['shangri-la-east-austin', 'kitty-cohens-east-austin', 'lustre-pearl-south-zilker'],
    relatedCategories: ['bars-pubs', 'restaurants'],
    content: `<p>Austin has unusually high dog ownership rates and unusually good outdoor dining weather for most of the year, which makes the dog-friendly patio an important civic institution rather than a niche amenity. But there is a meaningful distinction between a bar that technically allows dogs on the patio and a bar where dogs are genuinely welcome — where the staff bring water bowls unprompted, where the patio is designed for movement, and where your dog is not going to spend the evening anxious in a tight space.</p>

<h2>What Genuine Dog-Friendliness Looks Like</h2>
<p>Water bowls that get refilled. Staff who interact with the dog. Enough space between tables that a large dog can sit or lie down without inconveniencing other patrons. A surface — grass, gravel, or pavement — where a dog can reasonably exist. The distinction matters because a lot of patios technically allow dogs but practically make it difficult.</p>

<h2>Shangri-La — East 6th</h2>
<p>The Shangri-La back patio is one of the most dog-friendly spaces in East Austin: large, open, with grass and gravel underfoot, and a staff that has been welcoming dogs for years without making it a production. The string lights overhead and the mature trees create a comfortable environment for people and dogs equally. The crowd here has always been dog-tolerant, which matters when your dog gets interested in a stranger's plate.</p>

<h2>Lustre Pearl — Rainey Street</h2>
<p>The side yard at Lustre Pearl is the Rainey Street option for people who want to drink outside with their dog without the packed-bar anxiety of the more prominent spots on the strip. The porch seating and side yard give dogs room to move, and the overall energy is lower-key than the neighboring bars that draw larger crowds.</p>

<h2>The Practical Notes</h2>
<p>Even genuinely dog-friendly patios have limits: aggressive dogs, dogs that bark continuously, and very large dogs in small spaces create problems for other patrons. Knowing your dog's social tolerance and reading the patio situation before committing to staying is part of responsible dog-patio culture. The water bowl you bring yourself and the treats in your pocket will also make you a more welcome patron at any establishment.</p>`,
  },
  {
    id: 'post-005',
    slug: 'date-night-austin-restaurants-patios',
    title: 'The Best Date Night Restaurants in Austin',
    excerpt: 'Not the most expensive restaurants, not the most Instagram-friendly — the ones where the combination of food, room, and atmosphere actually creates an evening.',
    authorId: 'author-001',
    publishDate: '2024-02-10',
    category: 'Food & Drink',
    tags: ['date night', 'restaurants', 'romantic', 'special occasion'],
    coverImage: 'https://picsum.photos/seed/blog-date-night/1200/675',
    readingTime: 7,
    relatedListings: ['uchi-south-congress', 'odd-duck-south-congress', 'juniper-downtown'],
    relatedCategories: ['restaurants'],
    content: `<p>A date night restaurant has to do several things simultaneously: the food has to be good enough to justify the occasion, the room has to have a quality that makes you aware you are somewhere rather than just eating, the noise level has to allow conversation, and the service has to be attentive without being intrusive. Most restaurants fail at least one of these. Here are the ones that don't.</p>

<h2>Uchi — South Lamar</h2>
<p>Uchi has been the answer to "where should we go for a special occasion" for over twenty years and it has not gotten less true. The omakase at the chef's counter is the most intentional dining experience in Austin — a sequence of courses that builds with genuine intelligence and produces the kind of meal that gets referenced later in the relationship. The more casual table service is also excellent but the counter is the experience. Book months ahead for the counter; book weeks ahead for a table.</p>

<h2>Odd Duck — South Lamar</h2>
<p>Odd Duck occupies the more casual end of special-occasion dining without sacrificing quality or atmosphere. The small plates format works well for a date because it generates conversation about what to order and what you liked, and the food is interesting enough to be a topic without being so challenging that it becomes the whole evening. The patio is one of the most consistently pleasant outdoor dining spaces in the city.</p>

<h2>Juniper — Downtown</h2>
<p>Juniper's wood-fired American cooking and warm dining room make it one of the more underrated date night options downtown. The noise level is lower than most downtown restaurants of similar quality, which matters for a conversation-dependent evening. The cocktail program is strong. The lamb chop has been on the menu for years and is definitively good.</p>

<h2>The Room Matters</h2>
<p>The underrated element of date night dining is the physical space. A restaurant can have excellent food and still be a bad date night choice if the lighting makes everyone look tired, the tables are so close together that you're effectively dining with strangers, or the sound level requires you to repeat everything twice. When assessing any restaurant for date potential, sit in it before you bring someone else — the experience of the room when you're not distracted by company is a better indicator than a menu.</p>`,
  },
  {
    id: 'post-006',
    slug: 'best-yoga-studios-beginners-austin',
    title: "The Best Yoga Studios for Beginners in Austin",
    excerpt: "Austin has an enormous number of yoga studios and the quality varies enormously. Here's where to start if you're new to the practice and want instruction rather than intimidation.",
    authorId: 'author-005',
    publishDate: '2024-01-15',
    category: 'Wellness',
    tags: ['yoga', 'beginners', 'wellness', 'fitness'],
    coverImage: 'https://picsum.photos/seed/blog-yoga-beginners/1200/675',
    readingTime: 6,
    relatedListings: ['practice-yoga-east-austin', 'blackswan-yoga-north-loop', 'modo-yoga-mueller'],
    relatedCategories: ['yoga-studios'],
    content: `<p>Starting yoga in Austin can be overwhelming: the city has over a hundred studios offering everything from Ashtanga to aerial yoga, and the barrier to entry ranges from welcoming to quietly intimidating. For beginners, the most important variable is instruction quality and the culture around newer practitioners — a technically advanced studio where beginners are left to figure it out is worse than a modest studio where the teaching is clear and the community is supportive.</p>

<h2>What Beginners Actually Need</h2>
<p>Clear instruction on alignment and breathing. Teachers who offer modifications without making you feel singled out. A room culture where asking questions is acceptable. Props available and their use normalized. A class format (usually 60-75 minutes) that doesn't assume existing fitness or flexibility. Most importantly, a teacher who remembers what it feels like to not know what you're doing.</p>

<h2>Black Swan Yoga — Multiple Locations</h2>
<p>The pay-what-you-can model at Black Swan has made it the entry point for yoga in Austin for many people who might not otherwise try it. The Baptiste-influenced heated flow is physically accessible to beginners and the studio culture is genuinely welcoming rather than just nominally so. The introductory class series provides the foundation that makes subsequent classes make sense. The fact that you can practice here without significant financial commitment makes it possible to try before committing.</p>

<h2>Practice Yoga Austin — East Austin</h2>
<p>Practice Yoga's beginner series is the most carefully constructed introduction to yoga we have encountered in Austin. The series runs four weeks and covers the fundamental poses, the breathing practices, and the conceptual framework that makes yoga more than a flexibility exercise. Graduates of the series tend to continue practicing, which is the clearest indicator of its effectiveness.</p>

<h2>The Honest Caveat</h2>
<p>Yoga takes longer to feel good than many beginners expect. The first few classes will often feel awkward, physically uncomfortable in unfamiliar ways, and conceptually confusing. This is normal and not a sign that you are doing it wrong or that yoga is not for you. The studios above will tell you this directly rather than pretending the practice is immediately accessible. Trust the teachers who are honest about the learning curve.</p>`,
  },
  {
    id: 'post-007',
    slug: 'mueller-neighborhood-guide-2024',
    title: 'The Mueller Neighborhood Guide',
    excerpt: "Austin's great urban planning experiment has been running for nearly twenty years now. Here's an honest accounting of what Mueller has become, what works, and what the rest of the city can learn from it.",
    authorId: 'author-002',
    publishDate: '2023-11-08',
    category: 'Neighborhoods',
    tags: ['mueller', 'neighborhoods', 'urban planning', 'east austin'],
    coverImage: 'https://picsum.photos/seed/blog-mueller/1200/675',
    readingTime: 9,
    relatedListings: ['mueller-animal-clinic-mueller', 'bird-bird-biscuit-mueller'],
    relatedCategories: ['restaurants', 'coffee-shops'],
    content: `<p>Mueller is the neighborhood that Austin built from scratch on the footprint of the old Robert Mueller Municipal Airport, designed with the intention of demonstrating that new development could be walkable, mixed-income, environmentally sustainable, and genuinely urban rather than just dense. After nearly two decades, it is possible to assess what the experiment has produced.</p>

<h2>What Worked</h2>
<p>The Sunday farmers market has become one of the best in the city — a reliable destination with strong Austin producer participation and a crowd that uses it as both a food source and a community event. The parks and green spaces are genuinely excellent, designed for use rather than decoration. The mixed-use ground floor retail actually functions, which is unusual in master-planned developments where retail often struggles without the organic foot traffic that older neighborhoods generate naturally.</p>
<p>The walkability is real: within Mueller proper, you can walk to coffee, groceries, school, healthcare, and many of the things a daily life requires without getting into a car. This is still rare enough in Austin that it represents a meaningful achievement.</p>

<h2>What Didn't Fully Work</h2>
<p>The mixed-income goals have been imperfectly realized. The affordable units that were required as part of the development have been built, but the overall price point of the neighborhood is high and rising. The diversity that was envisioned has been partially achieved in terms of household type (singles, families, older residents) but less so in terms of income and race.</p>
<p>The neighborhood can feel slightly too planned — the absence of the accident and improvisation that gives older neighborhoods their texture is occasionally felt. The commercial strips are clean and functional but lack the individuality of a Guadalupe Street or an East 6th that developed organically.</p>

<h2>What the Rest of Austin Can Learn</h2>
<p>Mueller demonstrates that walkable, mixed-use development can be built in Austin and that people will live in it enthusiastically. The lesson for the rest of the city is not that Mueller itself should be replicated, but that the zoning and infrastructure investments that made it possible should be applied more broadly. A city of Muellers would not be Austin, but a city where the Mueller principles informed development across the city would be substantially more livable.</p>`,
  },
  {
    id: 'post-008',
    slug: 'austin-live-music-guide-not-sixth-street',
    title: 'Austin Live Music Beyond 6th Street',
    excerpt: "Dirty Sixth is not the live music capital. Here's where Austin's actual music community plays, watches, and sustains itself.",
    authorId: 'author-003',
    publishDate: '2023-07-19',
    category: 'Arts & Culture',
    tags: ['live music', 'music venues', 'Austin music', 'culture'],
    coverImage: 'https://picsum.photos/seed/blog-live-music/1200/675',
    readingTime: 7,
    relatedListings: ['hole-in-the-wall-hyde-park', 'white-horse-east-austin'],
    relatedCategories: ['bars-pubs'],
    content: `<p>The Live Music Capital of the World is a marketing claim that Austin has turned into civic identity, but it refers to something different from what most visitors experience on Dirty Sixth. The tourist-facing music scene — cover bands playing greatest hits for bar crawlers, amplified past the point of musicianship — is a legitimate thing but it is not the music that earned Austin its reputation.</p>

<h2>Where the Music Actually Happens</h2>
<p>The Hole in the Wall on Guadalupe has been the most important small venue in the city for fifty years. The stage is small, the sound system is imperfect, and the room smells like fifty years of live music. Willie Nelson played here. Stevie Ray Vaughan played here. The music community treats it as sacred ground, which means the acts who take the stage take it seriously. The Sunday afternoon sets have a particular quality — a room that is not full, a band finding its footing, afternoon light through dirty windows.</p>

<h2>The East Side Scene</h2>
<p>East Austin's music scene has developed its own character distinct from the Sixth Street corridor. Several bars on East 6th host original music regularly, and the Liberty Bar has maintained its small stage and community orientation through multiple waves of neighborhood change. The sound levels are human-scale and the audiences are there for the music rather than the bar experience.</p>

<h2>The Speakeasy's Jazz Rooms</h2>
<p>The Speakeasy on Congress Avenue has jazz and swing programming that attracts both serious musicians and the kind of audience that actually dances. The second-floor stage has better acoustics than most Austin venues of its size. The swing nights — with an actual dance floor and a crowd that knows how to use it — are among the most distinctive live music experiences the city offers.</p>

<h2>Why This Matters</h2>
<p>The difference between the tourist-facing music scene and the community music scene is not a matter of quality in any simple sense — there are excellent musicians on Sixth Street and mediocre ones at small venues. The difference is intention and community. Music made for a community of people who care about music is categorically different from music made for an audience that is primarily there to drink. Austin's claim to musical significance rests on the former, which is why seeking it out rather than accepting the latter matters if you want to understand what the claim means.</p>`,
  },
  {
    id: 'post-009',
    slug: 'south-congress-shopping-local-guide',
    title: 'Shopping South Congress: The Local Guide',
    excerpt: "SoCo's retail strip has evolved significantly but still offers shopping that is distinctly Austin. Here's what's worth your time and what's just a Austin-branded version of everywhere.",
    authorId: 'author-003',
    publishDate: '2024-05-06',
    category: 'Arts & Culture',
    tags: ['shopping', 'south congress', 'local', 'retail'],
    coverImage: 'https://picsum.photos/seed/blog-soco-shopping/1200/675',
    readingTime: 6,
    relatedCategories: ['bookstores'],
    content: `<p>South Congress Avenue has been Austin's retail destination since the 1990s, when a combination of affordable rents and creative owners turned a stretch of mid-century commercial buildings into a collection of independent boutiques, restaurants, and galleries that felt unlike anywhere else. That era has not exactly ended, but it has evolved considerably — the rents are no longer cheap, several of the beloved originals have closed, and some of what has replaced them is Austin-branded rather than genuinely Austin.</p>

<h2>What's Worth Visiting</h2>
<p>The vintage and antique shopping remains strong — several well-curated resale boutiques have survived the rent increases by maintaining the quality that justifies their prices. The furniture and home goods stores, many locally owned, carry things you won't find at national chains. The clothing boutiques that have lasted have generally done so by carrying distinctive stock rather than competing with fast fashion on price.</p>

<h2>Allen's Boots</h2>
<p>Allen's Boots has been on South Congress since 1977 and sells actual working boots alongside the decorative kind. The selection of Western wear is genuine — if you want boots that will last twenty years and improve with age, the staff here know the stock and will help you find them. It is one of the SoCo institutions that has not compromised what it is to survive.</p>

<h2>What to Skip</h2>
<p>Several stores on South Congress sell Austin-branded merchandise — shirts, mugs, prints — that are manufactured outside Austin and reflect a version of the city that exists primarily for visitors. They are not dishonest about what they are, exactly, but they represent the Austin-as-product rather than the Austin-as-place that makes the strip worth visiting.</p>

<h2>The Better Approach</h2>
<p>Walk the whole strip before going into any single store. The street itself — the view north toward the Capitol, the mid-century storefronts, the mixture of old and new — is the experience. The shopping is secondary to the environment, and the environment is one of the things that makes Austin worth visiting.</p>`,
  },
  {
    id: 'post-010',
    slug: 'bookpeople-25-years-austin-literary-scene',
    title: "BookPeople and Austin's Literary Life",
    excerpt: "What the largest independent bookstore in Texas means for the city, and why independent bookstores are worth sustaining even when Amazon makes it difficult.",
    authorId: 'author-003',
    publishDate: '2022-10-14',
    category: 'Arts & Culture',
    tags: ['bookstores', 'books', 'literary', 'Austin culture'],
    coverImage: 'https://picsum.photos/seed/blog-bookpeople/1200/675',
    readingTime: 8,
    relatedListings: ['bookpeople-downtown', 'malvern-books-downtown'],
    relatedCategories: ['bookstores'],
    content: `<p>BookPeople opened on North Lamar in 1970 and has survived everything that was supposed to kill independent bookstores — the chain superstores of the 1990s, Amazon in the 2000s, the pandemic in 2020 — by being indispensable to Austin in a way that a website cannot replicate. The store is where Austin's literary life happens: where authors come to read, where readers come to discover, and where the city's relationship with written culture is made tangible.</p>

<h2>What a Bookstore Does That a Website Can't</h2>
<p>The answer is not simply that you can touch the books, though that matters. It's that a curated physical space staffed by people who read creates serendipitous discovery of a kind that algorithmic recommendation cannot replicate. The book you didn't know you wanted, placed face-out on a staff picks shelf by someone who thought you might want it, is a categorically different experience from the book you searched for and found.</p>
<p>BookPeople's staff recommendations shelf — which changes regularly and is annotated with handwritten notes — has introduced thousands of Austin readers to writers they came to love. This is a function that requires physical presence and human judgment, and it is what makes a bookstore a cultural institution rather than a retail establishment.</p>

<h2>The Event Programming</h2>
<p>BookPeople's author event calendar is one of the most consistent and comprehensive in the country for an independent store of its size. Major authors on national tours stop here because the store has built the infrastructure — the staff knowledge, the event space, the community of readers — that makes the stop worthwhile. Local authors have a home stage here, which matters for Austin's substantial literary community.</p>

<h2>Malvern Books and the Rest</h2>
<p>BookPeople is not Austin's only independent bookstore of merit. Malvern Books, operating from a smaller space with a more focused literary collection, serves the serious reader looking for depth in contemporary fiction and poetry. The Half Price Books on North Lamar serves the used book ecosystem. Monkeywrench Books serves the radical and activist community. Together these institutions constitute a literary infrastructure that sustains Austin's relationship with reading in a way that no single store could alone.</p>`,
  },
  {
    id: 'post-011',
    slug: 'austin-tattoo-culture-guide',
    title: 'Understanding Austin Tattoo Culture',
    excerpt: "Austin has developed one of the strongest tattoo scenes in the country. Here's what makes it distinctive, how to navigate it, and what to look for when choosing an artist.",
    authorId: 'author-003',
    publishDate: '2023-04-27',
    category: 'Arts & Culture',
    tags: ['tattoo', 'art', 'culture', 'guide'],
    coverImage: 'https://picsum.photos/seed/blog-tattoo/1200/675',
    readingTime: 8,
    relatedListings: ['gristle-tattoo-east-austin', 'trophy-tattoo-north-loop', 'ink-therapy-south-congress'],
    relatedCategories: ['tattoo-studios'],
    content: `<p>Austin's tattoo scene has grown from a handful of shops serving a traditional clientele to a genuinely sophisticated art world with international reach. The artists working here have trained at respected studios across the country and in some cases internationally, and the work coming out of Austin shops appears on collectors who have specifically sought out Austin artists for it. This didn't happen by accident.</p>

<h2>Why Austin's Tattoo Scene Developed This Way</h2>
<p>Several factors converged: a young, creative-professional population with disposable income and aesthetic sophistication; a city culture that has long valued self-expression and personal style; and the presence of strong early artists whose apprentices went on to open their own studios, creating a quality chain that compounds over time. The SXSW period each year functions as an informal international gathering of the tattoo art world, with visiting artists and collectors from around the country.</p>

<h2>The Different Studios, Different Styles</h2>
<p>Austin's tattoo studios are not interchangeable. Gristle Tattoo on East 6th works primarily in fine-art-influenced illustration — the kind of work where the tattoo is clearly made by someone with a background in drawing and composition, not just tattooing. Ink Therapy on South Congress has specialized in fine-line and botanical work that appeals to a clientele who want something subtle and precise. Trophy Tattoo on North Loop maintains the walk-in model that allows for spontaneous decisions and flash work.</p>

<h2>How to Choose an Artist</h2>
<p>The most important thing is to find an artist whose portfolio matches what you want, not the studio with the highest general reputation. Every strong studio has artists with different specializations, and the right artist for a bold traditional piece is not necessarily the right artist for a delicate fine-line botanical. Study the healed work in portfolios rather than just the fresh tattoo photos — healed work shows what the tattoo will look like for the rest of your life.</p>
<p>Ask about the consultation process. Studios where the artist works collaboratively on the design — gathering references, discussing placement, developing the concept with you — tend to produce more satisfying results than studios where you describe what you want and receive a finished design. The extra time is worth it for something permanent.</p>`,
  },
  {
    id: 'post-012',
    slug: 'austin-running-routes-neighborhoods',
    title: "Austin's Best Running Routes by Neighborhood",
    excerpt: "Austin is a genuinely excellent running city once you know where to go. Here are the routes that locals actually use, organized by neighborhood.",
    authorId: 'author-005',
    publishDate: '2023-06-01',
    category: 'Wellness',
    tags: ['running', 'fitness', 'outdoor', 'neighborhoods'],
    coverImage: 'https://picsum.photos/seed/blog-running/1200/675',
    readingTime: 7,
    relatedCategories: ['gyms-fitness', 'yoga-studios'],
    content: `<p>Austin's running culture is substantial — the city's consistent top rankings in fitness lists reflect genuine community engagement with outdoor exercise, not just warm weather. The trail and park infrastructure has developed significantly over the past decade, and the combination of the Lady Bird Lake hike-and-bike trail, the Barton Creek Greenbelt, and dozens of neighborhood routes makes Austin one of the better running cities in the country for all levels of runner.</p>

<h2>Lady Bird Lake Trail</h2>
<p>The ten-mile loop around Lady Bird Lake is Austin's canonical running route and for good reason: it is flat, shaded for significant portions, paved throughout, and provides views of the downtown skyline from the south bank that are among the most distinctive in any American running context. The trail is crowded on weekend mornings, which requires the social awareness that sharing space with cyclists, walkers, and other runners demands. Early morning (before 7am) and weekday mornings offer the most solitude.</p>

<h2>Barton Creek Greenbelt</h2>
<p>The Greenbelt's trail system offers a very different running experience from the lake trail — technical, shaded, often requiring rock scrambling rather than pure running, and genuinely challenging for most fitness levels. The Barton Springs entrance provides the most common starting point. Running the Greenbelt requires trail shoes rather than road shoes and the willingness to navigate varying terrain. The reward is a run that feels nothing like exercising in a city.</p>

<h2>Neighborhood Routes</h2>
<p>Zilker's residential streets, with their canopy of mature trees and proximity to Barton Springs, make for excellent morning runs that feel suburban in the best sense. Mueller's street grid is designed for walkability and runs smoothly. Hyde Park's quiet blocks around Duval Street have a particular morning energy — coffee shops opening, dogs being walked, the neighborhood coming to life in a way that makes running it feel like participation rather than transit.</p>

<h2>The Heat</h2>
<p>Summer running in Austin requires honest assessment of the heat and humidity. The period from late June through September means that outdoor running is best done before 7am or after 7pm, with appropriate hydration starting before the run. Several gyms in the city operate as running destinations during extreme heat months, which is worth knowing even if the treadmill lacks the appeal of the lake trail.</p>`,
  },
  {
    id: 'post-013',
    slug: 'austin-art-galleries-local-guide',
    title: "Austin's Art Gallery Scene: A Local's Guide",
    excerpt: "Austin's visual arts community has grown substantially over the past decade. Here's where to find the work that matters, and what the gallery scene can tell you about the city.",
    authorId: 'author-003',
    publishDate: '2022-08-23',
    category: 'Arts & Culture',
    tags: ['art', 'galleries', 'culture', 'visual arts'],
    coverImage: 'https://picsum.photos/seed/blog-art-galleries/1200/675',
    readingTime: 7,
    relatedCategories: ['bookstores'],
    content: `<p>Austin's art gallery scene is small relative to the city's size but has developed genuine character over the past decade, sustained by a combination of collector culture that has grown with the city's affluence, a substantial working artist community, and a few institutions with enough staying power to anchor the ecosystem. The galleries here tend toward the serious rather than the decorative, which reflects both the artist community and the collectors who have educated themselves alongside it.</p>

<h2>The East Austin Gallery Corridor</h2>
<p>East Austin hosts the highest concentration of working galleries in the city, primarily along Cesar Chavez and in the warehouse district near the highway. The openings here cluster on first Thursdays and on the nights before SXSW, when the audience is largest. The quality varies significantly from space to space — some galleries represent established artists with national reputations, others are more speculative — but the overall energy on opening night is the best in Austin for experiencing a functioning art community.</p>

<h2>What to Look For</h2>
<p>The galleries doing the most interesting work in Austin tend to have consistent programming — artists they have worked with over years, relationships with collectors who trust their judgment, and a curatorial vision that extends beyond market demand. Galleries that primarily show work priced at decorative-art levels for interior designers are less interesting than those representing artists who have committed to a practice regardless of commercial considerations.</p>

<h2>The Domy Books Intersection</h2>
<p>Domy Books on Cesar Chavez occupies a specific and valuable role in the visual arts ecosystem: the art book store that serves as a reference library for practicing artists and designers. The stock of art monographs here is comprehensive in a way that forces encounters with work outside whatever the current market is emphasizing. In a city where the gallery scene is young enough that its canon is still being established, a rigorous art book collection plays an important role.</p>`,
  },
  {
    id: 'post-014',
    slug: 'home-buying-austin-neighborhoods-guide',
    title: "Buying a Home in Austin: A Neighborhood-by-Neighborhood Reality Check",
    excerpt: "The dream of finding the perfect Austin neighborhood at an accessible price requires some honest arithmetic. Here's what each central neighborhood actually costs and what you get for it.",
    authorId: 'author-004',
    publishDate: '2023-02-14',
    category: 'Home & Services',
    tags: ['real estate', 'neighborhoods', 'home buying', 'Austin'],
    coverImage: 'https://picsum.photos/seed/blog-home-buying/1200/675',
    readingTime: 7,
    relatedCategories: ['home-services'],
    content: `<p>Austin's real estate market has undergone one of the most dramatic transformations of any major American city over the past decade. The city where you could buy a house near downtown for $300,000 in 2015 is largely gone; what replaced it is a market where central Austin homes regularly transact above $700,000 and the entry-level neighborhoods are geographically distant from the amenities that make Austin desirable. This is the honest situation.</p>

<h2>The Central Neighborhoods and What They Cost</h2>
<p>Zilker, Travis Heights, and Bouldin Creek — the south Austin neighborhoods closest to downtown and Barton Springs — start above $700,000 for modest homes and extend significantly higher for anything with character or space. The appeal is undeniable and the prices reflect it. Hyde Park and Rosedale in Central Austin are similar. East Austin's older stock is more affordable than the SoCo corridor but has risen dramatically from its pre-development levels.</p>

<h2>Where Value Still Exists (Relatively)</h2>
<p>The east Austin neighborhoods further from the 6th Street and Cesar Chavez corridors — Cherrywood, the area around Mueller, and the zip codes north and south of the concentrated development — offer more house for the money while maintaining reasonable proximity to central Austin. The trade-off is a longer walk or a car trip to reach the amenity clusters that define the premium neighborhoods.</p>

<h2>The Practical Advice</h2>
<p>Buying in Austin currently requires either significant financial resources or willingness to compromise on location. The neighborhoods that attracted people to Austin — walkable, close to things, with neighborhood character — are expensive. The most livable solution for many buyers is choosing the neighborhood they most want to live in and buying less house than they might prefer, rather than buying more house in a neighborhood they care less about. The city you live in matters more than the size of the space you live in.</p>`,
  },
  {
    id: 'post-015',
    slug: 'austin-happy-hours-best-deals',
    title: "Austin's Best Happy Hours",
    excerpt: "Austin's bar scene has an excellent happy hour culture. Here are the deals worth knowing about and when to show up.",
    authorId: 'author-001',
    publishDate: '2024-07-08',
    category: 'Food & Drink',
    tags: ['happy hour', 'bars', 'deals', 'drinks'],
    coverImage: 'https://picsum.photos/seed/blog-happy-hour/1200/675',
    readingTime: 5,
    relatedListings: ['half-step-rainey-street-downtown', 'the-townsend-downtown'],
    relatedCategories: ['bars-pubs'],
    content: `<p>Austin's happy hour culture is robust and worth understanding. The city's bar scene has developed genuine sophistication at the craft cocktail level, which means the happy hour cocktail discount — at the right bar — produces genuinely good drinks at substantially reduced prices. Here's what's worth knowing.</p>

<h2>The Half Step Happy Hour</h2>
<p>Half Step on Rainey Street runs a happy hour that represents the best value in Austin's cocktail bar category: reduced prices on a rotating selection of cocktails that are still designed and executed with the same care as the full-priced menu. The creek patio fills during happy hour in warm months, which requires showing up early for an outdoor seat. The happy hour timing (4-7pm weekdays) is calibrated for the downtown professional crowd that finishes work in that window.</p>

<h2>The Townsend Whiskey Hour</h2>
<p>The Townsend's happy hour on Congress Avenue is specifically valuable for whiskey drinkers: the pour-through on several bottles that are otherwise priced out of casual consumption comes down to an accessible level. The bar's expertise in American whiskey means the selection available at happy hour prices is still curated rather than just cheap.</p>

<h2>The General Principle</h2>
<p>The happy hours worth seeking out at Austin's better bars require showing up on time — most end at 7pm, many end earlier, and the seats fill before the end. The bars worth avoiding at happy hour are the ones where the deal is a version of a drink rather than the actual drink at a lower price: diluted cocktails, well spirits dressed up, or the previous season's leftover bottles. At the bars above, what you get at happy hour is the same drink at a lower price, which is the only happy hour worth having.</p>`,
  },
  {
    id: 'post-016',
    slug: 'austin-plumbing-electrical-home-services-guide',
    title: "Austin Home Services: How to Find Contractors You Can Trust",
    excerpt: "Finding reliable home service contractors in Austin has gotten harder as the city has grown. Here's a practical guide to finding people who will do the work well and charge you honestly.",
    authorId: 'author-004',
    publishDate: '2023-05-31',
    category: 'Home & Services',
    tags: ['home services', 'plumbing', 'electrical', 'contractors'],
    coverImage: 'https://picsum.photos/seed/blog-contractors/1200/675',
    readingTime: 8,
    relatedListings: ['austin-plumbing-pros-east-austin', 'hill-country-electric-barton-hills'],
    relatedCategories: ['home-services', 'auto-repair'],
    content: `<p>Finding reliable home service contractors in Austin has become one of the practical challenges of city living as the population has grown faster than the skilled trades workforce. The demand for plumbers, electricians, HVAC technicians, and general contractors routinely exceeds supply, which means that bad actors can persist in the market longer than they should and that standards-setting requires active effort from homeowners.</p>

<h2>The Basics That Are Not Negotiable</h2>
<p>Any contractor doing significant work on your home should be licensed and insured. In Texas, plumbers and electricians are licensed by the state; HVAC technicians require EPA certification for refrigerant handling; general contractors are not state-licensed but should carry general liability and workers' compensation insurance. Asking for license numbers and insurance certificates is not rude — it is reasonable and any legitimate contractor will provide them without hesitation.</p>

<h2>The Written Estimate</h2>
<p>For any work above a few hundred dollars, a written estimate that specifies labor and materials separately is not optional. Contractors who are unwilling to provide a written estimate before beginning work are not contractors you should hire. The estimate does not need to be exact — materials costs can fluctuate — but it should give you a clear understanding of the expected cost range. Verbal estimates are not enforceable.</p>

<h2>How to Find Good Contractors</h2>
<p>Neighborhood-level referrals are the most reliable source. The Austin reddit communities, neighborhood association email lists, and Nextdoor groups all maintain active contractor recommendation threads with real experience behind them. When a neighbor says their plumber was excellent, they mean it — they are not being paid and they have actually used the service.</p>
<p>Austin Plumbing Pros in East Austin and Hill Country Electric in Barton Hills are examples of independently owned contractors with strong community reputations in their respective areas. Both provide written estimates, both are properly licensed, and both have been recommended by enough neighbors independently to have earned the recommendation.</p>`,
  },
  {
    id: 'post-017',
    slug: 'barton-springs-pool-everything-to-know',
    title: "Barton Springs Pool: Everything You Need to Know",
    excerpt: "Austin's most beloved outdoor swimming destination, explained in full. The history, the water temperature, the best times to go, and what nobody tells you before your first visit.",
    authorId: 'author-002',
    publishDate: '2024-05-28',
    category: 'Neighborhoods',
    tags: ['barton springs', 'outdoor', 'swimming', 'zilker', 'Austin'],
    coverImage: 'https://picsum.photos/seed/blog-barton-springs/1200/675',
    readingTime: 7,
    relatedCategories: ['gyms-fitness'],
    content: `<p>Barton Springs Pool is a three-acre natural swimming hole fed by underground springs that maintain a constant 68°F (20°C) year-round — cool in summer, surprisingly warm on mild winter days. It has been a gathering place for Austin residents since the 1920s, and its combination of natural cold water, shaded lawns, and democratic accessibility has made it the most beloved outdoor destination in the city.</p>

<h2>The Water</h2>
<p>The constant 68-degree temperature is the defining feature. In summer, it is cold enough to shock you when you jump in and perfect for cooling down after the heat; in winter, it is warmer than the air and draws a devoted community of year-round swimmers who describe the experience as clarifying in a way that heated pools cannot replicate. The water is spring-fed and tested regularly; the clarity varies by season, best in late fall and winter when rainfall is lower.</p>

<h2>The Best Times to Go</h2>
<p>Weekday mornings before 10am offer the most space and the best experience. Weekend mornings fill quickly. The pool is often open late into the evening in summer, and the evening swimming — with the lawns full and the temperature finally dropping — is one of the most distinctly Austin experiences available. The free swim period before 8am and after 9pm (when the pool is open) requires no admission; the staffed hours in between charge a modest fee.</p>

<h2>What Nobody Tells You</h2>
<p>The lawn is the point as much as the water. Austin residents spread out on the grass with books, food, and friends for hours before and after swimming. Bringing a towel and a blanket, settling in, and spending most of the afternoon not in the water is entirely normal and expected. The pool is a park as much as a swimming facility.</p>
<p>Also: the water is genuinely cold enough that people who are not comfortable with cold water may find it difficult. Going in feet-first from the steps at the shallow end rather than jumping from the diving boards at the deep end gives your body time to adjust. The adjustment period takes about thirty seconds and after that the water feels exactly right.</p>`,
  },
  {
    id: 'post-018',
    slug: 'austin-wedding-venues-local-guide',
    title: "Austin Wedding Venues: What to Consider Beyond Instagram",
    excerpt: "Wedding venue guides usually prioritize photography. This one prioritizes what the day actually feels like for the people getting married and the people attending.",
    authorId: 'author-004',
    publishDate: '2022-06-16',
    category: 'Home & Services',
    tags: ['weddings', 'venues', 'events', 'planning'],
    coverImage: 'https://picsum.photos/seed/blog-wedding/1200/675',
    readingTime: 7,
    relatedListings: ['flower-girl-east-austin', 'verbena-floral-south-congress'],
    relatedCategories: ['florists'],
    content: `<p>The Austin wedding industry has expanded dramatically alongside the city's population growth, producing a market with hundreds of venues and service providers and a corresponding challenge in identifying quality. The dominant framework for evaluating venues — how they photograph — is also the least useful framework for understanding how a wedding will actually feel. Photographs are made after the fact; the experience happens in real time.</p>

<h2>What Actually Matters</h2>
<p>The guest experience is the primary consideration that venue guides underweight. How far does a guest have to travel? How comfortable is the seating? Is the temperature manageable? Can people hear the ceremony without straining? These practical concerns determine whether guests leave feeling they attended something meaningful or feeling they endured something beautiful.</p>
<p>Austin's outdoor venues, which constitute a large portion of the wedding market, require serious assessment of the heat. An outdoor ceremony in June at 5pm is a different proposition from the same ceremony in October at the same time. The romantic image of the Hill Country or the creek-side ceremony is real; the reality of 95-degree heat on guests who are dressed for a wedding is also real. These things must be weighed against each other.</p>

<h2>The Florist Question</h2>
<p>Floral design is the most variable quality element of Austin weddings. Verbena Floral on South Congress and Flower Girl Austin on East 6th represent the top of the market in Austin's wedding florist category — both bring design sophistication that produces work that is genuinely beautiful rather than just technically competent. The consultation process at both is thorough, which is how you know the work will match your actual wedding rather than the portfolio images that attracted you.</p>

<h2>The Honest Advice</h2>
<p>The best Austin wedding venues prioritize the guest experience and the couple's comfort over the photograph. If you find a venue where the spaces work for human beings — where the lighting is flattering without being theatrical, where the layout promotes conversation rather than logistical confusion, and where the service team has done this enough times to make it feel effortless — you have found a good venue regardless of whether it photographs spectacularly.</p>`,
  },
  {
    id: 'post-019',
    slug: 'hyde-park-neighborhood-deep-dive',
    title: "Hyde Park: Austin's Timeless Neighborhood",
    excerpt: "Hyde Park has maintained its character through every wave of Austin's growth. Here's what makes it different and what you should know before you visit or move there.",
    authorId: 'author-002',
    publishDate: '2023-08-09',
    category: 'Neighborhoods',
    tags: ['hyde park', 'neighborhoods', 'Austin', 'residential'],
    coverImage: 'https://picsum.photos/seed/blog-hyde-park/1200/675',
    readingTime: 8,
    relatedListings: ['hole-in-the-wall-hyde-park', 'half-price-books-north-loop'],
    relatedCategories: ['bookstores', 'bars-pubs'],
    content: `<p>Hyde Park was developed as Austin's first planned suburb in the 1890s and has maintained more of its original character than almost any other central Austin neighborhood. The tree-canopied grid of early-twentieth-century homes — craftsman bungalows, Tudor revivals, the occasional Victorian — has aged well, and the neighborhood's proximity to UT Austin has given it the intellectual energy that university adjacency tends to produce without the student-district chaos.</p>

<h2>What Makes Hyde Park Different</h2>
<p>The pace. Hyde Park moves more slowly than the rest of central Austin, and this is not accidental or backward. The neighborhood has a large population of longtime residents — academics, artists, families who moved in decades ago and stayed — whose investment in the place produces the kind of continuity that prevents the rapid turnover that has transformed neighborhoods elsewhere. The coffee shops here have been running for years. The hardware store on Duval has been serving the neighborhood for generations. The regulars are genuinely regular.</p>

<h2>The Commercial Heart</h2>
<p>Duval Street is the neighborhood's main commercial strip, and it is modest in the way that a neighborhood commercial strip should be: coffee shops for the morning, a few restaurants for the evening, the services (pharmacy, hardware, cleaners) that daily life requires. It is not a destination strip that draws visitors from across the city; it is a neighborhood resource that serves the people who live within walking distance, which is what a commercial street is supposed to be.</p>

<h2>The Hole in the Wall</h2>
<p>The Hole in the Wall on Guadalupe Street is technically just outside Hyde Park's boundaries but functions as its live music institution. The fifty-year bar has the history and the character that defines the neighborhood it serves. The Sunday afternoon shows draw the Hyde Park regulars — the professors and the longtime residents who know the bar's history and understand what it means to the city's musical life. Going to the Hole in the Wall on a Sunday afternoon is going to Hyde Park at its most distinctly itself.</p>`,
  },
  {
    id: 'post-020',
    slug: 'austin-climbing-community-guide',
    title: "Getting Into Climbing in Austin: A Honest Guide",
    excerpt: "Austin's climbing community is one of the most welcoming in the country. Here's how to start, what to expect, and why people who try it almost always continue.",
    authorId: 'author-005',
    publishDate: '2024-08-15',
    category: 'Wellness',
    tags: ['climbing', 'fitness', 'community', 'beginner'],
    coverImage: 'https://picsum.photos/seed/blog-climbing/1200/675',
    readingTime: 7,
    relatedListings: ['austin-bouldering-project-east-austin', 'central-rock-gym-north-loop'],
    relatedCategories: ['gyms-fitness'],
    content: `<p>Rock climbing has undergone a cultural shift in the past decade — the 2021 Olympics, the Netflix documentaries, the accessibility of bouldering gyms — that has made it a mainstream fitness activity rather than an extreme sport. Austin's climbing community, centered on the Austin Bouldering Project and Central Rock Gym, is one of the best in the country for entry-level participants: supportive, technically sophisticated, and genuinely interested in bringing new climbers into the community.</p>

<h2>Bouldering vs. Sport Climbing</h2>
<p>The distinction matters for beginners. Bouldering involves climbing shorter walls (typically 15 feet or less) without ropes, with crash pads below. Sport climbing involves ropes and either auto-belay systems or a partner who manages the rope. Both are available at Austin's major gyms. Bouldering has the lower barrier to entry — no equipment partner or harness required — and is the most common entry point for new climbers.</p>

<h2>The ABP Intro Class</h2>
<p>Austin Bouldering Project's introductory climbing class is the best place to start in Austin. The class covers movement fundamentals (footwork, body position, the way climbing uses different muscles than most gym workouts), safety basics, and the social norms that make a climbing gym function well. Graduates of the class consistently report that it unlocked an understanding of movement that made subsequent climbing sessions productive rather than frustrating.</p>

<h2>What Nobody Tells You</h2>
<p>Climbing is more mental than most fitness activities. The problems that stop you are often mental rather than physical — fear of falling (even into a crash pad), the discomfort of being high off the ground, the frustration of failing the same move repeatedly. The climbing community has developed specific practices for working through these challenges, and the experienced climbers in any good gym are usually happy to share them. Ask the person who just sent the route you're struggling on how they think about the crux move. The conversation is almost always useful.</p>`,
  },
  {
    id: 'post-021',
    slug: 'north-loop-vintage-guide-austin',
    title: "North Loop's Vintage and Antique Scene",
    excerpt: "North Loop has the best concentration of vintage and antique shopping in Austin. Here's what's available, what to look for, and the unwritten rules of the scene.",
    authorId: 'author-003',
    publishDate: '2022-11-30',
    category: 'Arts & Culture',
    tags: ['vintage', 'antiques', 'north loop', 'shopping'],
    coverImage: 'https://picsum.photos/seed/blog-north-loop-vintage/1200/675',
    readingTime: 6,
    relatedCategories: ['bookstores'],
    content: `<p>North Loop Boulevard has developed into Austin's vintage district organically — not through planning or branding, but through the accumulation of dealers and shop owners who found cheap commercial space in a neighborhood that had not yet attracted the retail development that would price them out. The result is a stretch with genuine character: shops that have been here for years, owners who know their stock, and the kind of atmosphere that makes browsing productive rather than just decorative.</p>

<h2>What's Available</h2>
<p>The range is wide and the quality varies, which is the nature of vintage retail. Mid-century furniture in varying conditions constitutes the largest category — Austin's stock of homes from the 1950s through 1970s produces a steady stream of the Eames-era furniture and decor that has come back to value. Clothing runs from designer vintage at shops that have curated carefully to standard thrift-store quality at the more democratic establishments. Records are available at several locations and the stock is worth rifling through.</p>

<h2>The Record Stores</h2>
<p>North Loop has several record stores that collectively constitute one of the better used vinyl markets in Texas. The stock at the better stores reflects real curation rather than accumulation — the owners have taste and it shows in what they choose to carry and how they price it. The jazz and soul sections at the best shops are worth extended time.</p>

<h2>The Unwritten Rules</h2>
<p>Vintage shopping culture has informal norms that are worth knowing before you violate them. Making an offer on priced items is expected and not rude; asking for a significant discount on something that is already fairly priced is. Touching items without purchasing them is generally acceptable; handling things carelessly is not. The shops that have been here longest have owners who remember who their regulars are and who treats the merchandise well, and being one of those people makes the shopping better.</p>`,
  },
  {
    id: 'post-022',
    slug: 'fonda-san-miguel-sunday-brunch-guide',
    title: "Fonda San Miguel's Sunday Brunch: A Complete Guide",
    excerpt: "The Sunday brunch at Fonda San Miguel has been an Austin institution for decades. Here's how to make the most of it, from reservations to what to eat.",
    authorId: 'author-001',
    publishDate: '2023-10-11',
    category: 'Food & Drink',
    tags: ['brunch', 'Mexican food', 'Sunday', 'institution'],
    coverImage: 'https://picsum.photos/seed/blog-fonda-brunch/1200/675',
    readingTime: 7,
    relatedListings: ['fonda-san-miguel-hyde-park'],
    relatedCategories: ['restaurants'],
    content: `<p>The Sunday brunch at Fonda San Miguel has been a fixture of Austin life since the 1970s, and its longevity is explained by the combination of things it gets right simultaneously: the room (a Spanish hacienda interior with folk art collected over decades), the buffet (twenty-plus dishes of interior Mexican regional cooking that changes by season), and the overall effect of an occasion that requires you to slow down and eat well.</p>

<h2>The Reservations</h2>
<p>Book two to three weeks ahead for weekend brunches, four to six weeks for holidays. The brunch is popular enough that walk-in availability on a Sunday morning is minimal. The reservation system is online; note your party size accurately because the seating is organized carefully.</p>

<h2>The Food</h2>
<p>The buffet is the attraction, and it is substantially different from a standard brunch buffet. The mole negro — the three-day preparation that is Fonda's most significant kitchen undertaking — appears over chicken or duck and should be the first thing you put on your plate. The chiles rellenos, when they appear, are the version that reminds you how good they can be. The eggs dishes are Mexican-style rather than American brunch convention, which is a welcome change.</p>
<p>The pastry section draws from the Mexican bakery tradition: conchas, pan de muerto in season, things that pair well with the café de olla served tableside.</p>

<h2>The Room</h2>
<p>Spend time looking at the folk art. The founders collected it over decades of travel through Mexico, and several pieces are genuinely significant examples of regional traditions. The hacienda architecture — the central courtyard, the heavy wooden furniture, the painted tiles — was designed to evoke colonial Mexico and does so without kitsch. Dining in this room is categorically different from dining in a designed restaurant, and the difference is age and authenticity.</p>

<h2>The Honest Note</h2>
<p>Fonda San Miguel is an experience as much as a meal. Plan to stay at least two hours. The brunch is not a quick bite; it is an occasion, and resisting the temptation to rush it is part of doing it correctly.</p>`,
  },
  {
    id: 'post-023',
    slug: 'downtown-austin-office-lunch-guide',
    title: "The Downtown Austin Office Lunch Guide",
    excerpt: "If you work downtown and have between 30 and 60 minutes for lunch, here are the places worth walking to and what to order when you get there.",
    authorId: 'author-001',
    publishDate: '2024-09-02',
    category: 'Food & Drink',
    tags: ['downtown', 'lunch', 'quick service', 'office'],
    coverImage: 'https://picsum.photos/seed/blog-downtown-lunch/1200/675',
    readingTime: 5,
    relatedListings: ['wu-chow-downtown', 'comedor-downtown'],
    relatedCategories: ['restaurants'],
    content: `<p>Downtown Austin's lunch options have improved substantially as the residential and office population has grown, but navigating them efficiently requires some knowledge of what is worth the walk and what will cost you thirty minutes of your hour in line. Here is the practical guide.</p>

<h2>The Rule</h2>
<p>The restaurants that look empty at lunch are almost never empty because the food is bad — they are empty because they have not been discovered by the office lunch crowd, which means the service is faster and the experience is better. The restaurants with lines are worth assessing based on how fast the line moves rather than whether it exists.</p>

<h2>Comedor for the Quickest Upgrade</h2>
<p>The comida corrida (daily set lunch) at Comedor — a soup, two plates, a drink, and dessert at a fixed price — is one of the best values in downtown Austin and the fastest way to eat a genuinely good meal in under an hour. The menu changes daily and the execution is consistently serious. The dining room is calmer at lunch than at dinner, which helps.</p>

<h2>Wu Chow for Dim Sum Efficiency</h2>
<p>Wu Chow's dim sum lunch service on weekends is a destination; the weekday lunch menu is a more modest but well-executed Chinese lunch that moves efficiently. The char siu pork noodle soup is the best single lunch item downtown for the price and the effect of a warm, substantive midday meal.</p>

<h2>The Picnic Option</h2>
<p>Downtown Austin has several accessible outdoor lunch spaces — the Congress Avenue bridge view at the corner of Congress and Riverside, the Republic Square Park blocks, and the Lady Bird Lake trail access at various points. The combination of a takeout lunch from the right restaurant and fifteen minutes of outdoor seating in reasonable weather is an underrated alternative to the restaurant dining experience for days when the weather and time allow it.</p>`,
  },
  {
    id: 'post-024',
    slug: 'zilker-park-complete-guide',
    title: "Zilker Park: Austin's Living Room",
    excerpt: "The 350-acre park at the center of Austin's identity, explained fully. What's there, how to use it, and why it matters.",
    authorId: 'author-002',
    publishDate: '2024-07-30',
    category: 'Neighborhoods',
    tags: ['zilker', 'parks', 'outdoor', 'Austin'],
    coverImage: 'https://picsum.photos/seed/blog-zilker/1200/675',
    readingTime: 8,
    relatedCategories: ['gyms-fitness'],
    content: `<p>Zilker Metropolitan Park is the 350-acre green space that anchors Austin's identity as an outdoor city — the place where the Lady Bird Lake trail connects to the Barton Creek Greenbelt, where ACL Music Festival happens every October, and where Austin residents organize their weekend mornings around Barton Springs Pool and the trails along the creek. Understanding what Zilker is requires understanding that it is not one thing but many things layered on top of each other, all accessible from the same central location.</p>

<h2>Barton Springs Pool</h2>
<p>The three-acre natural spring swimming hole inside the park maintains 68 degrees year-round and is the single most beloved outdoor destination in Austin. The lawn around the pool fills on spring and summer weekends with people who are spending the morning rather than just taking a swim. Admission is modest; the before-8am and after-9pm hours are free during staffed periods.</p>

<h2>The Lady Bird Lake Trail Connection</h2>
<p>Zilker connects to the Lady Bird Lake hike-and-bike trail at the Barton Springs Road entrance, making it the starting point for the loop that covers the south shore of the lake. The morning runners who start at Zilker and run east toward the 6th Street bridge are a fixture of Austin mornings. The full loop is approximately ten miles and flat throughout.</p>

<h2>ACL Music Festival</h2>
<p>The Austin City Limits Music Festival occupies Zilker Park for two weekends every October, transforming it from a park into a festival venue for roughly 450,000 attendees. For park regulars, the weeks of festival preparation and recovery represent an annual interruption; for the city, it represents one of the most significant music events in the country. The relationship between the park and the festival is managed through restoration protocols that have improved over the years.</p>

<h2>The Kite Festival</h2>
<p>The Texas Kite Festival, held annually in March, is one of the most characteristically Austin events — joyful, low-key, attended by families and individuals across the city's full demographic range. The open meadow of Zilker is the correct setting for it. It is the event that, more than any other, captures what Austin residents mean when they talk about what makes their city different from other cities.</p>`,
  },
  {
    id: 'post-025',
    slug: 'austin-cocktail-scene-deep-dive',
    title: "Austin's Cocktail Scene: The Serious Version",
    excerpt: "Austin's cocktail bar culture has developed genuine depth over the past decade. Here's what distinguishes the best bars from the rest and why it matters.",
    authorId: 'author-001',
    publishDate: '2023-12-19',
    category: 'Food & Drink',
    tags: ['cocktails', 'bars', 'craft drinks', 'nightlife'],
    coverImage: 'https://picsum.photos/seed/blog-cocktails/1200/675',
    readingTime: 8,
    relatedListings: ['half-step-rainey-street-downtown', 'whislers-east-austin', 'the-townsend-downtown'],
    relatedCategories: ['bars-pubs'],
    content: `<p>Austin's cocktail bar culture is a decade old as a serious category, which is old enough to have developed genuine depth, training culture, and the kind of institutional knowledge that separates a cocktail bar from a bar that happens to make cocktails. The bars doing the most interesting work here are engaged in conversations with the national cocktail culture while maintaining the specific sensibility — the Texas spirits, the local produce, the accessibility that Austin's culture demands — that makes them distinct from comparable bars in New York or Los Angeles.</p>

<h2>What Distinguishes the Best Bars</h2>
<p>The question a good cocktail bar is asking is: what is the right drink for this moment, this season, this context? The answer changes. The menus at Half Step, Whisler's, and The Townsend all change with the season and the market for spirits, which is why they reward regular visits rather than a single definitive experience. The bars that stop asking the question produce menus that feel dated within a year.</p>

<h2>Half Step on Rainey Street</h2>
<p>Half Step is where the Austin bartending community goes on its nights off, which is the clearest possible endorsement. The rotating seasonal menu applies kitchen-level technique — scales, precise measurements, house-made ingredients — to each cocktail on the list. The creek patio is the most atmospheric outdoor bar seat in the neighborhood. The bartenders are knowledgeable about the menu and the spirits behind it in a way that makes consultation productive.</p>

<h2>Whisler's and the Mezcalería</h2>
<p>Whisler's on East 6th operates two floors of distinct bar experiences: the downstairs craft cocktail program and the upstairs Mezcal y Mas, which maintains one of the most serious mezcal programs in Texas. The combination gives the building more to offer than any single bar concept. The mezcal selection upstairs includes single-village expressions that are not available elsewhere in Austin, and the staff can contextualize them.</p>

<h2>The Texas Spirits Movement</h2>
<p>A decade of serious distilling in Texas — Titos (which started it), Treaty Oak, Still Austin, Revolution Spirits — has given Austin cocktail bars a local spirits vocabulary to work with. The best bars incorporate Texas spirits not as a marketing gesture but because the specific qualities of the spirits (Texas single malts, Hill Country agave expressions, Texas bourbon) produce results that are genuinely interesting when applied well. This is the direction that distinguishes Austin's cocktail culture from a city that simply imports the national approach.</p>`,
  },
  {
    id: 'post-026',
    slug: 'texas-bbq-austin-guide',
    title: "Texas BBQ in Austin: The Real Guide",
    excerpt: "Austin's relationship with Texas BBQ is complicated by the Franklin effect, tourism, and the fact that the best BBQ in Texas may not be in Austin at all. Here's the honest situation.",
    authorId: 'author-001',
    publishDate: '2022-04-13',
    category: 'Food & Drink',
    tags: ['BBQ', 'Texas BBQ', 'food', 'brisket'],
    coverImage: 'https://picsum.photos/seed/blog-bbq/1200/675',
    readingTime: 8,
    relatedCategories: ['restaurants'],
    content: `<p>The conversation about Texas BBQ in Austin has been dominated by a single variable — Franklin Barbecue — for over a decade, to the point where the three-to-six-hour line to get in has become part of Austin's tourist identity. The brisket is genuine and the reputation is earned. But Franklin's line also describes everything that is complicated about Austin BBQ in 2024: the scarcity, the performance, the tourism, and the challenge of finding genuinely good BBQ without organizing your day around it.</p>

<h2>The Franklin Reality</h2>
<p>If you want to go to Franklin, arrive by 7am for an 11am opening, bring coffee and a book, and understand that you are participating in something that is as much about Austin identity as it is about brisket. The brisket is genuinely among the best in Texas. The line is genuinely four to six hours on busy days. Both things are true simultaneously. The question is whether the brisket is four-to-six-hours-better than alternatives, which is a different question than whether it is excellent.</p>

<h2>La Barbecue</h2>
<p>La Barbecue on East Cesar Chavez was started by a former Franklin employee and maintains quality that competes with its more famous predecessor at a significantly lower access cost. The brisket is serious — bark-heavy, fatty, properly rested — and the sides deserve attention rather than serving merely as brisket accompaniment. La Barbecue is the recommendation for Austin residents who want excellent BBQ without organizing a morning around it.</p>

<h2>The Honest Observation</h2>
<p>The best Texas BBQ is not necessarily in Austin. Lockhart (Kreuz Market, Black's, Smitty's Market) is forty-five minutes south and maintains BBQ traditions that predate the Austin scene by decades. Taylor's Louie Mueller Barbecue is an hour north and is revered by people who know the category deeply. A day trip to Lockhart produces more BBQ understanding than a morning in any Austin line — and the experience is entirely different, sitting in a century-old market eating BBQ that has been made the same way since before your parents were born.</p>`,
  },
  {
    id: 'post-027',
    slug: 'domain-north-austin-neighborhood-guide',
    title: "The Domain and North Austin: A Realistic Assessment",
    excerpt: "North Austin gets dismissed by people who love the central neighborhoods. Here's a more honest look at what the Domain area offers and who should actually be living there.",
    authorId: 'author-002',
    publishDate: '2024-10-07',
    category: 'Neighborhoods',
    tags: ['domain', 'north austin', 'neighborhoods', 'tech', 'suburban'],
    coverImage: 'https://picsum.photos/seed/blog-domain/1200/675',
    readingTime: 8,
    relatedListings: ['lifetime-fitness-domain'],
    relatedCategories: ['gyms-fitness', 'co-working-spaces'],
    content: `<p>The Domain gets dismissed frequently by Austin residents who identify as central-Austin people — it's too corporate, too sanitized, too much like every other mixed-use development near a tech campus. These criticisms are not entirely wrong. But they also miss the substantial number of people for whom North Austin represents the right trade-off, and the ways in which the Domain area has developed genuine character over fifteen years of operation.</p>

<h2>Who Should Actually Be in North Austin</h2>
<p>If you work at Apple, Amazon, Google, or any of the dozens of tech companies that have clustered in the corridor between the Domain and the 183/MoPac interchange, living in central Austin means a commute of 30-60 minutes each way. Living in North Austin means a 10-minute commute. The arithmetic is simple, and the professional who values their time makes the corresponding choice without apology.</p>

<h2>What the Domain Actually Has</h2>
<p>The Domain Northside retail center has matured over fifteen years into a genuinely functional urban retail environment with restaurants, bars, and nightlife that would qualify as strong in any Austin neighborhood — they just get discounted because of the corporate context. Life Time Fitness at the Domain is one of the best-equipped gyms in the city by any objective measure. The farmers market nearby is small but consistent.</p>

<h2>What It Lacks</h2>
<p>The spontaneity and the accident that makes the older central neighborhoods feel like community rather than real estate product. The vintage character of the buildings, the independent businesses that have been operating for decades, the sense that what you are experiencing emerged rather than was planned. These are real things that contribute to quality of life, and they are not present in the Domain in the way they are present in East Austin or Hyde Park.</p>

<h2>The Honest Conclusion</h2>
<p>Where you should live in Austin depends on what matters to you. For people who value commute time, modern construction, and access to North Austin's tech infrastructure, the Domain area is genuinely the right choice. For people who value walking urban neighborhoods, historic character, and the specific cultural assets that cluster in central Austin, the trade-off goes the other way. Both choices are rational; the dismissal of one by the other is usually more about identity than reasoning.</p>`,
  },
]

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((p) => p.category === category)
}
