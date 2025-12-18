import { type About } from './About';
import { AboutIcon1 } from '../../../assets/icons/about/AboutIcon1';
import { AboutIcon2 } from '../../../assets/icons/about/AboutIcon2';
import { AboutIcon3 } from '../../../assets/icons/about/AboutIcon3';
import { useTranslation } from 'react-i18next';
import type { ReactNode } from 'react';

export interface About {
  id: number;
  icon: ReactNode;
  title: string;
  text: string;
}

export const useAboutCards = (): About[] => {
  const { t } = useTranslation();

  return [
    {
      id: 1,
      icon: <AboutIcon1 />,
      title: t('about.cards.0.title'),
      text: t('about.cards.0.text'),
    },
    {
      id: 2,
      icon: <AboutIcon2 />,
      title: t('about.cards.1.title'),
      text: t('about.cards.1.text'),
    },
    {
      id: 3,
      icon: <AboutIcon3 />,
      title: t('about.cards.2.title'),
      text: t('about.cards.2.text'),
    },
  ];
};
