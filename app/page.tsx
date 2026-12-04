import fs from 'node:fs';
import path from 'node:path';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { ProjectsSection } from '@/components/ProjectsSection';
import { Experience } from '@/components/Experience';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

/**
 * Finds project screenshots in public/images/projects/.
 * Name a file after the project id (e.g. villa-i-beach-hotel.jpg) and it
 * replaces that project's generated cover automatically.
 */
function findProjectImages(): Record<string, string> {
  const dir = path.join(process.cwd(), 'public', 'images', 'projects');
  if (!fs.existsSync(dir)) return {};
  const images: Record<string, string> = {};
  for (const file of fs.readdirSync(dir)) {
    const { name, ext } = path.parse(file);
    if (/^\.(png|jpe?g|webp|avif)$/i.test(ext)) images[name] = `/images/projects/${encodeURIComponent(file)}`;
  }
  return images;
}

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <ProjectsSection images={findProjectImages()} />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}
