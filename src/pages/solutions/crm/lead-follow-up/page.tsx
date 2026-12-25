import FollowUpDemo from '@/pages/solutions/services/FollowUpDemo';
import ServicePage from '@/pages/solutions/services/ServicePage';
import { leadFollowUp } from '@/pages/solutions/services/crmContent';

export default function LeadFollowUpPage() {
  return <ServicePage content={leadFollowUp} demo={<FollowUpDemo />} />;
}
