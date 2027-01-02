// Monogram Atelier settings singleton. Every word the live embroidery preview
// shows (section copy, control labels, style and fabric names, sample initials,
// the "this is a preview" line) comes from here, so Mary Ann can edit it all.
// Rendering logic (which font backs which style) lives in code, never the copy.
//
// 2026-10-05, Mary Ann's Studio pass: seven tabs became five, plain titles.
// UNLIKE the page singletons, the control labels here stay required: the
// preview has no built-in words for them (AtelierStudio.astro), so an empty one
// would leave a choice on the website with no name, which is worse than a red
// note she can fix by typing. Every one is filled in today. The newer "Who is it
// for?" tab (2027-01-02) is optional: the website has its own words for it.

import { defineType, defineField, defineArrayMember } from 'sanity';
import { SparklesIcon } from '@sanity/icons/Sparkles';
import { TOO_LONG } from './_copy';
import {
  MONOGRAM_TOKENS,
  MONOGRAM_WORDS,
  threeNames,
  type MonogramWordKey,
} from '../../lib/monogram-words';

/** Friendly "please fill this in" for the labels the preview cannot do without. */
const NEEDED =
  'Please fill this in. The monogram preview shows these words and has nothing to use instead.';

/** A line with blanks in it needs every blank, or the website uses its own words. */
function keepsBlanks(name: MonogramWordKey, value?: string): true | string {
  const missing = (MONOGRAM_TOKENS[name] ?? []).filter((t) => !value?.includes(t));
  if (!value?.trim() || missing.length === 0) return true;
  return `Please keep ${missing.join(' and ')} in this line. Without it the website uses its own words.`;
}

/** The example names: three of them, with commas between, or nothing. */
function threeNamesOrEmpty(value?: string): true | string {
  if (!value?.trim() || threeNames(value)) return true;
  return 'Please write three names with commas between them, for example "Mary, Ann, Stone".';
}

export const atelierSettings = defineType({
  name: 'atelierSettings',
  title: 'Monogram preview',
  type: 'document',
  icon: SparklesIcon,
  options: { canvasApp: { exclude: true } },
  groups: [
    { name: 'section', title: 'Words above the preview' },
    { name: 'who', title: 'Who is it for?' },
    { name: 'controls', title: 'Labels on the choices' },
    { name: 'styles', title: 'Styles and fabrics' },
    { name: 'buttons', title: 'Buttons and notice' },
    { name: 'hero', title: 'Top of the home page' },
  ],
  fields: [
    // ── Words above the preview ──────────────────────────────────────────────
    defineField({
      name: 'eyebrow',
      title: 'Small line above the heading',
      type: 'string',
      group: 'section',
      description:
        'The monogram preview is the section on your home page where visitors type their initials and watch them stitched. For example "The monogram studio".',
      validation: (R) => R.max(60).warning(TOO_LONG),
    }),
    defineField({
      name: 'headline',
      title: 'Heading',
      type: 'string',
      group: 'section',
      description: 'The big heading above the live preview.',
      validation: (R) => R.max(100).warning(TOO_LONG),
    }),
    defineField({
      name: 'subhead',
      title: 'Line under the heading',
      type: 'text',
      rows: 2,
      group: 'section',
      validation: (R) => R.max(240).warning(TOO_LONG),
    }),

    // ── Who is it for? ───────────────────────────────────────────────────────
    // Visitors type names and the website puts the letters in order. All
    // optional: an empty box shows the gray words in it, which are the site's
    // own (src/lib/monogram-words.ts). The rule is code: src/lib/monogram-order.ts.
    defineField({
      name: 'whoLabel',
      title: 'The question',
      type: 'string',
      group: 'who',
      placeholder: MONOGRAM_WORDS.whoLabel,
      description:
        'Visitors say who the monogram is for and type the names, and the website puts the letters in the right order. If a box on this tab is empty, the website uses the gray words you see in it.',
      validation: (R) => R.max(40).warning(TOO_LONG),
    }),
    defineField({
      name: 'whoOne',
      title: 'First choice: one person',
      type: 'string',
      group: 'who',
      placeholder: MONOGRAM_WORDS.whoOne,
      validation: (R) => R.max(24).warning(TOO_LONG),
    }),
    defineField({
      name: 'whoCouple',
      title: 'Second choice: a couple',
      type: 'string',
      group: 'who',
      placeholder: MONOGRAM_WORDS.whoCouple,
      validation: (R) => R.max(24).warning(TOO_LONG),
    }),
    defineField({
      name: 'whoLetters',
      title: 'Third choice: letters only',
      type: 'string',
      group: 'who',
      placeholder: MONOGRAM_WORDS.whoLetters,
      description:
        'For someone who already knows the letters they want. It shows the plain initials box.',
      validation: (R) => R.max(24).warning(TOO_LONG),
    }),
    defineField({
      name: 'firstNameLabel',
      title: 'Label on the first name box',
      type: 'string',
      group: 'who',
      placeholder: MONOGRAM_WORDS.firstNameLabel,
      validation: (R) => R.max(40).warning(TOO_LONG),
    }),
    defineField({
      name: 'middleNameLabel',
      title: 'Label on the middle name box',
      type: 'string',
      group: 'who',
      placeholder: MONOGRAM_WORDS.middleNameLabel,
      description: 'One person only.',
      validation: (R) => R.max(40).warning(TOO_LONG),
    }),
    defineField({
      name: 'lastNameLabel',
      title: 'Label on the last name box',
      type: 'string',
      group: 'who',
      placeholder: MONOGRAM_WORDS.lastNameLabel,
      description: 'One person only.',
      validation: (R) => R.max(40).warning(TOO_LONG),
    }),
    defineField({
      name: 'otherNameLabel',
      title: 'Label on the second first name box',
      type: 'string',
      group: 'who',
      placeholder: MONOGRAM_WORDS.otherNameLabel,
      description: 'A couple only. The first one uses the first name label above.',
      validation: (R) => R.max(40).warning(TOO_LONG),
    }),
    defineField({
      name: 'sharedNameLabel',
      title: 'Label on the last name box for a couple',
      type: 'string',
      group: 'who',
      placeholder: MONOGRAM_WORDS.sharedNameLabel,
      validation: (R) => R.max(40).warning(TOO_LONG),
    }),
    defineField({
      name: 'oneHint',
      title: 'Hint for one person',
      type: 'string',
      group: 'who',
      placeholder: MONOGRAM_WORDS.oneHint,
      validation: (R) => R.max(120).warning(TOO_LONG),
    }),
    defineField({
      name: 'coupleHint',
      title: 'Hint for a couple',
      type: 'string',
      group: 'who',
      placeholder: MONOGRAM_WORDS.coupleHint,
      description: 'Either order is right for a couple, so please keep this line kind to both.',
      validation: (R) => R.max(160).warning(TOO_LONG),
    }),
    defineField({
      name: 'swapLabel',
      title: 'Button that swaps the two first names',
      type: 'string',
      group: 'who',
      placeholder: MONOGRAM_WORDS.swapLabel,
      validation: (R) => R.max(30).warning(TOO_LONG),
    }),
    defineField({
      name: 'readingLetter',
      title: 'How to read a letter',
      type: 'string',
      group: 'who',
      placeholder: MONOGRAM_WORDS.readingLetter,
      description:
        'Said for each letter, for example "E for Emily". Write {letter} where the letter goes and {name} where the name goes.',
      validation: (R) => [
        R.custom((value) => keepsBlanks('readingLetter', value)).warning(),
        R.max(60).warning(TOO_LONG),
      ],
    }),
    defineField({
      name: 'readingMiddle',
      title: 'How to read the middle letter',
      type: 'string',
      group: 'who',
      placeholder: MONOGRAM_WORDS.readingMiddle,
      description:
        'The same, for the last name when it sits in the middle, for example "W for Walker in the middle".',
      validation: (R) => [
        R.custom((value) => keepsBlanks('readingMiddle', value)).warning(),
        R.max(80).warning(TOO_LONG),
      ],
    }),
    defineField({
      name: 'namesLine',
      title: 'The names on the quote form',
      type: 'string',
      group: 'who',
      placeholder: MONOGRAM_WORDS.namesLine,
      description:
        'When someone asks for a quote, the names come along so you can check the letters, for example "For Emily and Daniel Walker". Write {names} where the names go.',
      validation: (R) => [
        R.custom((value) => keepsBlanks('namesLine', value)).warning(),
        R.max(60).warning(TOO_LONG),
      ],
    }),
    defineField({
      name: 'namesAnd',
      title: 'The word between two first names',
      type: 'string',
      group: 'who',
      placeholder: MONOGRAM_WORDS.namesAnd,
      validation: (R) => R.max(12).warning(TOO_LONG),
    }),
    defineField({
      name: 'orderRule',
      title: 'The rule in one line',
      type: 'text',
      rows: 2,
      group: 'who',
      placeholder: MONOGRAM_WORDS.orderRule,
      description:
        'Shown under the letters box here and on the quote form, and on the thread color page.',
      validation: (R) => R.max(200).warning(TOO_LONG),
    }),
    defineField({
      name: 'exampleOne',
      title: 'Example name for one person',
      type: 'string',
      group: 'who',
      placeholder: MONOGRAM_WORDS.exampleOne,
      description:
        'Three names with commas between them: first, middle, last. They show in gray in the empty boxes, in the first stitched sample and on your lettering guide. Your own name or a made-up one, please, never a real customer.',
      validation: (R) => [
        R.custom((value) => threeNamesOrEmpty(value)).warning(),
        R.max(80).warning(TOO_LONG),
      ],
    }),
    defineField({
      name: 'exampleCouple',
      title: 'Example names for a couple',
      type: 'string',
      group: 'who',
      placeholder: MONOGRAM_WORDS.exampleCouple,
      description:
        'Three names with commas between them: one first name, the other first name, and the last name they share. Made-up names, please, never a real customer.',
      validation: (R) => [
        R.custom((value) => threeNamesOrEmpty(value)).warning(),
        R.max(80).warning(TOO_LONG),
      ],
    }),

    // ── Labels on the choices ────────────────────────────────────────────────
    defineField({
      name: 'initialsLabel',
      title: 'Label on the initials box',
      type: 'string',
      group: 'controls',
      description: 'The plain box, for visitors who pick "Just letters".',
      validation: (R) => [R.required().error(NEEDED), R.max(40).warning(TOO_LONG)],
    }),
    defineField({
      name: 'initialsHint',
      title: 'Hint under the initials box',
      type: 'string',
      group: 'controls',
      description: 'For example "One to three letters".',
      validation: (R) => [R.required().error(NEEDED), R.max(100).warning(TOO_LONG)],
    }),
    defineField({
      name: 'styleLabel',
      title: 'Label on the style choice',
      type: 'string',
      group: 'controls',
      validation: (R) => [R.required().error(NEEDED), R.max(40).warning(TOO_LONG)],
    }),
    defineField({
      name: 'threadLabel',
      title: 'Label on the thread color choice',
      type: 'string',
      group: 'controls',
      validation: (R) => [R.required().error(NEEDED), R.max(40).warning(TOO_LONG)],
    }),
    defineField({
      name: 'fabricLabel',
      title: 'Label on the fabric choice',
      type: 'string',
      group: 'controls',
      validation: (R) => [R.required().error(NEEDED), R.max(40).warning(TOO_LONG)],
    }),

    // ── Styles and fabrics ───────────────────────────────────────────────────
    defineField({
      name: 'styles',
      title: 'Monogram styles',
      type: 'array',
      group: 'styles',
      description:
        'The five lettering looks the preview can show. You can rename them and change the one-line description. Please leave "Which lettering" as it is, because the website uses it to draw the letters.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'atelierStyle',
          fields: [
            defineField({
              name: 'key',
              title: 'Which lettering (please do not change)',
              type: 'string',
              description: 'Tells the website which lettering to draw.',
              options: {
                list: [
                  { title: 'Classic (big middle letter)', value: 'classic' },
                  { title: 'Script', value: 'script' },
                  { title: 'Block', value: 'block' },
                  { title: 'Circle', value: 'circle' },
                  { title: 'Single letter', value: 'single' },
                ],
                layout: 'dropdown',
              },
              validation: (R) => R.required().error('Please pick which lettering this is.'),
            }),
            defineField({
              name: 'label',
              title: 'Name customers see',
              type: 'string',
              validation: (R) => [
                R.required().error('Please give this style a name.'),
                R.max(40).warning(TOO_LONG),
              ],
            }),
            defineField({
              name: 'blurb',
              title: 'One-line description',
              type: 'string',
              validation: (R) => R.max(120).warning(TOO_LONG),
            }),
          ],
          preview: { select: { title: 'label', subtitle: 'blurb' } },
        }),
      ],
      validation: (R) =>
        R.min(1)
          .max(5)
          .custom((items: any[] | undefined) => {
            const keys = (items ?? []).map((i) => i?.key).filter(Boolean);
            return new Set(keys).size === keys.length
              ? true
              : 'Each lettering can only be used once. Please remove the copy.';
          }),
    }),
    defineField({
      name: 'fabrics',
      title: 'Fabrics',
      type: 'array',
      group: 'styles',
      description:
        'The cloth colors visitors can try their monogram on. The color only paints the preview picture. Drag to change the order.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'atelierFabric',
          fields: [
            defineField({
              name: 'key',
              title: 'Short name for the website (please do not change later)',
              type: 'string',
              description: 'Small letters and dashes only, for example "navy-canvas".',
              validation: (R) =>
                R.required()
                  .regex(/^[a-z0-9-]+$/, { name: 'id', invert: false })
                  .error('Please use small letters, numbers and dashes only, like "navy-canvas".'),
            }),
            defineField({
              name: 'label',
              title: 'Fabric name',
              type: 'string',
              validation: (R) => [
                R.required().error('Please give this fabric a name.'),
                R.max(40).warning(TOO_LONG),
              ],
            }),
            defineField({
              name: 'color',
              title: 'Fabric color code',
              type: 'string',
              description:
                'A color code starting with #, for example "#e8dcc8". Used to paint the cloth in the preview.',
              validation: (R) =>
                R.required()
                  .regex(/^#[0-9A-Fa-f]{6}$/, { name: 'hex', invert: false })
                  .error('Please type a color code like #e8dcc8 (a # and six letters or numbers).'),
            }),
            defineField({
              name: 'note',
              title: 'Short note',
              type: 'string',
              validation: (R) => R.max(120).warning(TOO_LONG),
            }),
          ],
          preview: { select: { title: 'label', subtitle: 'color' } },
        }),
      ],
      validation: (R) => R.min(2).max(12).warning('The preview works best with 2 to 12 fabrics.'),
    }),

    // ── Buttons and notice ───────────────────────────────────────────────────
    defineField({
      name: 'replayLabel',
      title: 'Words on the replay button',
      type: 'string',
      group: 'buttons',
      validation: (R) => [R.required().error(NEEDED), R.max(30).warning(TOO_LONG)],
    }),
    defineField({
      name: 'ctaLabel',
      title: 'Words on the request button',
      type: 'string',
      group: 'buttons',
      description: 'The button that sends their design to the quote form.',
      validation: (R) => [R.required().error(NEEDED), R.max(40).warning(TOO_LONG)],
    }),
    defineField({
      name: 'disclaimer',
      title: 'Note that this is only a preview',
      type: 'text',
      rows: 3,
      group: 'buttons',
      description:
        'Shown near the preview so nobody mistakes it for a final proof. Keep the idea that you confirm the lettering and colors before stitching.',
      validation: (R) => R.max(300).warning(TOO_LONG),
    }),
    defineField({
      name: 'pauseLabel',
      title: 'Pause button, read aloud',
      type: 'string',
      group: 'buttons',
      description:
        'Anything that moves on its own (the stitching on the home page, the moving ribbon of item names) has a small pause button. Screen readers say these words, for example "Pause".',
      validation: (R) => R.max(30).warning(TOO_LONG),
    }),
    defineField({
      name: 'playLabel',
      title: 'Play button, read aloud',
      type: 'string',
      group: 'buttons',
      description: 'The same button once it has been paused, for example "Play".',
      validation: (R) => R.max(30).warning(TOO_LONG),
    }),

    // ── Top of the home page ─────────────────────────────────────────────────
    defineField({
      name: 'sampleMonograms',
      title: 'Sample initials that stitch themselves',
      type: 'array',
      group: 'hero',
      description:
        'Initials the top of your home page stitches one after another. Please use made-up initials only, never a real customer.',
      of: [
        defineArrayMember({
          type: 'string',
          validation: (R) =>
            R.required()
              .min(1)
              .max(3)
              .regex(/^[A-Za-z]+$/, { name: 'letters', invert: false })
              .error('Please use one to three letters, with no spaces.'),
        }),
      ],
      validation: (R) => R.min(3).max(16).warning('The animation works best with 3 to 16 sets.'),
    }),
    defineField({
      name: 'heroTryLabel',
      title: 'Label on the small try-it box',
      type: 'string',
      group: 'hero',
      description:
        'The small box at the top of your home page where visitors type their own initials.',
      validation: (R) => [R.required().error(NEEDED), R.max(60).warning(TOO_LONG)],
    }),
    defineField({
      name: 'heroPlaceholder',
      title: 'Faint example inside the try-it box',
      type: 'string',
      group: 'hero',
      description: 'For example "MAS".',
      validation: (R) => R.max(20).warning(TOO_LONG),
    }),
  ],
  preview: {
    prepare: () => ({
      title: 'Monogram preview',
      subtitle: 'On your home page: visitors type initials and watch them stitched',
    }),
  },
});
