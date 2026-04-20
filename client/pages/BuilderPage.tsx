import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Content, fetchOneEntry, isPreviewing } from "@builder.io/sdk-react";
import { customComponents } from "@/builder-registry";
import Layout from "@/components/Layout";
import NotFound from "@/pages/NotFound";

const BUILDER_API_KEY = import.meta.env.VITE_BUILDER_API_KEY as string;

export default function BuilderPage() {
  const location = useLocation();
  const [content, setContent] = useState<object | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetchOneEntry({
      model: "page",
      apiKey: BUILDER_API_KEY,
      userAttributes: { urlPath: location.pathname },
    }).then((data) => {
      if (data) {
        setContent(data);
        setNotFound(false);
      } else {
        setNotFound(true);
      }
    });
  }, [location.pathname]);

  if (notFound && !isPreviewing()) {
    return <NotFound />;
  }

  return (
    <Layout>
      <Content
        model="page"
        content={content}
        apiKey={BUILDER_API_KEY}
        customComponents={customComponents}
      />
    </Layout>
  );
}
