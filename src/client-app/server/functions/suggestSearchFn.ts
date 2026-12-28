import { createServerFn } from '@tanstack/react-start';
import { searchService } from '@/client-app/server/search/searchService';

type SuggestSearchInput = {
  query: string;
  type: 'concept' | 'location';
};

export const suggestSearchFn = createServerFn({ method: 'GET' })
  .validator((input: SuggestSearchInput) => {
    if (
      !input ||
      typeof input.query !== 'string' ||
      input.query.length > 200 ||
      !['concept', 'location'].includes(input.type)
    ) {
      throw new Error('Invalid suggestion input');
    }
    return input;
  })
  .handler(async ({ data }) => searchService.suggestSearch(data));
