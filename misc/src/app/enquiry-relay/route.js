import { handleEnquiryRelay } from '@/lib/enquiryRelay';

export async function POST(request) {
  return handleEnquiryRelay(request);
}
