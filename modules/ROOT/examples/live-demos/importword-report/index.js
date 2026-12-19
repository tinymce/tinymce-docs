// Step 1: Start a session. In a real application, the user management process does this.
// This demo starts a session for a random user.
const apiKey = '{{tinymceai_demo_api_key}}';
const isLoggedIn = fetch(`https://demo.api.tiny.cloud/1/${apiKey}/auth/random`, { method: "POST", credentials: "include" });

// Step 2: After the session starts, fetch a JWT for Import from Word, Export to Word and Export to PDF.
const tokenProvider = (service) => async () => {
  return isLoggedIn.then(() =>
    fetch(`https://demo.api.tiny.cloud/1/${apiKey}/jwt/${service}`, { credentials: "include" })
      .then(resp => resp.text())
      .then(token => ({ token }))
  );
};

tinymce.init({
  selector: 'textarea#importword-report',
  height: 700,
  plugins: [
    'importword', 'exportword', 'exportpdf', 'powerpaste',
    'footnotes', 'table', 'lists', 'advlist', 'image', 'link',
    'advcode', 'charmap', 'emoticons', 'anchor'
  ],
  // "importwordlabel" is the custom Import button added in setup below.
  toolbar: 'undo redo | importwordlabel | exportword exportpdf | ' +
    'bold italic underline | forecolor backcolor | align lineheight | removeformat | ' +
    'blocks fontfamily fontsize | bullist numlist outdent indent | hr image table | emoticons charmap | link anchor | footnotes footnotesupdate',
  toolbar_mode: 'wrap',
  // Content styles: TinyMCE's built-in writer content CSS, plus a few general styles on top.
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

    /* Space between an image aligned left or right (Align button) and the text that wraps around it. */
    .mce-content-body img[style*="float: right"] {
      margin: 4px 0 12px 20px;
    }
    .mce-content-body img[style*="float: left"] {
      margin: 4px 20px 12px 0;
    }
  `,
  // Pasted Word content keeps its formatting.
  powerpaste_word_import: 'merge',
  // Imported content keeps the Word document's own styles (headings, colors, tables),
  // but not its default font, size and line spacing, so it matches the rest of the content.
  importword_converter_options: {
    formatting: {
      styles: 'inline',
      resets: 'inline',
      defaults: 'none'
    }
  },
  // Pressing Enter starts a new paragraph without the text formatting before the cursor.
  // Imported headings keep their color and size as text formatting, so without this
  // the paragraph after a heading would get the heading's color and size too.
  keep_styles: false,
  importword_token_provider: tokenProvider('importword'),
  exportword_token_provider: tokenProvider('exportword'),
  exportpdf_token_provider: tokenProvider('exportpdf'),
  setup: (editor) => {
    // The built-in importword button shows only an icon. This demo adds a button with
    // a text label, so it is easier to find. It runs the same command as importword.
    editor.ui.registry.addButton('importwordlabel', {
      icon: 'import-word',
      text: 'Import',
      tooltip: 'Import from Word',
      onAction: () => editor.execCommand('ImportWord')
    });
  }
});
