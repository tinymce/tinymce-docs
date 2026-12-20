tinymce.init({
  selector: 'textarea#inline-elements',
  height: 700,

  // Core inline elements need no plugin. These plugins add links and other inline content.
  // footnotes and mergetags are premium plugins. code is the source code dialog.
  // quickbars adds the context toolbars below.
  // advtypography is left out: it appears to clash with mergetags (seen 7 Dec 2026, not investigated).
  plugins: 'link image anchor charmap emoticons insertdatetime nonbreaking footnotes mergetags code quickbars',

  // Core inline elements, a link button, and custom buttons for code, mark and kbd.
  // Inline content from plugins is in the Insert menu and the Quick Insert toolbar.
  toolbar: [
    'undo redo | styles | bold italic underline strikethrough | superscript subscript | link inlinecode highlight kbd | removeformat'
  ],

  // Only the menus you list here change. Edit keeps its default items.
  // Format lists every core inline element, plus the custom kbd and highlight items.
  menu: {
    insert: { title: 'Insert', items: 'link anchor image | charmap emoticons nonbreaking insertdatetime | footnotes mergetags' },
    format: { title: 'Format', items: 'bold italic underline strikethrough superscript subscript codeformat | kbd highlight | styles | removeformat' },
    view: { title: 'View', items: 'code visualaid' }
  },
  menubar: 'edit view insert format',

  // Context toolbars (Quick Toolbars plugin).
  // Quick Insert shows on an empty line. Quick Selection shows when text is selected.
  quickbars_insert_toolbar: 'link anchor image | insertdatetime mergetags',
  quickbars_selection_toolbar: 'bold italic underline strikethrough | superscript subscript | link inlinecode highlight kbd | removeformat',

  formats: {
    // Replace the built-in underline format: output u instead of a span with a style.
    underline: { inline: 'u', exact: true },
    // New formats for HTML inline elements that have no built-in UI.
    kbd: { inline: 'kbd' },
    highlight: { inline: 'mark' },
    cite: { inline: 'cite' }
  },

  // Add a Technical group to the default Formats menu (the styles button and Format > Formats).
  style_formats: [
    { title: 'Technical', items: [
      { title: 'Keyboard key', format: 'kbd' },
      { title: 'Highlight', format: 'highlight' },
      { title: 'Citation', format: 'cite' }
    ]}
  ],
  style_formats_merge: true,

  // Setting text_patterns replaces the defaults, so the default patterns are listed again.
  // The last two inline patterns are new: ~~text~~ for strikethrough and `text` for code.
  text_patterns: [
    { start: '*', end: '*', format: 'italic' },
    { start: '**', end: '**', format: 'bold' },
    { start: '~~', end: '~~', format: 'strikethrough' },
    { start: '`', end: '`', format: 'code' },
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

  // A custom inline element for the product name. ~ makes it inline.
  // The content marks it non-editable with the default mceNonEditable class.
  custom_elements: '~product-name',

  // Merge Tags plugin: the merge tags users can insert.
  // The docs build treats double curly braces in demos as template variables,
  // so this demo uses {* and *} around merge tags, like the Merge Tags plugin demo.
  mergetags_prefix: '{*',
  mergetags_suffix: '*}',
  mergetags_list: [
    { value: 'Customer.FirstName', title: 'First name' },
    { value: 'Customer.Plan', title: 'Plan' }
  ],

  setup: (editor) => {
    // Custom toggle buttons and menu items for formats that have no built-in button.
    // display sets the icon or text, and the tooltip.
    const addInlineControl = (name, format, display) => {
      const onSetup = (api) => {
        api.setActive(editor.formatter.match(format));
        const changed = editor.formatter.formatChanged(format, (state) => api.setActive(state));
        return () => changed.unbind();
      };
      const onAction = () => editor.execCommand('mceToggleFormat', false, format);
      editor.ui.registry.addToggleButton(name, { ...display, onAction, onSetup });
      editor.ui.registry.addToggleMenuItem(name, { text: display.tooltip, onAction, onSetup });
    };
    addInlineControl('inlinecode', 'code', { icon: 'sourcecode', tooltip: 'Code' });
    addInlineControl('kbd', 'kbd', { icon: 'alt-text', tooltip: 'Keyboard key' });
    addInlineControl('highlight', 'highlight', { icon: 'highlight-bg-color', tooltip: 'Highlight' });
  },

  // The Writer content CSS, plus the docs demo styles and the styles below.
  content_css: 'writer',
  content_style: `
    /* Shared docs demo styles, used across demos. Keep them in line with the shared source. */

    /* Near-black text instead of pure black; more line spacing for body text. */
    .mce-content-body {
      color: #212529;
      line-height: 1.5;
    }

    /* Headings: tighter lines, semibold, more space above than below. */
    .mce-content-body :is(h1, h2, h3, h4, h5, h6) {
      font-weight: 600;
      line-height: 1.25;
      margin-block: 2rem 1rem;
    }

    /* Softer link blue. */
    .mce-content-body a {
      color: #0969da;
    }

    /* Caption colour that passes WCAG AA (writer's #999 does not). */
    .mce-content-body figcaption {
      color: #59636e;
    }

    /* Table of contents: no border, and the top-level entries line up with body text. */
    .mce-content-body .mce-toc {
      border: none;
    }
    .mce-content-body .mce-toc > ul {
      padding-left: 0;
    }

    /* Demo-specific styles, for this demo only. */

    /* Keyboard keys look like keys. */
    kbd {
      border: 1px solid #c9ced4;
      border-bottom-width: 2px;
      border-radius: 4px;
      padding: 0 0.3em;
      font-size: 0.9em;
    }

    /* The custom product-name element. */
    product-name {
      font-weight: 600;
      color: #2b423e;
    }
  `
});
