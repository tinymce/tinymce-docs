tinymce.init({
  selector: 'textarea#advcode',
  height: 640,
  plugins: [
    // The Enhanced Code Editor plugin. The Full screen plugin adds a Fullscreen button
    // to the code editor in inline mode.
    'advcode', 'fullscreen',
    // Plugins that add content and formatting controls. Each control adds or changes HTML.
    'accordion', 'advlist', 'anchor', 'charmap', 'codesample', 'emoticons',
    'image', 'link', 'lists', 'media', 'powerpaste', 'table'
  ],
  toolbar: 'codedialog codeinline | undo redo | blocks | bold italic backcolor align | ' +
    'bullist numlist outdent indent | link image table | removeformat',
  setup: (editor) => {
    // A toolbar button that opens the code editor in a dialog.
    // The mceCodeEditor command opens a dialog when advcode_inline is not set.
    editor.ui.registry.addButton('codedialog', {
      icon: 'new-tab',
      text: 'Code dialog',
      tooltip: 'Open the code in a dialog',
      onAction: () => editor.execCommand('mceCodeEditor')
    });
    // A toolbar button that opens the code editor in inline mode, in place of the content.
    // The ToggleView command shows the 'code' view, which the Enhanced Code Editor plugin adds.
    editor.ui.registry.addButton('codeinline', {
      icon: 'edit-block',
      text: 'Inline code',
      tooltip: 'Open the code inline, in place of the content',
      onAction: () => editor.execCommand('ToggleView', false, 'code')
    });
  },
  // Content styles: the built-in writer content CSS, plus rules for text, headings, links,
  // captions and tables of contents.
  content_css: 'writer',
  content_style: `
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

    /* Caption color that passes WCAG AA (writer's #999 does not). */
    .mce-content-body figcaption {
      color: #59636e;
    }

    /* Table of contents: no border, and the heading and top-level entries line up with body text. */
    .mce-content-body .mce-toc {
      border: none;
    }
    .mce-content-body .mce-toc h2 {
      margin-inline: 0;
    }
    .mce-content-body .mce-toc > ul {
      padding-left: 0;
    }
  `
});
