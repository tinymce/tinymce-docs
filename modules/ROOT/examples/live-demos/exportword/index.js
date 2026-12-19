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
  selector: 'textarea#exportword',
  height: 700,
  plugins: [
    'exportword', 'importword', 'exportpdf', 'powerpaste', 'pagebreak',
    'table', 'lists', 'advlist', 'image', 'link',
    'advcode', 'charmap', 'emoticons', 'anchor'
  ],
  // "exportwordlabel" is the custom Export button added in setup below.
  toolbar: 'undo redo | exportwordlabel | importword exportpdf | ' +
    'bold italic underline | forecolor backcolor | align lineheight | removeformat | ' +
    'blocks fontfamily fontsize | bullist numlist outdent indent | hr pagebreak image table | emoticons charmap | link anchor',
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
  // The Page break button inserts this element. Export to Word turns it into a page break.
  pagebreak_separator: '<div style="break-after: page"></div>',
  // A page break inserted inside a paragraph splits the paragraph, so the break sits between two paragraphs.
  pagebreak_split_block: true,
  // Settings for the exported Word file: page size and margins, a header for the first page,
  // a header for the other pages, a footer with page numbers, and a watermark.
  exportword_converter_options: {
    document: {
      size: 'Letter',
      margins: {
        top: '0.8in',
        bottom: '0.8in',
        left: '1in',
        right: '1in'
      }
    },
    headers: {
      first: {
        html: '<p><strong>Larkfield Coffee</strong> | Staff report</p>',
        css: 'p { font-family: Aptos, Calibri, Arial, sans-serif; font-size: 9pt; color: #34495e; text-align: right; }'
      },
      default: {
        html: '<p>Larkfield Coffee: Q3 2026 report</p>',
        css: 'p { font-family: Aptos, Calibri, Arial, sans-serif; font-size: 9pt; color: #34495e; text-align: right; }'
      }
    },
    footers: {
      first: {
        html: '<p>Page <span class="pageNumber"></span> of <span class="totalPages"></span></p>',
        css: 'p { font-family: Aptos, Calibri, Arial, sans-serif; font-size: 9pt; color: #34495e; text-align: center; }'
      },
      default: {
        html: '<p>Page <span class="pageNumber"></span> of <span class="totalPages"></span></p>',
        css: 'p { font-family: Aptos, Calibri, Arial, sans-serif; font-size: 9pt; color: #34495e; text-align: center; }'
      }
    },
    watermark: {
      source: 'https://moxiecode.cachefly.net/tinymce/v9/images/logo.png',
      washout: true
    }
  },
  // Styles for the exported Word file only: all text uses Aptos, Word's default font,
  // and headings are bold.
  exportword_converter_style: '* { font-family: Aptos, Calibri, Arial, sans-serif !important; } ' +
    'h1, h2, h3 { font-weight: bold !important; }',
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
  // The headings here, and imported headings, have their color (and size) as text formatting,
  // so without this the paragraph after a heading would get the heading's color too.
  keep_styles: false,
  importword_token_provider: tokenProvider('importword'),
  exportword_token_provider: tokenProvider('exportword'),
  exportpdf_token_provider: tokenProvider('exportpdf'),
  setup: (editor) => {
    // The built-in exportword button shows only an icon. This demo adds a button with
    // a text label, so it is easier to find. It runs the same command as exportword.
    editor.ui.registry.addButton('exportwordlabel', {
      icon: 'export-word',
      text: 'Export',
      tooltip: 'Export to Word',
      context: 'any',
      onAction: () => editor.execCommand('ExportWord')
    });
  }
});
