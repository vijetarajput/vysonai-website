import ServicePage from '@/pages/solutions/services/ServicePage';
import ServiceDemo from '@/pages/solutions/services/ServiceDemo';
import { whatsappAutomation } from '@/pages/solutions/services/content';

export default function WhatsappAutomationPage() {
  return <ServicePage content={whatsappAutomation} demo={<ServiceDemo {...whatsappAutomation} />} />;
}
