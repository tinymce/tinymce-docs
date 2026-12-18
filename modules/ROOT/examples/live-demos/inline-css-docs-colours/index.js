tinymce.init({
  selector: 'textarea#inline-css-docs-colours',
  height: 640,
  plugins: [
    'inlinecss', 'powerpaste', 'advcode', 'lists', 'link', 'image', 'table',
    'mergetags', 'advtemplate', 'autolink', 'emoticons', 'charmap'
  ],
  toolbar: 'undo redo | blocks | ' +
    'bold italic forecolor backcolor | align bullist numlist outdent indent | ' +
    'link image table mergetags | removeformat',
  menubar: 'edit insert format table tools',
  menu: {
    edit: { title: 'Edit', items: 'undo redo' },
    insert: { title: 'Insert', items: 'link image inserttable | mergetags inserttemplate | emoticons charmap' },
    format: { title: 'Format', items: 'bold italic underline strikethrough | styles fontsize lineheight align | forecolor backcolor | removeformat' },
    table: { title: 'Table', items: 'inserttable | cell row column | tableprops deletetable' },
    tools: { title: 'Tools', items: 'code' }
  },

  // The list in the Blocks toolbar button
  block_formats: 'Paragraph=p;Heading 1=h1;Heading 2=h2;Heading 3=h3',

  // The list in the Format > Styles menu
  style_formats: [
    { title: 'Paragraph', format: 'p' },
    { title: 'Heading 1', format: 'h1' },
    { title: 'Heading 2', format: 'h2' },
    { title: 'Heading 3', format: 'h3' },
    { title: 'Blockquote', format: 'blockquote' },
    { title: 'Small print', block: 'p', classes: 'small-print' }
  ],
  // A Class list in the link dialog, so users can turn a link into a button
  link_class_list: [
    { title: 'None', value: '' },
    { title: 'Button', value: 'button' }
  ],
  // Remove font-family styles from the content, including pasted ones, so all text uses the content CSS font
  invalid_styles: { '*': 'font-family' },
  font_size_formats: '12px 13px 14px 16px 18px 24px 32px',
  // The colors in the text color and background color menus. color_cols sets the number of colors in each row.
  color_map: [
    '0c132c', 'Text',
    '17224f', 'Navy',
    '002fe6', 'Link blue',
    '335dff', 'Blue',
    'ffffff', 'White',
    'f0f3ff', 'Pale blue',
    'fff7d9', 'Pale yellow',
    'fdf0f2', 'Pale pink'
  ],
  color_cols: 4,

  // Keep image and link URLs absolute, including the domain. Email clients need absolute URLs.
  relative_urls: false,
  remove_script_host: false,

  // New tables get no border attribute and no <colgroup>, and the header row uses <thead> and <th> cells
  table_default_attributes: {},
  table_use_colgroups: false,
  table_header_type: 'sectionCells',

  // Ask the user whether to keep or remove formatting when pasting from Word, Google Docs or other HTML sources
  powerpaste_word_import: 'prompt',
  powerpaste_googledocs_import: 'prompt',
  powerpaste_html_import: 'prompt',

  mergetags_list: [
    {
      title: 'Contact',
      menu: [
        { value: 'Contact.FirstName', title: 'First name' },
        { value: 'Contact.Email', title: 'Email' }
      ]
    },
    {
      title: 'Membership',
      menu: [
        { value: 'Membership.Level', title: 'Membership level' },
        { value: 'Membership.Points', title: 'Reward points' }
      ]
    }
  ],
  advtemplate_templates: [
    {
      title: 'Sections',
      items: [
        { title: 'Event', content: '<ul><li><strong>Date, time:</strong> What happens.</li></ul>' },
        { title: 'Button', content: '<p><a class="button" href="https://www.example.com/">Button text</a></p>' }
      ]
    },
    {
      title: 'Signatures',
      items: [
        { title: 'Shop team', content: '<p>Happy reading,<br>The Lantern Street Books team</p>' }
      ]
    }
  ],

  content_css: 'writer',
  // Inline CSS only uses stylesheet files whose URL contains 'writer' (content_style is always used).
  // This skips the skin's content CSS, which has editor-only styles (such as overflow-wrap) that the email does not need.
  inlinecss_file_filter: 'writer',
  content_style: `
    /* General content styles, added on top of content_css: 'writer'.
       The Inline CSS plugin copies matching rules into style attributes in its output. */
    .mce-content-body { color: #212529; line-height: 1.5; }
    .mce-content-body :is(h1, h2, h3, h4, h5, h6) { font-weight: 600; line-height: 1.25; margin-block: 2rem 1rem; }
    .mce-content-body a { color: #0969da; }
    .mce-content-body figcaption { color: #59636e; }

    /* Email content styles. The first two rules replace the text and link colors set above. */
    .mce-content-body { color: #0c132c; }
    .mce-content-body a { color: #002fe6; }
    h1, h2, h3 { color: #17224f; }
    /* Uses the same selector as the writer content CSS blockquote rule, so these values replace writer's */
    .mce-content-body:not([dir=rtl]) blockquote { border-left: 4px solid #335dff; color: #17224f; margin: 1rem 0; padding: 4px 0 4px 20px; }
    th { background-color: #f0f3ff; color: #17224f; text-align: left; }
    img { max-width: 100%; height: auto; }
    a.button { display: inline-block; padding: 10px 18px; border-radius: 6px; background-color: #17224f; color: #ffffff; font-weight: 600; text-decoration: none; }
    .small-print { color: #17224f; font-size: 13px; }
  `
});
