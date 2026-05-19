import { Neighborhood } from '@/types'

export const neighborhoods: Neighborhood[] = [
  {
    id: 'nbhd-001',
    slug: 'east-austin',
    name: 'East Austin',
    description:
      "East Austin has undergone one of the most dramatic transformations in the city's history, evolving from a historically Black and Latino working-class neighborhood into a nationally recognized hub for food, nightlife, and creative industry. The tension between old East Austin and the new is still palpable — you can walk from a decades-old taqueria to a $17 cocktail bar in under a minute. Cesar Chavez and East 6th are the two main arteries, each packed with independent restaurants, galleries, and bars that draw crowds from across the city every weekend. Despite the rapid change, the neighborhood still has a grit and originality that keeps it ahead of everywhere else.",
    zipCodes: ['78702'],
    image: 'https://picsum.photos/seed/east-austin/800/600',
    highlights: [
      'Dense independent restaurant and bar scene',
      'Active arts and gallery corridor on East 6th',
      'Some of the best taco trucks in the city',
      'Live music spilling out of patios nightly',
      'Walkable blocks lined with murals and public art',
      "Home to Austin's most-talked-about new openings",
    ],
  },
  {
    id: 'nbhd-002',
    slug: 'south-congress',
    name: 'South Congress',
    description:
      "South Congress Avenue — SoCo to anyone who lives here — is the postcard version of Austin, a mile-long strip of vintage boutiques, acclaimed restaurants, and music venues that captures the city's keep-it-weird spirit in a walkable stretch. The view north toward the Capitol dome from the center of the street is one of the defining images of Austin, and locals use it as an informal measuring stick for how much the city has changed. The neighborhood that flanks the avenue mixes longtime residents in craftsman bungalows with a flood of newcomers drawn by the proximity to both downtown and Zilker Park. Food-wise, it remains one of the strongest stretches in the city, with everything from José Valera's tacos to high-concept dinner destinations.",
    zipCodes: ['78704'],
    image: 'https://picsum.photos/seed/south-congress/800/600',
    highlights: [
      'Iconic SoCo strip with boutiques and restaurants',
      'Clear sightline to the Texas State Capitol',
      'Walking distance to Zilker Park and Barton Springs',
      'Strong brunch and weekend café culture',
      'Independent retail that has largely resisted chain takeover',
      'Frequent street festivals and community events',
    ],
  },
  {
    id: 'nbhd-003',
    slug: 'hyde-park',
    name: 'Hyde Park',
    description:
      "Hyde Park is the closest thing Austin has to a timeless neighborhood — a tree-canopied grid of early-twentieth-century homes that has maintained its character through every wave of the city's growth. Developed as Austin's first planned suburb in the 1890s, it sits north of UT's campus and retains a bookish, unhurried energy that sets it apart from trendier parts of town. Duval Street is the commercial heart, anchored by coffee shops, a hardware store, and restaurants that cater to professors, long-term residents, and students alike. It's the kind of neighborhood where everyone seems to know their neighbors and the dog's name.",
    zipCodes: ['78751'],
    image: 'https://picsum.photos/seed/hyde-park/800/600',
    highlights: [
      'Some of the oldest residential architecture in Austin',
      'Quiet, canopied streets ideal for walking and cycling',
      'Proximity to UT Austin campus and intellectual culture',
      'Neighborhood staples that have operated for decades',
      'Low-key dining scene on Duval Street',
      'Strong sense of long-term community identity',
    ],
  },
  {
    id: 'nbhd-004',
    slug: 'north-loop',
    name: 'North Loop',
    description:
      "North Loop has carved out an identity as Austin's DIY cultural district — a compact stretch of North Loop Boulevard lined with vintage and antique shops, independent record stores, and no-frills neighborhood bars that feel decades removed from the sheen of South Congress. The crowd here skews creative: tattoo artists, musicians, zine makers, and the kind of people who still own turntables and care deeply about which vintage shop just got new stock. It's one of the last parts of central Austin that feels genuinely rough around the edges, and locals work hard to keep it that way. The food options are modest but fiercely loved, including a handful of taco spots that consistently appear on best-of lists despite never seeking the spotlight.",
    zipCodes: ['78751'],
    image: 'https://picsum.photos/seed/north-loop/800/600',
    highlights: [
      'Concentration of vintage and antique shops',
      'Independent record stores and underground music culture',
      'DIY and zine scene with community bulletin-board energy',
      'Neighborhood bars that predate the Austin boom',
      'Affordable eats with outsized local reputations',
      'One of the last central Austin stretches with real grit',
    ],
  },
  {
    id: 'nbhd-005',
    slug: 'mueller',
    name: 'Mueller',
    description:
      "Mueller is Austin's great urban planning experiment — a master-planned community built on the footprint of the old Robert Mueller Municipal Airport, designed from scratch with walkability, mixed income, and sustainability baked into every block. It has delivered on most of its promises: the farmers market on Sunday mornings is one of the best in the city, the parks are immaculate, and the mix of townhomes, apartments, and retail clusters actually works as intended. The neighborhood attracts a young professional and family demographic that values being able to walk to coffee, school, and the pediatrician without getting in a car. It can feel almost too planned compared to Austin's scrappier corners, but what it lacks in accident it makes up for in livability.",
    zipCodes: ['78723'],
    image: 'https://picsum.photos/seed/mueller/800/600',
    highlights: [
      'Award-winning Sunday farmers market',
      'Highly walkable master-planned street grid',
      'Mixed-use development with coffee, retail, and dining steps from homes',
      'Family-friendly parks and open green spaces',
      'Proximity to Dell Children\'s Medical Center',
      'Strong neighborhood association and community programming',
    ],
  },
  {
    id: 'nbhd-006',
    slug: 'barton-hills',
    name: 'Barton Hills',
    description:
      "Barton Hills climbs away from the Colorado River into a wooded, topographically dramatic neighborhood that feels more like a Hill Country retreat than a city precinct. Streets twist through live oak groves and limestone outcroppings, and the proximity to Barton Springs Pool means residents have one of the best natural swimming holes in the country effectively in their backyard. The housing stock skews mid-century modern — flat roofs, big windows, wide carports — and the neighborhood has attracted architects, artists, and outdoors-obsessed professionals who value quiet over nightlife. Groceries and dining require a short drive, but for those who want trees, birds, and a cold spring swim before work, no neighborhood in Austin competes.",
    zipCodes: ['78704'],
    image: 'https://picsum.photos/seed/barton-hills/800/600',
    highlights: [
      'Walking distance to Barton Springs Pool',
      'Heavily wooded streets with live oak canopy',
      'Mid-century modern residential architecture',
      'Access to Barton Creek Greenbelt trail system',
      'Quiet, low-traffic residential character',
      'Strong appeal to outdoor enthusiasts and nature lovers',
    ],
  },
  {
    id: 'nbhd-007',
    slug: 'downtown',
    name: 'Downtown',
    description:
      "Downtown Austin is a city of competing realities layered on top of each other: the tourist corridor of Dirty Sixth, the upscale cocktail bars and restaurants of Rainey Street, the gleaming office towers of the central business district, and the historic Congress Avenue that ties it all to the Capitol. It has transformed dramatically over the past two decades, with high-rise residential towers absorbing thousands of new residents who want to be in the center of the action. Nightlife, dining, and live music are all within walking distance, and the city's most significant cultural venues — the Long Center, ACL Live, Moody Center — are either in or adjacent to downtown. The trade-off is price, noise, and the logistical chaos of a city that still hasn't fully figured out how to move people through its core.",
    zipCodes: ['78701'],
    image: 'https://picsum.photos/seed/downtown/800/600',
    highlights: [
      '6th Street entertainment district and live music venues',
      'Rainey Street bar and restaurant corridor',
      'Texas State Capitol and government district',
      'Congress Avenue pedestrian and cycling improvements',
      'High-rise residential with walkable access to everything',
      'Lady Bird Lake waterfront trail access',
    ],
  },
  {
    id: 'nbhd-008',
    slug: 'zilker',
    name: 'Zilker',
    description:
      "The Zilker neighborhood takes its identity from the 350-acre park at its center, and that park shapes how everyone here lives — weekends are organized around early morning runs on the Lady Bird Lake trail, afternoon dips in Barton Springs, and evenings at the outdoor stage where ACL Fest happens every October. The streets around the park are a mix of well-loved ranch homes and newer infill construction, heavily shaded by mature trees that make the neighborhood feel insulated from the rest of the city. South Lamar Boulevard forms the eastern boundary, providing access to a strong lineup of restaurants, bars, and music venues without requiring residents to go far. It's one of the most coveted zip codes in Austin, and the home prices reflect it.",
    zipCodes: ['78703'],
    image: 'https://picsum.photos/seed/zilker/800/600',
    highlights: [
      'Direct access to Zilker Metropolitan Park',
      'Barton Springs Pool within walking distance',
      'Lady Bird Lake trail at the neighborhood\'s edge',
      'ACL Music Festival held in the park every October',
      'South Lamar dining and nightlife corridor nearby',
      'Heavily canopied residential streets',
    ],
  },
  {
    id: 'nbhd-009',
    slug: 'travis-heights',
    name: 'Travis Heights',
    description:
      "Travis Heights sits on elevated ground just south of the Colorado River, a neighborhood of craftsman bungalows and cottage-style homes that looks out over the downtown skyline from hilltop vantage points that feel almost surreal in a flat Texas city. It's one of Austin's oldest neighborhoods south of the river, and its grid of tree-shaded streets has attracted artists, writers, and longtime Austinites who want proximity to downtown without living inside it. Big Stacy and Little Stacy parks provide outdoor space and a community pool that has been a neighborhood gathering place for generations. South Congress is steps away for dining and shopping, but Travis Heights itself is deliberately quiet — more porch swings and front-yard conversations than bar crawls.",
    zipCodes: ['78704'],
    image: 'https://picsum.photos/seed/travis-heights/800/600',
    highlights: [
      'Hillside views of the downtown Austin skyline',
      'Historic craftsman and cottage residential architecture',
      'Big Stacy and Little Stacy parks with community pools',
      'Walking distance to South Congress',
      'Quiet, pedestrian-friendly streets',
      'Long-established neighborhood with strong identity',
    ],
  },
  {
    id: 'nbhd-010',
    slug: 'rosedale',
    name: 'Rosedale',
    description:
      "Rosedale is where old Austin money settled and stayed — a neighborhood of substantial homes under enormous live oaks, with good public schools, low crime, and a studied absence of the trendiness that has swept through other central neighborhoods. It was developed in the 1920s and 1930s, and many of its Tudor revival and colonial homes have been in the same families for two or three generations. The commercial heart along 45th Street is low-key: a wine shop, a pharmacy, a handful of longtime restaurants that don't need to advertise because their regulars are enough. It's a neighborhood that requires no explanation to longtime Austinites — everyone knows what Rosedale means and what it costs.",
    zipCodes: ['78756'],
    image: 'https://picsum.photos/seed/rosedale/800/600',
    highlights: [
      'Highly rated Austin ISD elementary schools',
      'Mature live oak tree canopy on wide residential lots',
      'Early-twentieth-century Tudor and colonial architecture',
      'Low-traffic streets with strong neighborhood watch culture',
      'Convenient access to 45th Street shops and services',
      'Close proximity to Triangle development and Domain corridor',
    ],
  },
  {
    id: 'nbhd-011',
    slug: 'cherrywood',
    name: 'Cherrywood',
    description:
      "Cherrywood is East Austin's quieter, more residential counterpart — a neighborhood of small bungalows and duplexes just east of the UT campus that has always attracted artists, musicians, and academics who want to be close to the action without being in the middle of it. Quack's Bakery on 43rd Street is a neighborhood institution, the kind of place where regulars have the same table every morning and the staff knows everyone's order. The neighborhood hosts a beloved holiday home tour every December and a yard-sale crawl in the spring that draws the whole east side. It's unpretentious in the best Austin tradition — genuinely weird, genuinely welcoming, and genuinely resistant to being packaged for anyone's consumption.",
    zipCodes: ['78722'],
    image: 'https://picsum.photos/seed/cherrywood/800/600',
    highlights: [
      'Quack\'s Bakery and Café as the neighborhood anchor',
      'Strong artist and musician residential community',
      'Annual Cherrywood Art Fair and holiday home tour',
      'Bungalow and duplex housing stock from the mid-twentieth century',
      'Walking distance to UT and East Austin dining',
      'Genuine neighborhood character with no aspirations to be trendy',
    ],
  },
  {
    id: 'nbhd-012',
    slug: 'domain',
    name: 'Domain',
    description:
      "The Domain is North Austin's answer to a city center — a corporate-built mixed-use development that has grown into a genuine urban district complete with high-rise apartments, a full-service hotel, and a retail and restaurant lineup that rivals anything in central Austin. Apple's Austin campus anchors the tech employment base, and the surrounding blocks have filled with the offices of dozens of major companies that followed, creating one of the densest concentrations of tech workers in any American city outside Silicon Valley. The neighborhood has a polished, slightly sanitized quality compared to central Austin, but the dining and nightlife options have matured considerably, and residents who work north have traded authenticity for convenience — short commutes, new construction, and amenities that central Austin can't always match.",
    zipCodes: ['78758'],
    image: 'https://picsum.photos/seed/domain/800/600',
    highlights: [
      'Apple Austin campus and major tech employer cluster',
      'Upscale shopping at the Domain Northside retail center',
      'Walkable mixed-use development with restaurants and nightlife',
      'New construction high-rise residential with modern amenities',
      'Direct access to North Lamar Boulevard corridor',
      'Gold\'s Gym, Equinox, and boutique fitness options nearby',
    ],
  },
]

export function getNeighborhoodBySlug(slug: string): Neighborhood | undefined {
  return neighborhoods.find((neighborhood) => neighborhood.slug === slug)
}
