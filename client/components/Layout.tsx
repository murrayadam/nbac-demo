import { Link } from "react-router-dom";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F5cf20facd67a4839b30520b324538d7e%2F9ddece0bbcdd4767ad70312b0c6fda4b?format=webp&width=800&height=1200"
              alt="NBA Cares"
              className="h-12"
            />
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-primary font-medium text-sm"
            >
              Home
            </Link>
            <Link
              to="/programs"
              className="text-gray-700 hover:text-primary font-medium text-sm"
            >
              Programs
            </Link>
            <Link
              to="/community-partners"
              className="text-gray-700 hover:text-primary font-medium text-sm"
            >
              Community Partners
            </Link>
            <Link
              to="/news"
              className="text-gray-700 hover:text-primary font-medium text-sm"
            >
              News
            </Link>
            <Link
              to="/impact"
              className="text-gray-700 hover:text-primary font-medium text-sm"
            >
              Impact
            </Link>
            <Link
              to="/about"
              className="text-gray-700 hover:text-primary font-medium text-sm"
            >
              About
            </Link>
          </nav>
          <button className="md:hidden">
            <svg className="w-6 h-6" fill="none" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold text-white mb-4">About NBA Cares</h4>
            <p className="text-sm text-gray-400">
              The NBA Cares global community outreach program promotes youth
              education, family health and safety, and environmental initiatives.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Programs</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/programs" className="hover:text-primary">
                  All Programs
                </Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-primary">
                  Youth Education
                </Link>
              </li>
              <li>
                <Link to="/programs" className="hover:text-primary">
                  Community Health
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/news" className="hover:text-primary">
                  News & Stories
                </Link>
              </li>
              <li>
                <Link to="/impact" className="hover:text-primary">
                  Impact Report
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary">
                  Get Involved
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary">
                <span className="sr-only">Facebook</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-3 7h-1.924c-.615 0-1.076.252-1.076.889v1.111h3l-.514 3h-2.486v8h-3v-8h-2v-3h2v-.982c0-2.164 1.212-3.335 3.432-3.335.883 0 1.642.064 1.863.092v2.125z" />
                </svg>
              </a>
              <a href="#" className="hover:text-primary">
                <span className="sr-only">Twitter</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 002.856-3.708 9.957 9.957 0 01-2.828.856 4.957 4.957 0 00-8.618-4.53 4.967 4.967 0 00-1.52 6.231 14.07 14.07 0 01-10.25-5.144 4.93 4.93 0 001.523 6.574 4.903 4.903 0 01-2.25-.616c-.053 2.281 1.582 4.415 3.949 4.89a4.935 4.935 0 01-2.224.084 4.964 4.964 0 004.6 3.419A9.9 9.9 0 010 19.54a13.977 13.977 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
              <a href="#" className="hover:text-primary">
                <span className="sr-only">Instagram</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 6.627 5.373 12 12 12s12-5.373 12-12S18.627 0 12 0m0 2.25c5.383 0 9.75 4.367 9.75 9.75S17.383 21.75 12 21.75 2.25 17.383 2.25 12 6.617 2.25 12 2.25m3.75 4.575a1.5 1.5 0 100-3 1.5 1.5 0 000 3m-6.75 1.575A3.75 3.75 0 105 12a3.75 3.75 0 0012-3.75 3.75 3.75 0 000 7.5 3.75 3.75 0 000-7.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-sm text-gray-400">
            © {new Date().getFullYear()} National Basketball Association. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
