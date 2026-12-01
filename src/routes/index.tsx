import { createFileRoute } from "@tanstack/react-router";
import { PrefsProvider } from "@/components/site/prefs";
import { About, Contact, Footer, Hero, Navbar, Portfolio, Services, Skills, Testimonials } from "@/components/site/Sections";
import { content } from "@/content/site";

const { title, description } = content.en.meta;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PrefsProvider>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <About />
        <Skills />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </PrefsProvider>
  );
}
