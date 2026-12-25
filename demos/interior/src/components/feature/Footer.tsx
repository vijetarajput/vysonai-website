import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { contact } from '@/mocks/site';

const localTime = () => new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' });

export default function Footer() {
  const [time, setTime] = useState(localTime());
  useEffect(() => {
    const t = window.setInterval(() => setTime(localTime()), 30000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <footer id="contact" className="bg-accent-500 text-background-50 px-4 md:px-12 py-20 md:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 flex flex-col justify-between gap-12">
          <div>
            <h3 className="t-h2 max-w-[560px]">{contact.name}</h3>
            <p className="t-body mt-5 max-w-sm text-background-50/80">{contact.tagline}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="flex flex-col gap-2">
              <span className="mono text-background-50/50 mb-1">Index</span>
              <a href={`${__BASE_PATH__}#intro`} className="mono link-line w-fit">Residential</a>
              <Link to="/projects" className="mono link-line w-fit">Projects</Link>
              <Link to="/inquiry" className="mono link-line w-fit">Inquiry</Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="mono text-background-50/50 mb-1">{contact.city}</span>
              <address className="mono not-italic">{contact.address[0]}<br />{contact.address[1]}</address>
              <a href={`mailto:${contact.email}`} className="mono link-line w-fit break-all">{contact.email}</a>
            </div>
            <div className="flex flex-col gap-2">
              <span className="mono text-background-50/50 mb-1">Social</span>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="mono link-line w-fit">Instagram</a>
            </div>
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 bg-background-50 text-foreground-950 p-6 md:p-10 flex flex-col gap-10">
          <div className="flex items-center justify-between gap-4">
            <span className="t-h3">Let&apos;s begin</span>
            <span className="mono flex gap-3"><span className="underline underline-offset-2">{contact.city}</span><span>{time}</span></span>
          </div>
          <ul className="flex flex-col">
            <li className="border-t border-foreground-950/10"><Link to="/inquiry" className="mono py-4 flex justify-between items-center cursor-pointer group">Start a project<span className="w-4 h-4 flex items-center justify-center transition-transform group-hover:translate-x-1"><i className="ri-arrow-right-line" /></span></Link></li>
            <li className="border-t border-foreground-950/10"><a href={contact.phoneHref} className="mono py-4 flex justify-between items-center cursor-pointer group">Call {contact.phone}<span className="w-4 h-4 flex items-center justify-center transition-transform group-hover:translate-x-1"><i className="ri-arrow-right-line" /></span></a></li>
            <li className="border-y border-foreground-950/10"><a href={`mailto:${contact.email}`} className="mono py-4 flex justify-between items-center cursor-pointer group">{contact.email}<span className="w-4 h-4 flex items-center justify-center transition-transform group-hover:translate-x-1"><i className="ri-arrow-right-line" /></span></a></li>
          </ul>
          <div className="flex items-end justify-between gap-4">
            <span className="font-heading text-[18px] uppercase tracking-[0.22em]">Atelier Noir</span>
            <span className="mono text-foreground-500">ATELIER NOIR ©2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}