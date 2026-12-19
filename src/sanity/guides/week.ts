// Safe to edit by hand
// Site Guide, section "Your week". How to write one: docs/agent/studio-guides.md.
import type { Guide } from './content.ts';

const SECTION = 'Your week';
const CHECKED = '2026-12-19';

export const weekGuides: Guide[] = [
  {
    slug: 'my-week',
    category: SECTION,
    title: 'My weekly 15 minutes',
    icon: 'event',
    lead: 'The few jobs that keep your website fresh. Home keeps the list and checks most of them for you.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 15 minutes a week',
    body: [
      { kind: 'path', items: ['Home'], link: { tool: 'home' } },
      { kind: 'shot', key: 'home-weekly' },
      {
        kind: 'steps',
        items: [
          {
            text: 'Add a photo of something you made, [at a computer](guide:add-a-photo) or [from your phone](guide:photo-from-phone).',
            see: 'The job checks itself once the photo is published.',
          },
          {
            text: 'Mark anything that sold. See [Mark a clearance item sold](guide:clearance-sold).',
            see: 'The job checks itself when nothing with none left is still for sale.',
          },
          {
            text: 'Answer every quote request. See [Answer the quote requests](guide:quote-requests).',
            see: 'Check this one yourself, once everyone has heard back.',
          },
          {
            text: 'Share one photo on Facebook or Instagram, with a link to your website.',
            see: 'Check this one yourself.',
          },
          {
            text: 'Fix anything marked `Needs doing` in the `Checkup`.',
            see: 'The job checks itself when nothing is left there.',
          },
        ],
      },
      { kind: 'p', text: 'The list starts fresh every Monday.' },
      {
        kind: 'callout',
        tone: 'why',
        title: 'Why every week',
        text: 'A website that changes a little every week looks cared for, and Google notices. Fifteen minutes on a Monday does more than two hours once a season.',
      },
      {
        kind: 'seealso',
        items: ['my-year', 'get-found-60-day-plan', 'the-checkup', 'quick-update'],
      },
    ],
  },
  {
    slug: 'quick-update',
    category: SECTION,
    title: 'Quick updates from my phone',
    icon: 'contact',
    lead: 'Big buttons for the small jobs: a sold item, a new price, a notice, a photo.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 2 minutes each',
    body: [
      { kind: 'path', items: ['Quick update'], link: { tool: 'quick-update' } },
      {
        kind: 'callout',
        tone: 'careful',
        title: 'These go on your website straight away',
        text: 'All except a photo. They do not wait for Publish, so read your words once more before you press the big button.',
      },
      {
        kind: 'steps',
        items: [
          {
            text: 'Open `Quick update` and press the job you want.',
            see: 'Only that job shows, with a few boxes to fill in.',
          },
          { text: 'Fill in the boxes. Each one says what to type, with an example.' },
          {
            text: 'Press the big button at the bottom, such as `Save it on my website`.',
            see: 'A page says it is done. It is on your website in about 2 to 3 minutes.',
          },
        ],
      },
      { kind: 'shot', key: 'quick-update-tiles' },
      { kind: 'h', text: 'What each button does' },
      {
        kind: 'table',
        head: ['Button', 'What it does'],
        rows: [
          [
            '`Post a photo`',
            'Takes or picks a photo. It waits for you to check it and press Publish.',
          ],
          ['`Mark a clearance item sold`', 'Takes the Buy button away from the item you pick.'],
          ['`Change a price`', 'Changes a price tag on your Pricing page.'],
          ['`Change a clearance price`', 'The same, for a clearance item.'],
          ['`See my quote requests`', 'Opens Messages.'],
          [
            '`Put up a notice`',
            'Puts a short line across the top of every page, until the day you pick.',
          ],
          ['`Order deadline`', 'Writes the notice for a holiday for you.'],
          ['`I am away for a while`', 'Tells people before they send a quote request.'],
          ['`Add a question and answer`', 'Adds one to your How It Works page.'],
        ],
      },
      {
        kind: 'fold',
        title: 'I made a mistake in a quick update',
        fix: true,
        body: [
          {
            kind: 'p',
            text: 'For a price, do the same job again with the right number. For a notice or a question, open it from the menu, fix it and press `Publish`. If you marked the wrong item sold, open the item, turn off `Sold` and press `Publish`.',
          },
        ],
      },
      {
        kind: 'seealso',
        items: ['studio-on-your-phone', 'photo-from-phone', 'order-deadline', 'away-notice'],
      },
    ],
  },
  {
    slug: 'quote-requests',
    category: SECTION,
    title: 'Answer the quote requests',
    icon: 'message',
    lead: 'Every request comes to your email. Messages keeps the list, so none get lost.',
    diy: 'self',
    checked: CHECKED,
    takes: 'A few minutes each',
    body: [
      { kind: 'path', items: ['Messages'], link: { tool: 'messages' } },
      {
        kind: 'steps',
        items: [
          {
            text: 'Open the request in your email and reply there, the way you always do.',
            see: 'Your reply goes to the customer.',
          },
          {
            text: 'Open `Messages` in the Studio.',
            see: 'Every request, newest first, each with a small label.',
          },
          {
            text: 'Click the request you answered and press `Replied`.',
            see: 'The label changes, so you can see who is still waiting.',
          },
          {
            text: 'Once everyone from this week has heard back, check `Answer every quote request` on `Home`.',
          },
        ],
      },
      { kind: 'h', text: 'What the labels mean' },
      {
        kind: 'table',
        head: ['Label', 'What it means'],
        rows: [
          ['`New`', 'You have not dealt with it yet.'],
          [
            '`Needs a person`',
            'It needs an answer from you. A request whose email did not go out starts here, so look at these first.',
          ],
          ['`Replied`', 'You have answered.'],
          ['`Spam`', 'Junk. Leave it there.'],
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'The same question twice?',
        text: 'Put the answer on your website, so the next person finds it without asking. See [Add a question and answer](guide:add-a-question).',
      },
      { kind: 'seealso', items: ['away-notice', 'staying-safe', 'my-week'] },
    ],
  },
  {
    slug: 'the-checkup',
    category: SECTION,
    title: 'What the Checkup shows',
    icon: 'checkup',
    lead: 'It looks over your website and lists what is worth fixing. It never changes anything.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 5 minutes',
    body: [
      { kind: 'path', items: ['Checkup'], link: { tool: 'checkup' } },
      {
        kind: 'steps',
        items: [
          { text: 'Open `Checkup`.', see: 'After a moment, a list with a label on each line.' },
          {
            text: 'Start with anything marked `Needs doing`. Click the link on it.',
            see: 'The right page or photo opens.',
          },
          { text: 'Fix it and press `Publish`.' },
          { text: 'Go back and press `Check again`.', see: 'It is off the list.' },
        ],
      },
      {
        kind: 'table',
        head: ['Label', 'What it means'],
        rows: [
          [
            '`Needs doing`',
            'Something a customer could trip over, such as a Buy button with no Stripe link.',
          ],
          [
            '`Worth a look`',
            'It works, but could be better, such as an item with none left that is not marked Sold.',
          ],
          ['`For information`', 'Nothing is wrong. Leave it if you like.'],
        ],
      },
      {
        kind: 'p',
        text: 'The same things show on `Home` under `Needs you`, the most important first.',
      },
      { kind: 'seealso', items: ['photo-description', 'stripe-link', 'google-preview'] },
    ],
  },
  {
    slug: 'my-year',
    category: SECTION,
    title: 'My year at a glance',
    icon: 'value',
    lead: 'What to put up before each busy season, and a monthly look-over.',
    diy: 'self',
    checked: CHECKED,
    takes: 'A few minutes, a few times a year',
    body: [
      { kind: 'h', text: 'Before each season' },
      {
        kind: 'table',
        head: ['When', 'What to put up'],
        rows: [
          [
            'Early November',
            'A Christmas [order deadline](guide:order-deadline), and a [gift guide page](guide:season-page) with your best gift photos.',
          ],
          ['Early April', "A Mother's Day deadline, and photos of baby and family gifts."],
          ['May', 'Graduation and weddings. Show towels, totes and robes.'],
          ['August', 'Back to school. Backpacks, lunch bags and team gear.'],
          ['A week before you go away', 'An [away notice](guide:away-notice).'],
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Last year helps this year',
        text: 'Use the same gift guide page again. Change its words, its date and its photos, and press Publish.',
      },
      { kind: 'h', text: 'Once a month' },
      {
        kind: 'checklist',
        items: [
          'Add new clearance items, and mark the ones that sold.',
          'Check the prices on your Pricing page still match what you charge.',
          'Read your questions and answers. Is anything out of date?',
          'Open your website on your phone and look it over the way a customer would.',
        ],
      },
      { kind: 'seealso', items: ['my-week', 'season-page', 'change-a-price'] },
    ],
  },
];
