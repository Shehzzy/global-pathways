import { useEffect } from 'react';
import { company } from '../data/site';

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${company.name}` : `${company.name} | Study Abroad Consultants`;
  }, [title]);
}
