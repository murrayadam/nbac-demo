import Layout from "@/components/Layout";
import { Link } from "react-router-dom";

export default function Index() {
  const communityNews = [
    {
      title: "Ryan Rollins Friendsgiving",
      image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2026/04/20251121-Ryan-Rollins-Friendsgiving-AH-000248-540x405.jpg",
    },
    {
      title: "Pelicans Help Beautify New Orleans",
      image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2026/03/pelicans-nba-green-540x405.jpg",
    },
    {
      title: "Grizzlies Bring Smiles",
      image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2026/01/01172026_Grizzlies-Cares_Murphy_0635-540x405.jpg",
    },
    {
      title: "Heat Honor MLK Legacy",
      image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2026/01/RALV0327-540x405.jpg",
    },
    {
      title: "NBA Cares 20th Anniversary",
      image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2025/10/GettyImages-79788560-540x405.jpg",
    },
    {
      title: "Thunder Give Back Initiative",
      image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2026/03/9-260311_JIMMYDO_RFBOK_0110-540x405.jpg",
    },
  ];

  const pushingForwardInitiatives = [
    {
      title: "WNBA",
      image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2026/04/wnba-pushing-forward-vegas-finals.jpg",
    },
    {
      title: "NBA G League",
      image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/g-league-tile-5.jpg",
    },
    {
      title: "NBA 2K League",
      image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2026/04/nba2kl-pill.jpg",
    },
    {
      title: "Basketball Africa League",
      image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/bal-tile.jpg",
    },
    {
      title: "Jr. NBA/Jr. WNBA",
      image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/jr-nba-tile-6.jpg",
    },
    {
      title: "NBA x HBCUs",
      image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2026/04/hbcu-pushing-forward-north-carolinia-at.jpg",
    },
    {
      title: "NBA Foundation",
      image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/nba-foundation-tile-5.jpg",
    },
    {
      title: "Social Justice Coalition",
      image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/social-justice-coalition-tile-2.jpg",
    },
  ];

  return (
    <Layout>
      {/* State Farm Assist Tracker Hero */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-block bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold mb-4">
                State Farm Assist Tracker
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                Helping Our Community
              </h1>
              <p className="text-lg text-gray-700 mb-6">
                The State Farm Assist Tracker brings together the NBA family to
                provide comprehensive support and resources to our communities.
              </p>
              <button className="bg-primary text-white px-8 py-3 rounded font-semibold hover:bg-primary/90 transition">
                Learn More
              </button>
            </div>
            <div className="hidden md:flex items-center justify-center">
              <img
                src="https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2026/02/02122026_NBA-Cares-State-Farm-Assist-Tracker-Legacy-Project-Dedication_AC1_9805-scaled.jpg"
                alt="State Farm Assist Tracker"
                className="w-full h-80 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Community News Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-5xl md:text-6xl font-bold text-center mb-6">
              Community News
            </h2>
            <p className="text-center text-gray-600 max-w-2xl mx-auto">
              Stay updated with the latest stories from NBA Cares initiatives
              around the country and the world.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {communityNews.map((news, idx) => (
              <div
                key={idx}
                className="bg-gray-900 text-white rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer group"
              >
                <div className="h-48 bg-gray-700 relative overflow-hidden">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg group-hover:text-primary transition">
                    {news.title}
                  </h3>
                  <p className="text-sm text-gray-400 mt-2">
                    Read about the impact NBA Cares is making in communities
                    across the nation.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NBA All Star Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-12">
            NBA All-Star 2025
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-sm">
              <h3 className="text-3xl font-bold text-primary mb-4">
                All-Star Weekend
              </h3>
              <p className="text-gray-700 mb-4">
                Join us for NBA All-Star Weekend 2025, featuring special NBA
                Cares initiatives and community engagement events.
              </p>
              <button className="text-primary font-semibold hover:text-primary/80">
                Learn More →
              </button>
            </div>
            <div className="rounded-lg overflow-hidden">
              <img
                src="https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2026/02/nba-all-star-star-logo-2026.jpg"
                alt="NBA All-Star 2026"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Programs Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-5xl md:text-6xl font-bold text-center mb-6">
              Our Programs
            </h2>
            <p className="text-center text-gray-600 max-w-2xl mx-auto">
              NBA Cares is committed to youth education, family health and safety,
              and environmental initiatives.
            </p>
          </div>

          {/* Key Initiatives */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold mb-8 text-center">Key Initiatives</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Civic Engagement",
                  image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2025/03/GettyImages-1779443032-540x405.jpg",
                },
                {
                  title: "NBA Green",
                  image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/05/IMG_9836-540x405.jpg",
                },
                {
                  title: "NBA Total Health",
                  image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2025/03/CFA00222-540x405.jpg",
                },
              ].map((program, idx) => (
                <Link
                  key={idx}
                  to="/programs"
                  className="group relative h-64 rounded-lg overflow-hidden hover:shadow-lg transition"
                >
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6">
                    <h3 className="font-bold text-2xl text-white mb-3 uppercase tracking-tight">
                      {program.title}
                    </h3>
                    <p className="text-primary font-semibold flex items-center gap-2">
                      Learn more <span className="text-lg">➜</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Key Programs */}
          <div>
            <h3 className="text-3xl font-bold mb-8 text-center">Key Programs</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Building Bridges Through Basketball",
                  image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2025/05/BBTB_7-540x405.jpg",
                },
                {
                  title: "HBCUs",
                  image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2025/05/GettyImages-2201544823-540x405.jpg",
                },
                {
                  title: "Kareem Abdul-Jabbar Social Justice Champion Award",
                  image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2025/05/GettyImages-2213322287-540x405.jpg",
                },
                {
                  title: "NBA Cares Bob Lanier Community Assist Award",
                  image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/05/02-18-2025-Harrison-Barnes-Speaking-to-St.-Philips-College-250000-Check-Presentation-540x405.jpg",
                },
                {
                  title: "Black History Month",
                  image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2025/05/GettyImages-2198572750-540x405.jpg",
                },
                {
                  title: "MLK",
                  image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2025/05/GettyImages-2194435930-540x405.jpg",
                },
                {
                  title: "Hoops For Troops",
                  image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/06/02162025_AllStarGame_Garrabrant_0911-540x405.jpg",
                },
                {
                  title: "NBA Math Hoops",
                  image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/05/math-hoops-program-tile.jpg",
                },
                {
                  title: "NBA Cares State Farm Assist Tracker",
                  image: "https://ak-static.cms.nba.com/wp-content/uploads/sites/144/2023/05/assist-tracker-program-tile.jpg",
                },
              ].map((program, idx) => (
                <Link
                  key={idx}
                  to="/programs"
                  className="group relative h-64 rounded-lg overflow-hidden hover:shadow-lg transition"
                >
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6">
                    <h3 className="font-bold text-2xl text-white mb-3 uppercase tracking-tight">
                      {program.title}
                    </h3>
                    <p className="text-primary font-semibold flex items-center gap-2">
                      Learn more <span className="text-lg">➜</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pushing Forward Section */}
      <section className="bg-secondary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-5xl md:text-7xl font-bold mb-6">
              Pushing Forward On All Fronts
            </h2>
            <p className="text-lg text-blue-100 max-w-2xl">
              NBA Cares is committed to making a meaningful impact across all
              aspects of community life. Learn about our comprehensive initiatives
              and how we're pushing forward together.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {pushingForwardInitiatives.map((initiative, idx) => (
              <div
                key={idx}
                className="aspect-square rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer group relative"
              >
                <img
                  src={initiative.image}
                  alt={initiative.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition flex items-end p-3">
                  <span className="text-white font-semibold text-sm">
                    {initiative.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">Get Involved</h2>
          <p className="text-lg text-gray-300 mb-8">
            There are many ways to support NBA Cares and make a difference in your
            community. Whether you're a player, team, or fan, we welcome your
            participation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary text-white px-8 py-3 rounded font-semibold hover:bg-primary/90 transition">
              Learn More
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded font-semibold hover:bg-white hover:text-gray-900 transition">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
