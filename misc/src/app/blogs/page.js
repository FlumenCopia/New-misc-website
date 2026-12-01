import { permanentRedirect } from 'next/navigation';

export default function BlogsPageRedirect() {
  permanentRedirect('/blog');
}
