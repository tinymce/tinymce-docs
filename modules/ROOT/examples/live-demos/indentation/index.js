tinymce.init({
  selector: 'textarea#indentation',
  height: 720,
  plugins: [
    'advlist', 'autolink', 'lists', 'link', 'image', 'charmap', 'preview',
    'anchor', 'searchreplace', 'visualblocks', 'advcode', 'fullscreen',
    'insertdatetime', 'media', 'table', 'help', 'wordcount'
  ],
  toolbar: 'outdent indent | undo redo | blocks | ' +
    'bold italic backcolor | alignleft aligncenter ' +
    'alignright alignjustify | bullist numlist | ' +
    'removeformat | help',
  // Each indent adds 24px of padding, instead of the default 40px.
  indentation: '24px',
  // Lists can nest three levels deep.
  list_max_depth: 3,
  content_css: 'writer',
  content_style: `
    /* Shared docs demo styles (content-style-final.css), used across demos with content_css: 'writer'. Keep these styles in line with the shared source. */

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
