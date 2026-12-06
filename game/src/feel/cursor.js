// The verb coin: look / use / talk. One verb is always armed; right-click or
// long-press cycles it, and the cursor tip always says what a click will do.
export const VERBS = {
  look: { label: '看', hint: '看' },
  use: { label: '用', hint: '用' },
  talk: { label: '说', hint: '说' },
};

export function verbLabel(verb, targetLabel) {
  if (!targetLabel) return VERBS[verb].hint;
  if (verb === 'look') return `看 ${targetLabel}`;
  if (verb === 'talk') return `跟 ${targetLabel} 说话`;
  return `用 ${targetLabel}`;
}

export function nextVerb(verb) {
  if (verb === 'look') return 'use';
  if (verb === 'use') return 'talk';
  return 'look';
}
