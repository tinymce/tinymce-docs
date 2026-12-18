tinymce.init({
  selector: 'textarea#inline-css',
  height: 640,
  plugins: [
    'inlinecss', 'powerpaste', 'advcode', 'lists', 'link', 'image', 'table',
    'mergetags', 'advtemplate', 'autolink', 'emoticons', 'charmap'
  ],
  toolbar: 'undo redo | bold italic underline forecolor backcolor styles | ' +
    'align lineheight numlist bullist outdent indent | link image table mergetags | removeformat',
  menubar: 'edit insert format table tools',
  menu: {
    edit: { title: 'Edit', items: 'undo redo' },
    insert: { title: 'Insert', items: 'link image inserttable | mergetags inserttemplate | emoticons charmap' },
    format: { title: 'Format', items: 'bold italic underline strikethrough | styles fontsize lineheight align | forecolor backcolor | removeformat' },
    table: { title: 'Table', items: 'inserttable | cell row column | tableprops deletetable' },
    tools: { title: 'Tools', items: 'code' }
  },

  // The list in the Styles toolbar button and the Format > Styles menu
  style_formats: [
    { title: 'Paragraph', format: 'p' },
    { title: 'Heading 1', format: 'h1' },
    { title: 'Heading 2', format: 'h2' },
    { title: 'Heading 3', format: 'h3' },
    { title: 'Blockquote', format: 'blockquote' },
    { title: 'Preheader', block: 'p', classes: 'preheader' },
    { title: 'Footer', block: 'p', classes: 'footer' }
  ],
  // A Class list in the link dialog, so users can turn a link into a button
  link_class_list: [
    { title: 'None', value: '' },
    { title: 'Button', value: 'button' }
  ],
  // Remove font-family styles from the content, including pasted ones, so all text uses the content CSS font
  invalid_styles: { '*': 'font-family' },
  font_size_formats: '12px 14px 16px 18px 24px 32px',
  // The colors in the text color and background color menus. color_cols sets the number of colors in each row.
  color_map: [
    '212529', 'Text',
    '1f5130', 'Dark green',
    '2f7d4a', 'Green',
    '6b7280', 'Gray',
    '0969da', 'Link blue',
    'ffffff', 'White',
    'f3f7f3', 'Light green',
    'eef6ee', 'Pale green',
    'fff8dd', 'Pale yellow',
    'fdf3ec', 'Pale peach'
  ],
  color_cols: 5,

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
      title: 'Garden club',
      menu: [
        { value: 'Club.PlotNumber', title: 'Plot number' },
        { value: 'Club.RenewalDate', title: 'Renewal date' }
      ]
    }
  ],
  advtemplate_templates: [
    {
      title: 'Sections',
      items: [
        { title: 'Tip', content: '<blockquote><p><strong>Tip:</strong> Add your tip here.</p></blockquote>' },
        { title: 'Button', content: '<p><a class="button" href="https://www.example.com/">Button text</a></p>' }
      ]
    },
    {
      title: 'Signatures',
      items: [
        { title: 'Garden team', content: '<p>Happy planting,<br>The Greenleaf Gardens team</p>' }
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

    /* Email content styles */
    h1 { color: #1f5130; }
    .preheader { color: #6b7280; font-size: 14px; }
    /* Uses the same selector as the writer content CSS blockquote rule, so these values replace writer's */
    .mce-content-body:not([dir=rtl]) blockquote { background-color: #eef6ee; border-left: 4px solid #2f7d4a; margin: 1rem 0; padding: 4px 16px; }
    th { background-color: #2f7d4a; color: #ffffff; text-align: left; }
    tr:nth-child(even) td { background-color: #f3f7f3; }
    img { max-width: 100%; height: auto; }
    a.button { display: inline-block; padding: 10px 20px; border-radius: 6px; background-color: #2f7d4a; color: #ffffff; font-weight: bold; text-decoration: none; }
    .footer { color: #6b7280; font-size: 12px; }
  `
});
