import Layout from "@/components/Layout";

export default function About() {
  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center max-w-2xl px-4">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            About NBA Cares
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            This page is being developed. Tell the assistant to generate the
            About page content to learn more about the NBA Cares mission, vision,
            and how to get involved.
          </p>
          <div className="inline-block">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <span className="text-4xl">ℹ️</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
