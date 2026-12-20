tinymce.init({
  selector: 'textarea#block-elements',
  height: 800,

  // Core blocks need no plugin. These plugins add the other block types,
  // plus Visual Blocks, Image (figure captions), Quick Toolbars (context toolbars)
  // and Enhanced Code Editor (the source code dialog in the View menu).
  // advtable, footnotes, tableofcontents and advcode are premium plugins.
  plugins: 'lists advlist table advtable codesample accordion pagebreak footnotes tableofcontents visualblocks image quickbars advcode',

  // The paragraph and heading buttons are in the context toolbars below.
  toolbar: [
    'undo redo | blocks | table image | bullist numlist | blockquote note codesample | hr'
  ],

  // Only the menus you list here change. Edit and Table keep their default items.
  // Insert adds accordion and footnotes. Format keeps only block items and adds bullist and numlist.
  // View has the source code dialog and Visual Blocks.
  menu: {
    insert: { title: 'Insert', items: 'image inserttable codesample | hr | pagebreak tableofcontents accordion footnotes' },
    format: { title: 'Format', items: 'styles blocks | bullist numlist | removeformat' },
    view: { title: 'View', items: 'code | visualblocks' }
  },
  menubar: 'edit view insert format table',

  // A custom block format: a note, as an aside element with a class.
  // wrapper: true makes the note wrap paragraphs, like a block quote.
  formats: {
    note: { block: 'aside', classes: 'note', wrapper: true }
  },

  // Enter on an empty line inside a block quote or note ends it, so the next line is a paragraph.
  end_container_on_empty_block: 'blockquote,aside',

  // Every block type the editor can apply, plus the custom note.
  block_formats: 'Paragraph=p; Heading 1=h1; Heading 2=h2; Heading 3=h3; Heading 4=h4; Heading 5=h5; Heading 6=h6; Block quote=blockquote; Div=div; Address=address; Note=note',

  // Image plugin: wrap captioned images in figure and figcaption.
  image_caption: true,

  // Table of Contents plugin: no "Table of Contents" heading in tables of contents it creates or updates.
  tableofcontents_includeheader: false,

  // Context toolbars (Quick Toolbars plugin).
  // Quick Insert shows on an empty line. Quick Selection shows when text is selected.
  quickbars_insert_toolbar: 'paragraph h1 h2 h3 | quicktable quickimage blockquote',
  quickbars_selection_toolbar: 'paragraph h1 h2 h3 h4 h5 h6 blockquote',

  setup: (editor) => {
    // Custom toggle buttons for block formats that have no built-in button.
    // display sets the icon or text, and the tooltip.
    const addBlockButton = (name, format, display) => {
      editor.ui.registry.addToggleButton(name, {
        ...display,
        onAction: () => editor.execCommand('mceToggleFormat', false, format),
        onSetup: (api) => {
          api.setActive(editor.formatter.match(format));
          const changed = editor.formatter.formatChanged(format, (state) => api.setActive(state));
          return () => changed.unbind();
        }
      });
    };
    addBlockButton('paragraph', 'p', { text: 'P', tooltip: 'Paragraph' });
    addBlockButton('note', 'note', { icon: 'line', tooltip: 'Note' });
  },

  // The Writer content CSS, plus the docs demo styles and the note styles below.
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

    /* The note: a green that matches the welcome banner. */
    aside.note {
      border-left: 4px solid #2b423e;
      background: #eef5f3;
      padding: 0.5em 1em;
    }
  `
});
