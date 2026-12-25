import { webProjects } from '@/mocks/vyson';
import ServicePage from '@/pages/solutions/services/ServicePage';
import WebsiteDemo from '@/pages/solutions/services/WebsiteDemo';
import { threeDWebsites } from '@/pages/solutions/services/websiteContent';
import SitePreview from '../components/SitePreview';

const openableProjects = webProjects.filter((project) => project.url);

export default function ThreeDWebsitesPage() {
  return (
    <ServicePage content={threeDWebsites} demo={<WebsiteDemo />}>
      {openableProjects.length > 0 && (
        <section className="relative w-full border-t border-white/10 bg-night-950 py-14 md:py-16">
          <div className="px-6 md:px-16 lg:px-28">
            <h2 className="font-serif text-[1.8rem] md:text-[2.1rem] leading-[1.14] font-bold text-white tracking-tight">
              Open a website and try it
            </h2>
            <p className="mt-3 text-[14px] leading-[1.8] text-slate-300">
              Standard website demos we have built for different businesses. 3D and AI can be added to any of them.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {openableProjects.map((project) => (
                <div key={project.no}>
                  <SitePreview project={project} />
                  <h3 className="mt-4 text-[15px] font-medium text-white">{project.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </ServicePage>
  );
}
