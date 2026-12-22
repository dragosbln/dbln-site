/** A share card shows about this many characters of a title before cutting it. */
export const CARD_TITLE_LIMIT = 70;

type Titles = { title: string; metaTitle?: string; cardTitle?: string };

/**
 * An article has up to three titles. The page and the feed show `title`,
 * the headline as written. Search results show `metaTitle`, which says what
 * the article answers in plain words. The share card shows `cardTitle` when
 * the frontmatter has one, else the headline when it fits the card, else the
 * search title.
 */
export function articleCardTitle({ title, metaTitle, cardTitle }: Titles): string {
  if (cardTitle) return cardTitle;
  return title.length <= CARD_TITLE_LIMIT ? title : (metaTitle ?? title);
}
