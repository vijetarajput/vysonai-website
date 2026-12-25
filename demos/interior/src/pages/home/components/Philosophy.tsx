import { useRef } from 'react';
import useReveal from '@/hooks/useReveal';
import { chapters, teamImage } from '@/mocks/site';

export default function Philosophy() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <section ref={ref} id="philosophy" className="relative overflow-hidden text-background-50">
      <img src={chapters[1].image} alt="Warm dining room in an Ahmedabad home by ATELIER NOIR" title="ATELIER NOIR — Ahmedabad residential interior" className="absolute inset-0 w-full h-full object-cover object-top" />
      <div className="absolute inset-0 bg-black/45" />
      <div className="relative px-4 md:px-12 py-24 md:py-36 flex flex-col items-center">
        <div className="w-full max-w-[600px]">
          <h2 className="t-h2">
            <span className="block">Design as</span>
            <span className="block text-right">a Way of Life</span>
          </h2>
          <div data-clip className="mt-12 md:mt-16 w-full h-[62vh] md:h-[720px] overflow-hidden">
            <img src={teamImage} alt="The ATELIER NOIR studio team in Ahmedabad" title="ATELIER NOIR design team, Ahmedabad" className="w-full h-full object-cover object-top" />
          </div>
          <div data-fade className="t-body mt-12 space-y-5 text-background-50/90 max-w-[540px]">
            <p>We believe a room is only finished when it feels lived in. Every project begins with long conversations about how our clients actually spend their days — where the morning tea is had, where the children do their homework, which corner catches the last of the western light.</p>
            <p>What follows is patient, material-led work: lime plaster mixed on site, teak detailed by hand, stone chosen from the quarry floor. The result is design that feels inevitable — rooms that could not belong to anyone else, in any other city.</p>
          </div>
          <p data-fade className="mono mt-10 text-background-50/80">22 Years of Practice — Ahmedabad</p>
        </div>
      </div>
    </section>
  );
}