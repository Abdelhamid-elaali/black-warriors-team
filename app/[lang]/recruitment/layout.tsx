import { pageMetadata } from '@/lib/site-metadata';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return pageMetadata(lang, '/recruitment', {
    title: 'Recruitment | BLACK WARRIORS',
    description: 'Find out how to apply to join BLACK WARRIORS and the Free Fire esports team.',
  });
}

export default function RecruitmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
