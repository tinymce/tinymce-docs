const API_URL = 'https://demouserdirectory.tiny.cloud/v1/users';

// The people in this demo. In your application, these come from your user directory.
const avatar = (id, hash) => `https://sneak-preview.tiny.cloud/demouserdirectory/images/employee_${id}_128_${hash}.jpg`;
const users = {
  'charlotte-henderson': { id: 'charlotte-henderson', name: 'Charlotte Henderson', avatar: avatar('charlotte-henderson', '5c575fc9') },
  'daniel-long': { id: 'daniel-long', name: 'Daniel Long', avatar: avatar('daniel-long', '732bc263') },
  'amanda-jenkins': { id: 'amanda-jenkins', name: 'Amanda Jenkins', avatar: avatar('amanda-jenkins', '854588ac') },
  'anastasia-reed': { id: 'anastasia-reed', name: 'Anastasia Reed', avatar: avatar('anastasia-reed', '691ff889') },
  'chloe-martin': { id: 'chloe-martin', name: 'Chloe Martin', avatar: avatar('chloe-martin', '0f612c52') }
};
const getUser = (id) => users[id] || { id };

// Parts of the policy. Each part is a function, so revisions can share it and
// change only what differs between them. The outline uses bold paragraphs as
// headings; the tidy option turns them into real headings at the right level.
const heading = (level, text) => level === 'bold'
  ? `<p><strong>${text}</strong></p>`
  : `<${level}>${text}</${level}>`;

const title = ({ tidy } = {}) => heading(tidy ? 'h1' : 'bold', 'Hybrid work policy');
const status = {
  draft: '<p>Draft for review by the People and Legal teams. Not yet in effect.</p>',
  draftItalic: '<p><em>Draft for review by the People and Legal teams. Not yet in effect.</em></p>',
  published: '<p><em>Version 1.0. Effective February 1, 2027. Approved by the People team.</em></p>'
};
const summary = {
  todo: ({ tidy } = {}) => heading(tidy ? 'h2' : 'bold', 'Summary') + '\n<p>To write once the other sections are done.</p>',
  draft: ({ threeDays }) =>
    `<p>You can work from home ${threeDays ? 'up to three days a week' : 'on Mondays and Fridays'}. Organize your office days with your manager, and keep your calendar up to date so your team knows where you are.</p>`
};
const mention = (id, name) => `<span class="mymention" data-mention-id="${id}">@${name}</span>`;

const whoText = ({ fixed, exceptions }) =>
  (fixed
    ? 'This policy applies to all full-time and part-time employees. Contractors should follow the terms of their own contract.'
    : 'This policy applies to all of the full-time and part-time employees. Contractors should follow the terms of their own own contract.') +
  (exceptions ? ' Managers can approve exceptions for roles that need to be on site.' : '');
const who = (options) => options.quote
  ? `<blockquote>\n<p>${whoText(options)}</p>\n</blockquote>`
  : heading(options.tidy ? 'h2' : 'bold', 'Who this policy applies to') + `\n<p>${whoText(options)}</p>`;

const hours = {
  todo: heading('bold', 'Working hours') + `\n<p>${mention('daniel-long', 'Daniel Long')}, please add our core hours and what we expect from people working from home.</p>`,
  done: ({ fixed, travel, bold, tidy }) => {
    const time = bold ? '<strong>10 a.m. to 3 p.m.</strong>' : '10 a.m. to 3 p.m.';
    return heading(tidy ? 'h2' : 'h3', 'Working hours') + '\n' +
      (fixed
        ? `<p>Core hours are ${time} in your local time zone. Outside core hours, you can choose when you work, as long as your team agrees.</p>`
        : `<p>Core hours is ${time} in your local time zone. Outside of core hours, you can choose when you work, as long as team agrees.</p>`) +
      '\n<ul>\n' +
      (fixed ? '<li>Be available for calls and meetings during core hours.</li>' : '<li>Be available for calls and and meetings during core hours.</li>') +
      '\n<li>Set your working hours and location in your calendar.</li>' +
      (travel ? '\n<li>Travel between home and the office is your normal commute, so you cannot claim it as an expense.</li>' : '') +
      '\n</ul>';
  }
};

const equipmentRow = (item, years) => `<tr>\n<td>${item}</td>\n<td>${years}</td>\n</tr>`;
const equipment = {
  todo: heading('bold', 'Home equipment') + `\n<p>${mention('amanda-jenkins', 'Amanda Jenkins')}, please add the equipment we provide and how to request it.</p>`,
  done: ({ fixed, laptopStand }) => heading('h2', 'Home equipment') + '\n' +
    (fixed
      ? '<p>We provide the equipment you need to work safely and comfortably at home.</p>\n'
      : '<p>The organization will provide employees with the equipment that is reasonably required in order to work safely and comfortably from home.</p>\n') +
    '<table style="border-collapse: collapse; width: 100%;" border="1"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup>\n' +
    '<thead>\n<tr>\n<th>Item</th>\n<th>Replace every</th>\n</tr>\n</thead>\n<tbody>\n' +
    [
      equipmentRow('Desk and chair', '5 years'),
      equipmentRow('Monitor', '4 years'),
      equipmentRow('Headset', fixed ? '2 years' : 'every 2 years'),
      ...(laptopStand ? [ equipmentRow('Laptop stand', '3 years') ] : [])
    ].join('\n') +
    '\n</tbody>\n</table>\n' +
    '<p>To request equipment:</p>\n<ol>\n<li>Open the IT service portal.</li>\n<li>Choose Home equipment, then the items you need.</li>\n<li>Add your manager as the approver and submit the request.</li>\n</ol>'
};

const security = {
  todo: heading('bold', 'Data and security') + `\n<p>${mention('daniel-long', 'Daniel Long')}, please add the security basics for working from home.</p>`,
  done: ({ fixed, tidy }) => heading(tidy ? 'h2' : 'h3', 'Security and privacy') + '\n' + (fixed
    ? '<ul>\n<li>Lock your screen whenever you step away from your device.</li>\n<li>Use the company VPN when you connect from a public network.</li>\n<li><strong>Never print or store confidential documents at home, even for a short time.</strong></li>\n</ul>'
    : '<ul>\n<li>Lock your screen whenever you step away from the your device.</li>\n<li>Use the company VPN when you connect to from a public network.</li>\n<li>Never print or store confidential documents at home, even for a short time.</li>\n</ul>')
};

const questions = '<hr>\n' + heading('h2', 'Questions') + '\n' +
  '<p>Contact the People team at <a href="mailto:people@example.com">people@example.com</a> if you have questions about this policy.</p>';

// The footer image is a photo by Chris Vasquez on Unsplash
// (https://unsplash.com/photos/ib4VRerGeDA), Unsplash License.
const footerImage = '<figure class="image align-center"><img src="{{imagesdir}}/revisionhistory-demo/home-desk-banner.jpg" alt="A sunlit desk with plants and a stack of books" width="1200" height="300">\n' +
  '<figcaption>A quiet, well-lit corner makes a good home workspace.</figcaption>\n</figure>';

const policy = (...parts) => parts.join('\n');

// Saved revisions, newest first. In your application, these come from your server.
const revisions = [
  {
    revisionId: '5',
    createdAt: '2026-11-30T10:00:00.000Z',
    authorId: 'charlotte-henderson',
    metadata: { tags: [ { label: 'PUBLISHED', classes: [ 'tag-primary' ] } ] },
    content: null // Filled in from the editor when the view first opens. See revisionhistory_fetch.
  },
  {
    revisionId: '4',
    createdAt: '2026-11-24T14:30:00.000Z',
    authorId: 'anastasia-reed',
    metadata: { source: 'ai', tags: [ { label: 'REVIEWED', classes: [ 'tag-secondary' ] } ] },
    content: policy(title({ tidy: true }), status.draftItalic, summary.draft({ threeDays: false }),
      who({ fixed: true, exceptions: true, tidy: true }),
      hours.done({ fixed: true, travel: true, bold: true, tidy: true }),
      equipment.done({ fixed: true, laptopStand: false }),
      security.done({ fixed: true, tidy: true }),
      footerImage)
  },
  {
    revisionId: '3',
    createdAt: '2026-11-20T11:20:00.000Z',
    authorId: 'amanda-jenkins',
    content: policy(title({ tidy: true }), status.draft, summary.todo({ tidy: true }),
      who({ fixed: false, exceptions: true, tidy: true }),
      hours.done({ fixed: false, travel: true, bold: true, tidy: true }),
      equipment.done({ fixed: false, laptopStand: false }),
      security.done({ fixed: false, tidy: true }))
  },
  {
    revisionId: '2',
    createdAt: '2026-11-18T09:45:00.000Z',
    authorId: 'daniel-long',
    content: policy(title(), status.draft, summary.todo(),
      who({ fixed: false, exceptions: true }),
      hours.done({ fixed: false, travel: false, bold: false }),
      equipment.todo,
      security.done({ fixed: false }))
  },
  {
    revisionId: '1',
    createdAt: '2026-11-16T08:30:00.000Z',
    authorId: 'charlotte-henderson',
    metadata: { tags: [ { label: 'OUTLINE', classes: [ 'tag-secondary' ] } ] },
    content: policy(title(), status.draft, summary.todo(),
      who({ fixed: false, exceptions: false }),
      hours.todo,
      equipment.todo,
      security.todo)
  }
];

const toRevision = ({ authorId, content, ...revision }, includeContent) => ({
  ...revision,
  author: getUser(authorId),
  ...(includeContent ? { content } : {})
});

// Demo only: the newest saved revision uses the content the editor loaded, so the two
// match exactly and no DRAFT shows until the reader edits. The view may open before
// the content has loaded, so wait for the LoadContent event (see setup below).
let resolveLoadedContent;
const loadedContent = new Promise((resolve) => { resolveLoadedContent = resolve; });

// Return the list of revisions. Only the newest includes its content;
// older content is loaded when it is selected, by revisionhistory_fetch_revision.
const revisionhistory_fetch = () => loadedContent.then((html) => {
  if (revisions[0].content === null) {
    revisions[0].content = html;
  }
  return revisions.map((revision, index) => toRevision(revision, index === 0));
});

const revisionhistory_fetch_revision = (_editor, revision) => Promise.resolve().then(() => {
  const saved = revisions.find((r) => r.revisionId === revision.revisionId);
  if (!saved) {
    throw new Error(`Revision ${revision.revisionId} was not found`);
  }
  return toRevision(saved, true);
});

// Mentions: look up users in the demo user directory.
const mentions_fetch = (query, success) => {
  fetch(`${API_URL}?q=${encodeURIComponent(query.term.toLowerCase())}`)
    .then((response) => response.json())
    .then((users) => success(users.data.map((user) => ({
      id: user.id,
      name: user.name,
      image: user.avatar,
      description: user.custom.role
    }))))
    .catch((error) => console.error(error));
};

const mentions_menu_complete = (editor, user) => {
  const span = editor.getDoc().createElement('span');
  span.className = 'mymention';
  span.setAttribute('data-mention-id', user.id);
  span.appendChild(editor.getDoc().createTextNode('@' + user.name));
  return span;
};

tinymce.init({
  selector: 'textarea#revisionhistory',
  height: 700,
  plugins: [
    'revisionhistory', 'mentions', 'powerpaste',
    'lists', 'table', 'image', 'link', 'autolink', 'fullscreen'
  ],
  toolbar: 'undo redo | showrevisionhistory saverevision | blocks | ' +
    'bold italic forecolor backcolor | align bullist numlist outdent indent | ' +
    'link image table hr | removeformat',
  image_caption: true,
  // The default block formats, plus Blockquote.
  block_formats: 'Paragraph=p;Heading 1=h1;Heading 2=h2;Heading 3=h3;Heading 4=h4;Heading 5=h5;Heading 6=h6;Preformatted=pre;Blockquote=blockquote',
  // Default menus, except File without New document,
  // and Format without underline and strikethrough.
  menu: {
    file: { title: 'File', items: 'print' },
    format: { title: 'Format', items: 'bold italic superscript subscript codeformat | styles blocks fontfamily fontsize align lineheight | forecolor backcolor | language | removeformat' }
  },
  // The colors in the text color and highlight color menus, set explicitly
  // so they stand out clearly from the colors the diff uses for changes.
  color_map: [
    '212529', 'Text',
    '59636e', 'Gray',
    '6f2c91', 'Plum',
    '8a4b08', 'Dark amber',
    'ffffff', 'White',
    'f1f3f5', 'Pale gray',
    'f3effa', 'Lavender',
    'fff8dd', 'Pale yellow'
  ],
  color_cols: 4,
  content_css: 'writer',
  content_style: `
    /* General content styles, added on top of content_css: 'writer'. */
    .mce-content-body { color: #212529; line-height: 1.5; }
    .mce-content-body :is(h1, h2, h3, h4, h5, h6) { font-weight: 600; line-height: 1.25; margin-block: 2rem 1rem; }
    .mce-content-body a { color: #0969da; }
    .mce-content-body figcaption { color: #59636e; }

    /* Styles for this demo's content */
    .mymention { font-weight: 600; }
    img { max-width: 100%; height: auto; }
  `,
  // Revision History
  view_show: 'revision',
  revisionhistory_fetch,
  revisionhistory_fetch_revision,
  revisionhistory_display_author: true,
  // The signed-in user, shown as the author of the DRAFT revision.
  // Replace with the ID of the user in your application.
  user_id: 'chloe-martin',
  fetch_users: (userIds) => Promise.resolve(userIds.map(getUser)),
  // Mentions
  mentions_fetch,
  mentions_menu_complete,
  mentions_selector: 'span.mymention',
  mentions_item_type: 'profile',
  // PowerPaste
  powerpaste_word_import: 'clean',
  setup: (editor) => {
    editor.on('LoadContent', () => resolveLoadedContent(editor.getContent()));
    // Custom toolbar buttons that show an icon and a label.
    // "View revisions" is a toggle button: it is highlighted while the view is open,
    // and clicking it again closes the view. context: 'any' keeps it enabled
    // while the view is open.
    editor.ui.registry.addToggleButton('showrevisionhistory', {
      icon: 'revision-history',
      text: 'View revisions',
      tooltip: 'Revision history',
      context: 'any',
      onAction: () => editor.execCommand('ToggleView', false, 'revision'),
      onSetup: (api) => {
        const update = () => api.setActive(editor.queryCommandValue('ToggleView') === 'revision');
        update();
        editor.on('init ExecCommand', update);
        return () => editor.off('init ExecCommand', update);
      }
    });
    // Save the current content as a new revision, then show it in the history.
    // In your application, send the content to your server instead.
    editor.ui.registry.addButton('saverevision', {
      icon: 'save',
      text: 'Save revision',
      tooltip: 'Save the content as a new revision',
      onAction: () => {
        const content = editor.getContent();
        if (content === revisions[0].content) {
          editor.notificationManager.open({ text: 'No changes to save.', type: 'info', timeout: 3000 });
          return;
        }
        revisions.unshift({
          revisionId: String(revisions.length + 1),
          createdAt: new Date().toISOString(),
          authorId: 'chloe-martin',
          content
        });
        if (editor.queryCommandValue('ToggleView') !== 'revision') {
          editor.execCommand('ToggleView', false, 'revision');
        }
      }
    });
  }
});
