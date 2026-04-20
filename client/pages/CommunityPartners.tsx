import Layout from "@/components/Layout";

const partners = [
  { name: "American Cancer Society", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/american-cancer-society.png", url: "https://www.cancer.org/" },
  { name: "American India Foundation", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/america-india-foundation.png", url: "https://aif.org/" },
  { name: "American Red Cross", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/red-cross.png", url: "https://www.redcross.org/donate/cm/nbacares-pub.html" },
  { name: "Arbor Day Foundation", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/05/Logo_ArborDayFoundation_Forest_RGB_3000x765_Hz.png", url: "https://www.arborday.org/" },
  { name: "Athlete Ally", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/athlete-ally.png", url: "https://www.athleteally.org/" },
  { name: "Autism Speaks", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/autism-speaks.png", url: "https://www.autismspeaks.org/" },
  { name: "Beyond Sport", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/BeyondSport_Logo_POSITIVE_GREEN-3.png", url: "https://www.beyondsport.org/" },
  { name: "Big Brothers Big Sisters of America", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/bbbs.png", url: "https://www.bbbs.org/" },
  { name: "Black Women's Health Imperative", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/black-womens-health-imperative.png", url: "https://bwhi.org/" },
  { name: "Boys & Girls Clubs of America", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/bgca.png", url: "https://www.bgca.org/" },
  { name: "Bright Pink", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/brightpink.png", url: "https://www.bebrightpink.org/" },
  { name: "CDC Foundation", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/cdc-foundation.png", url: "https://www.cdcfoundation.org/" },
  { name: "Child Mind Institute", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/child-mind-institute.png", url: "https://childmind.org/" },
  { name: "Clever Carbon", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/05/clever-carbon-green-partner.png", url: "https://www.clevercarbon.io/" },
  { name: "Covenant House", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/covenant-house.png", url: "https://www.covenanthouse.org/" },
  { name: "Crisis Text Line", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/crisis-text-line.png", url: "https://www.crisistextline.org/" },
  { name: "Delivering Good", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/delivering-good.png", url: "https://deliveringgood.org/" },
  { name: "Direct Relief", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/direct-relief.png", url: "https://www.directrelief.org/" },
  { name: "Dual Language Middle School", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/dlms.png", url: "https://www.duallanguagemiddleschool.org/" },
  { name: "Equal Justice Initiative", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/equal-justice-initiative.png", url: "https://eji.org/" },
  { name: "GLAAD", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/glaad.png", url: "https://www.glaad.org/" },
  { name: "Global Citizen", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/global-citizen.png", url: "https://www.globalcitizen.org/" },
  { name: "Glisten", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/glisten-logo-color-black.png", url: "https://glisten.org/" },
  { name: "Goodr", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/goodr.png", url: "https://goodr.co/" },
  { name: "Green Sports Alliance", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/05/gsa-green-partner.png", url: "https://greensportsalliance.org/" },
  { name: "HandsOn Network", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/hands-on-network.png", url: "https://www.handsonnetwork.org/" },
  { name: "Heart of America", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/heart-of-america.png", url: "https://www.heartofamerica.org/" },
  { name: "Hoops4Hope", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/hoops4hope.png", url: "https://www.hoops4hope.org/" },
  { name: "Jersey Cares", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/jersey-cares-1.png", url: "https://www.jerseycares.org/" },
  { name: "KultureCity", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/kulture-city.png", url: "https://www.kulturecity.org/" },
  { name: "Learn Fresh", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/learn-fresh.png", url: "https://www.learnfresh.org/" },
  { name: "Lustgarten Foundation", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/lustgarten-foundation.png", url: "https://www.lustgarten.org/" },
  { name: "Make-A-Wish", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/make-a-wish.png", url: "https://wish.org/" },
  { name: "Matthew Shepard Foundation", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/matthew-shepard-foundation.png", url: "https://www.matthewshepard.org/" },
  { name: "MENTOR", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/mentor.png", url: "https://www.mentoring.org/" },
  { name: "National Civil Rights Museum", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/national-civil-rights-museum.png", url: "https://www.civilrightsmuseum.org/" },
  { name: "NEEF", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/05/neef-green-partner.png", url: "https://www.neefusa.org/" },
  { name: "New York Cares", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/new-york-cares-2.png", url: "https://www.newyorkcares.org/" },
  { name: "TAPS", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/taps-2.png", url: "https://www.taps.org/" },
  { name: "Team Rubicon", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/TeamRubicon_2023logo_primary_grey-red_cmyk.png", url: "https://teamrubiconusa.org/" },
  { name: "The V Foundation For Cancer Research", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/jimmy-v-foundation.png", url: "https://www.jimmyv.org/" },
  { name: "USO", logo: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/uso.png", url: "https://www.uso.org/" },
];

export default function CommunityPartners() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img
          src="https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/special-olympics-partners-scaled.jpg"
          alt="Community Partners"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="text-white text-5xl md:text-7xl font-bold text-center px-4">
            Community Partners
          </h1>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold text-secondary mb-6">
                Community Partners
              </h2>
              <p className="text-gray-700 text-base leading-relaxed">
                NBA Cares is built on a foundation of strong partnerships with
                internationally-recognized community organizations, which continue
                to positively impact lives around the world. These strategically
                aligned partnerships provide the NBA and its teams and players
                with ample opportunity to address a variety of social issues.
                Learn more about our community partners and how you can get
                involved with their efforts today!
              </p>
            </div>
            <div className="rounded-lg overflow-hidden">
              <img
                src="https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2025/03/02142025_NBA-Cares-DOS-and-Legacy-Projects-at-Marin-Food-Bank_IMG_0326-scaled.jpg"
                alt="NBA Cares Community Partners"
                className="w-full h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Realize The Dream Feature */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex items-center justify-center">
              <img
                src="https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2025/03/67632bca0a92f6a6c3bcb0e9_RTD_Logo_RGB_Purple.png"
                alt="Realize The Dream"
                className="max-w-xs w-full"
              />
            </div>
            <div>
              <h2 className="text-5xl md:text-6xl font-bold text-secondary mb-6">
                Realize The Dream
              </h2>
              <p className="text-gray-700 text-base leading-relaxed mb-4">
                <a
                  href="http://www.realizethedream.org/partners/nba"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-secondary hover:underline"
                >
                  Realize the Dream
                </a>{" "}
                is a national movement inspired by Dr. Martin Luther King Jr.'s
                vision of the Beloved Community — a society rooted in justice,
                equality, and love for all. The aim is to unite Americans across
                divides through{" "}
                <strong>100 million hours of service by 2029</strong>, the 100th
                anniversary of Martin Luther King Jr.'s birthday. The goal is to
                foster a culture of connection, empathy, and collective action.
                The NBA is a proud partner of this initiative.
              </p>
              <p className="text-gray-700 text-base leading-relaxed">
                We are asking fans, employees, teams and players to help us
                collectively reach this goal by{" "}
                <a
                  href="http://www.realizethedream.org/partners/nba"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-secondary hover:underline"
                >
                  volunteering through service opportunities available here
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Logos Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-4 text-secondary">
            Partners
          </h2>
          <p className="text-center text-gray-500 mb-12 text-sm">
            Click a partner logo to learn more
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {partners.map((partner) => (
              <li key={partner.name}>
                <a
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={partner.name}
                  className="flex items-center justify-center p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md hover:border-gray-300 transition h-28"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-16 max-w-full object-contain"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Layout>
  );
}
