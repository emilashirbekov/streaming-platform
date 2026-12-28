'use client'

import { Button } from '@/app/shared/ui/kit/Button';
import { useTranslations } from 'next-intl'

export default function Home() {
  const t = useTranslations('Home')

  return (
    <main>
      <h1>{t('title')}</h1>
      <Button variant={'link'}>Button</Button>
    </main>
  );
}
