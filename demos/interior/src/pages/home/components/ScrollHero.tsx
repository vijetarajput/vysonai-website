import { useEffect, useState } from 'react';
import HeroDesktop from '@/pages/home/components/HeroDesktop';
import HeroMobile from '@/pages/home/components/HeroMobile';

const mq = () => window.matchMedia('(min-width: 768px)');

export default function ScrollHero() {
  const [isDesktop, setIsDesktop] = useState(() => mq().matches);

  useEffect(() => {
    const query = mq();
    const apply = () => setIsDesktop(query.matches);
    apply();
    query.addEventListener('change', apply);
    return () => query.removeEventListener('change', apply);
  }, []);

  return isDesktop ? <HeroDesktop /> : <HeroMobile />;
}