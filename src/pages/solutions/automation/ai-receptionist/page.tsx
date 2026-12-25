import ServicePage from '@/pages/solutions/services/ServicePage';
import ServiceDemo from '@/pages/solutions/services/ServiceDemo';
import { aiReceptionist } from '@/pages/solutions/services/content';

export default function AiReceptionistPage() {
  return <ServicePage content={aiReceptionist} demo={<ServiceDemo {...aiReceptionist} />} />;
}
