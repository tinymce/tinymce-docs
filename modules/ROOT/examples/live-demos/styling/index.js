tinymce.init({
  selector: 'textarea#styling',
  height: 700,

  // Styling is part of the core editor. These plugins add more:
  // lists and advlist (List Styles) for list marker styles, link and table for their class lists,
  // quickbars for the context toolbars, advcode (Enhanced Code Editor) to see the classes in the HTML.
  // advcode, formatpainter and permanentpen are premium plugins.
  plugins: 'lists advlist link table quickbars advcode formatpainter permanentpen',

  // Toolbar order matches Google Docs, minus missing buttons - designed for familiarity
  toolbar: 'undo redo formatpainter permanentpen | styles fontfamily fontsize | bold italic underline forecolor backcolor | align lineheight bullist numlist outdent indent removeformat',
  menubar: 'edit view insert format table',

  // Context toolbars. The insert toolbar shows on an empty line, and has custom buttons for the callout box,
  // the pull quote and the button link. The selection toolbar shows when text is selected.
  // The link context toolbar (link_context_toolbar, below) shows when the caret is in a link.
  quickbars_insert_toolbar: 'h1 h2 h3 | bullist numlist | callout pullquote button | quicklink quicktable',
  quickbars_selection_toolbar: 'bold italic underline | forecolor backcolor align lineheight indent outdent | removeformat',
  
  // The default Format menu, plus Format Painter and Permanent Pen.
  menu: {
    format: { title: 'Format', items: 'bold italic underline strikethrough superscript subscript codeformat | styles blocks fontfamily fontsize align lineheight | forecolor backcolor | language | formatpainter permanentpen | removeformat' }
  },

  // Content CSS: no built-in content CSS. The brand stylesheet in content_style below styles everything.
  content_css: false,
  // A class on the editor body, so the brand stylesheet only styles newsletter content.
  body_class: 'newsletter',
  // No dashed outlines on tables. The brand stylesheet draws the table borders.
  visual: false,
  // Web fonts. An array, because font_css splits a string on commas, and this URL has commas.
  font_css: [
    'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600;700&display=swap'
  ],

  formats: {
    // An inline format: a marker-pen highlight. It also has a text pattern.
    highlight: { inline: 'mark' },
    // A block format: the lead paragraph.
    lead: { block: 'p', classes: 'lead' },
    // Wrapper formats: they wrap the selected blocks in a container. They also have custom toolbar buttons.
    callout: { block: 'div', classes: 'callout', wrapper: true },
    pullquote: { block: 'blockquote', classes: 'pull-quote', wrapper: true },
    // Selector formats: they add a class to an element that is already there.
    checklist: { selector: 'ul', classes: 'checklist' },
    quotesource: { selector: 'blockquote p', classes: 'quote-source' },
    buttonlink: { selector: 'a', classes: 'button' },
    // Clear formatting keeps the classes on blocks, so named block styles stay.
    // The first two rules are the defaults. The default third rule also removes classes from every element.
    removeformat: [
      { selector: 'b,strong,em,i,font,u,strike,s,sub,sup,dfn,code,samp,kbd,var,cite,mark,q,del,ins,small', remove: 'all', split: true, expand: false, block_expand: true, deep: true },
      { selector: 'span', attributes: ['style', 'class'], remove: 'empty', split: true, expand: false, deep: true },
      { selector: '*', attributes: ['style'], split: false, expand: false, deep: true }
    ]
  },

  // Pressing Enter twice in an empty paragraph at the end of a callout box or a quote leaves it.
  end_container_on_empty_block: 'blockquote,div',

  // Formats menu: group headings, submenus, styles, and references to registered formats.
  // Setting style_formats replaces the default items.
  style_formats: [
    { title: 'Headings' },
    { title: 'Heading 1', format: 'h1' },
    { title: 'Heading 2', format: 'h2' },
    { title: 'Heading 3', format: 'h3' },
    { title: 'Text' },
    { title: 'Paragraph', format: 'p' },
    { title: 'Eyebrow label', block: 'p', classes: 'eyebrow' },
    { title: 'Lead paragraph', format: 'lead' },
    { title: 'Small print', block: 'p', classes: 'small-print' },
    { title: 'Quote source', format: 'quotesource' },
    { title: 'Inline' },
    { title: 'Highlight', format: 'highlight' },
    { title: 'Label', inline: 'span', classes: 'label' },
    { title: 'Section number', inline: 'span', classes: 'section-num' },
    { title: 'Coupon code', inline: 'span', classes: 'coupon' },
    { title: 'Brand colors', items: [
      { title: 'Roast brown', inline: 'span', classes: 'brand-roast' },
      { title: 'Pine green', inline: 'span', classes: 'brand-pine' }
    ]},
    { title: 'Blocks' },
    { title: 'Callout box', format: 'callout' },
    // Selector formats that set an attribute on a callout box that is already there.
    // An attribute has one value, so choosing a color replaces the one before.
    { title: 'Callout colors', items: [
      { title: 'Offer', selector: 'div.callout', attributes: { 'data-tone': 'offer' } },
      { title: 'Tip', selector: 'div.callout', attributes: { 'data-tone': 'tip' } }
    ]},
    { title: 'Pull quote', format: 'pullquote' },
    { title: 'Checklist', format: 'checklist' },
    { title: 'Button link', format: 'buttonlink' }
  ],
  // Hide the styles that cannot apply to the selection, such as Quote source outside a quote.
  style_formats_autohide: true,

  // Styling controls: only the brand fonts, sizes and colors.
  font_family_formats: 'Body (Inter)=Inter, sans-serif;Display (Fraunces)=Fraunces, serif;Code=Menlo, Consolas, monospace',
  font_size_formats: '14px 16px 18px 24px 32px',
  // Separate palettes for text color and background color.
  color_map_foreground: [
    '231A14', 'Ink',
    '7A3E1D', 'Roast brown',
    '2F6B4F', 'Pine green',
    '9A7A12', 'Crema gold',
    '6F6259', 'Muted'
  ],
  color_map_background: [
    'F6F1EA', 'Oat',
    'FBE7A8', 'Crema',
    'DCEBE2', 'Mint',
    'F4DCCB', 'Clay'
  ],
  custom_colors: false,

  // New tables get no border attribute and no inline styles, so the brand stylesheet styles them.
  // By default, new tables get border="1" and inline border-collapse and width styles.
  table_default_attributes: {},
  table_default_styles: {},

  // A small toolbar with the URL, shown when the caret is in a link.
  link_context_toolbar: true,

  // Plugin class lists: users pick a class in the Link and Table dialogs.
  link_class_list: [
    { title: 'Plain link', value: '' },
    { title: 'Button', value: 'button' }
  ],
  table_class_list: [
    { title: 'Plain table', value: '' },
    { title: 'Striped rows', value: 'striped' }
  ],

  // Permanent Pen: the preset style for new text.
  permanentpen_properties: { fontname: 'Inter, sans-serif', forecolor: '#2F6B4F', fontsize: '16px', hilitecolor: '', bold: false, italic: false, strikethrough: false, underline: false },

  // Setting text_patterns replaces the defaults, so the defaults are listed again.
  // The first pattern is new: !!text!! applies the highlight format.
  text_patterns: [
    { start: '!!', end: '!!', format: 'highlight' },
    { start: '*', end: '*', format: 'italic' },
    { start: '**', end: '**', format: 'bold' },
    { start: '#', format: 'h1', trigger: 'space' },
    { start: '##', format: 'h2', trigger: 'space' },
    { start: '###', format: 'h3', trigger: 'space' },
    { start: '####', format: 'h4', trigger: 'space' },
    { start: '#####', format: 'h5', trigger: 'space' },
    { start: '######', format: 'h6', trigger: 'space' },
    { start: '1.', cmd: 'InsertOrderedList', trigger: 'space' },
    { start: '*', cmd: 'InsertUnorderedList', trigger: 'space' },
    { start: '-', cmd: 'InsertUnorderedList', trigger: 'space' },
    { start: '>', cmd: 'mceBlockQuote', trigger: 'space' },
    { start: '---', cmd: 'InsertHorizontalRule', trigger: 'space' }
  ],

  setup: (editor) => {
    // Custom toggle buttons for the callout box and pull quote formats.
    // Each one applies or removes its format, and shows as active inside it.
    const addFormatButton = (name, format, text) => {
      editor.ui.registry.addToggleButton(name, {
        text,
        tooltip: text,
        onAction: () => editor.execCommand('mceToggleFormat', false, format),
        onSetup: (api) => {
          // Set the state when the button appears, then keep it in step with the selection.
          api.setActive(editor.formatter.match(format));
          const changed = editor.formatter.formatChanged(format, (state) => api.setActive(state));
          return () => changed.unbind();
        }
      });
    };
    addFormatButton('callout', 'callout', 'Callout');
    addFormatButton('pullquote', 'pullquote', 'Pull quote');

    // A custom button that inserts a placeholder button link. The caret goes to the end of its text,
    // and the link context toolbar shows the URL to change.
    editor.ui.registry.addButton('button', {
      text: 'Button',
      tooltip: 'Button link',
      onAction: () => {
        editor.insertContent('<a class="button" href="https://example.com" id="new-button">Shop now</a>');
        const link = editor.dom.get('new-button');
        editor.dom.setAttrib(link, 'id', null);
        const range = editor.dom.createRng();
        range.setStart(link.firstChild, link.firstChild.length);
        range.collapse(true);
        editor.selection.setRng(range);
        editor.nodeChanged();
      }
    });
  },

  // The brand stylesheet. Plain elements are styled too, so new headings, lists, quotes and tables
  // match the newsletter without a named style.
  content_style: `
    /* The page behind the newsletter: a warm wash of color at the top. */
    html {
      min-height: 100%;
      background-color: #f6f1ea;
      background-image:
        radial-gradient(70% 420px at 8% 0%, rgba(201, 162, 39, 0.22), rgba(201, 162, 39, 0) 70%),
        radial-gradient(60% 380px at 95% 0%, rgba(47, 107, 79, 0.18), rgba(47, 107, 79, 0) 70%);
      background-repeat: no-repeat;
    }

    /* The newsletter: a white card in a centered column. */
    body.newsletter {
      box-sizing: border-box;
      max-width: 680px;
      margin: 40px auto 80px;
      padding: 44px 52px 40px;
      border-radius: 20px;
      background: #fff;
      box-shadow: 0 1px 3px rgba(35, 26, 20, 0.06), 0 14px 40px rgba(122, 62, 29, 0.10);
      font-family: Inter, -apple-system, 'Segoe UI', sans-serif;
      font-size: 16px;
      line-height: 1.65;
      color: #3d332c;
    }

    /* Headings */
    .newsletter :is(h1, h2, h3) { color: #231a14; line-height: 1.2; }
    .newsletter h1 { margin: 6px 0 14px; font-family: Fraunces, Georgia, serif; font-size: 44px; font-weight: 600; letter-spacing: -0.02em; }
    .newsletter h2 { margin: 44px 0 12px; font-family: Fraunces, Georgia, serif; font-size: 26px; font-weight: 600; }
    .newsletter h3 { margin: 24px 0 8px; font-size: 18px; font-weight: 700; }
    .newsletter p { margin: 0 0 16px; }
    .newsletter strong { color: #231a14; font-weight: 600; }
    .newsletter a { color: #7a3e1d; text-decoration-color: rgba(122, 62, 29, 0.35); text-underline-offset: 3px; }

    /* Named block styles */
    .eyebrow { margin: 0 0 4px; font-size: 12px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #2f6b4f; }
    .eyebrow::before { content: ''; display: inline-block; width: 18px; height: 2px; margin-right: 8px; vertical-align: 4px; background: currentColor; }
    .lead { font-size: 20px; line-height: 1.55; color: #6f6259; }
    .small-print { font-size: 12px; line-height: 1.5; color: #8c8079; }

    /* Named inline styles */
    mark { padding: 0 2px; color: inherit; background: linear-gradient(transparent 45%, #fbe7a8 45%, #fbe7a8 92%, transparent 92%); -webkit-box-decoration-break: clone; box-decoration-break: clone; }
    .label { display: inline-block; margin-right: 6px; padding: 0 10px; border-radius: 999px; vertical-align: 2px; background: #2f6b4f; color: #fff; font-size: 11px; font-weight: 700; line-height: 1.8; letter-spacing: 0.08em; text-transform: uppercase; }
    .section-num { display: inline-block; margin-right: 10px; padding: 2px 8px; border-radius: 6px; vertical-align: 4px; background: #f6f1ea; color: #7a3e1d; font-family: Inter, sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 0.06em; }
    .coupon { display: inline-block; padding: 2px 12px; border: 2px dashed #7a3e1d; border-radius: 8px; background: #fff; color: #7a3e1d; font-family: Menlo, Consolas, monospace; font-weight: 700; letter-spacing: 0.08em; }
    .brand-roast { color: #7a3e1d; }
    .brand-pine { color: #2f6b4f; }

    /* Callout box, in a neutral style and two colors */
    .callout { margin: 28px 0; padding: 22px 26px; border: 1px solid #ece3d8; border-radius: 16px; background: #fbf8f4; }
    .callout > :last-child { margin-bottom: 0; }
    .callout h3 { margin-top: 0; }
    .callout[data-tone='offer'] { border: none; background: linear-gradient(135deg, #7a3e1d, #a85a2c); color: #fbefe4; box-shadow: 0 10px 26px rgba(122, 62, 29, 0.25); }
    .callout[data-tone='offer'] :is(h3, strong) { color: #fff; }
    .callout[data-tone='offer'] .eyebrow { color: #fbe7a8; }
    .callout[data-tone='offer'] .coupon { border-color: #fbe7a8; background: transparent; color: #fff; }
    .callout[data-tone='offer'] a.button { background: #fff; color: #7a3e1d; }
    .callout[data-tone='tip'] { border-color: #cfe3d7; background: #eef6f1; }
    .callout[data-tone='tip'] strong { color: #2f6b4f; }

    /* Button link */
    a.button { display: inline-block; padding: 10px 22px; border-radius: 999px; background: #7a3e1d; color: #fff; font-weight: 600; text-decoration: none; }

    /* Lists: brand-colored markers, and a checklist with check marks */
    .newsletter :is(ul, ol) { margin: 0 0 20px; padding-left: 24px; }
    .newsletter li { margin-bottom: 6px; padding-left: 4px; }
    .newsletter li::marker { color: #c9a227; font-weight: 700; }
    ul.checklist { padding-left: 0; list-style: none; }
    ul.checklist li { position: relative; padding-left: 34px; }
    ul.checklist li::before { content: '\\2713'; position: absolute; left: 0; top: 2px; width: 22px; height: 22px; border-radius: 50%; background: #dcebe2; color: #2f6b4f; font-size: 13px; font-weight: 700; line-height: 22px; text-align: center; }

    /* Quotes: a tinted card with a large quote mark. A pull quote is larger, between two rules. */
    .newsletter blockquote { position: relative; margin: 28px 0; padding: 20px 24px 20px 64px; border-radius: 16px; background: #f6f1ea; color: #231a14; font-size: 18px; }
    .newsletter blockquote::before { content: '\\201C'; position: absolute; left: 20px; top: 6px; font-family: Fraunces, Georgia, serif; font-size: 60px; line-height: 1; color: #c9a227; }
    .newsletter blockquote > :last-child { margin-bottom: 0; }
    .newsletter blockquote.pull-quote { padding: 26px 8px 18px; border-top: 2px solid #231a14; border-bottom: 1px solid #e4dbd1; border-radius: 0; background: none; font-family: Fraunces, Georgia, serif; font-size: 26px; line-height: 1.35; text-align: center; }
    .newsletter blockquote.pull-quote::before { display: none; }
    blockquote .quote-source { font-family: Inter, sans-serif; font-size: 14px; font-weight: 500; color: #6f6259; }
    blockquote .quote-source::before { content: '\\2014\\00a0'; }

    /* Tables: a rounded card, with optional striped rows */
    .newsletter table { width: 100%; margin: 0 0 24px; border: 1px solid #ece3d8; border-collapse: separate; border-spacing: 0; border-radius: 14px; overflow: hidden; font-size: 15px; }
    .newsletter :is(th, td) { padding: 11px 16px; border-bottom: 1px solid #f0e9e1; text-align: left; }
    .newsletter tr:last-child > td { border-bottom: 0; }
    .newsletter th { background: #f6f1ea; color: #6f6259; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; }
    .newsletter table.striped tbody tr:nth-child(even) { background: #fbf8f4; }

    .newsletter hr { height: 1px; margin: 36px 0 20px; border: 0; background: #ece3d8; }
  `
});
