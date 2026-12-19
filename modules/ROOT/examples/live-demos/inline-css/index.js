tinymce.init({
  selector: 'textarea#inline-css',
  height: 640,
  plugins: [
    'inlinecss', 'powerpaste', 'advcode', 'lists', 'link', 'image', 'table',
    'mergetags', 'advtemplate', 'autolink', 'emoticons', 'charmap'
  ],
  toolbar: 'undo redo | bold italic underline forecolor backcolor styles | ' +
    'align lineheight numlist bullist outdent indent | link image table mergetags | removeformat',

  // The list in the Styles toolbar button and the Format > Formats menu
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

  // New tables get no border attribute.
  // Column widths go on each cell, not in a <colgroup>, because some email clients ignore <colgroup> widths.
  table_default_attributes: {},
  table_use_colgroups: false,

  // Ask the user whether to keep or remove formatting when pasting from HTML sources other than Word and Google Docs.
  // Pasting from Word and Google Docs asks by default.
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
    .mce-content-body .mce-toc { border: none; }
    .mce-content-body .mce-toc h2 { margin-inline: 0; }
    .mce-content-body .mce-toc > ul { padding-left: 0; }

    /* Email content styles */
    h1 { color: #1f5130; }
    .preheader { color: #6b7280; font-size: 10pt; }
    /* Uses the same selector as the writer content CSS blockquote rule, so these values replace writer's */
    .mce-content-body:not([dir=rtl]) blockquote { background-color: #eef6ee; border-left: 4px solid #2f7d4a; margin: 1rem 0; padding: 4px 16px; }
    th { background-color: #2f7d4a; color: #ffffff; text-align: left; }
    tr:nth-child(even) td { background-color: #f3f7f3; }
    a.button { display: inline-block; padding: 10px 20px; border-radius: 6px; background-color: #2f7d4a; color: #ffffff; font-weight: bold; text-decoration: none; }
    .footer { color: #6b7280; font-size: 8pt; }
  `
});
