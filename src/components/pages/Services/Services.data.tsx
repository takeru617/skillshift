import { type Services } from './Services';
import { Services1 } from '../../../assets/icons/services/Services1';
import { Services2 } from '../../../assets/icons/services/Services2';
import { Services3 } from '../../../assets/icons/services/Services3';
import { useTranslation } from 'react-i18next';
import type { ReactNode } from 'react';

export interface Services {
  id: number;
  icon: ReactNode;
  title: string;
  text: string;
}

export const useServices = (): Services[] => {
  const { t } = useTranslation();

  return [
    {
      id: 1,
      icon: <Services1 />,
      title: t('services.steps.0.title'),
      text: t('services.steps.0.text'),
    },
    {
      id: 2,
      icon: <Services2 />,
      title: t('services.steps.1.title'),
      text: t('services.steps.1.text'),
    },
    {
      id: 3,
      icon: <Services3 />,
      title: t('services.steps.2.title'),
      text: t('services.steps.2.text'),
    },
  ];
};
