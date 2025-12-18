import { useTranslation } from 'react-i18next';
import { type Offer } from './PublicOffer';

export const useOffers = (): Offer[] => {
  const { t } = useTranslation();

  const sections = t('publicOffer.sections', { returnObjects: true }) as Offer[];

  return sections;
};
