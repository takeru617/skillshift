import { useTranslation } from 'react-i18next';
import { type Policy } from './PrivacyPolicy';

export const usePolicies = (): Policy[] => {
  const { t } = useTranslation();

  const sections = t('privacyPolicy.sections', { returnObjects: true }) as Policy[];

  return sections;
};
