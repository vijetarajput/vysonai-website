export type LegalListItem = {
  label?: string;
  text: string;
};

export type LegalBlock =
  | { kind: 'p'; text: string }
  | { kind: 'list'; items: LegalListItem[] }
  | { kind: 'note'; text: string };

export type LegalSection = {
  id: string;
  title: string;
  blocks: LegalBlock[];
};