tinymce.init({
  selector: 'textarea#inline-css',
  plugins: ['inlinecss', 'link', 'lists', 'table', 'code'],
  toolbar: 'undo redo | styles | bold italic | link | bullist numlist | table | code',
  menubar: false,
  height: 500,
  content_css: 'writer',
  content_style: `
    /* Shared docs demo styles. Use with content_css: 'writer'. */
    .mce-content-body { color: #212529; line-height: 1.5; }
    .mce-content-body :is(h1, h2, h3, h4, h5, h6) { font-weight: 600; line-height: 1.25; margin-block: 2rem 1rem; }
    .mce-content-body a { color: #0969da; }
    .mce-content-body figcaption { color: #59636e; }

    /* Styles for this demo's email content */
    h1 { color: #1f5130; }
    .preheader { color: #6b7280; font-size: 14px; }
    .callout { background-color: #eef6ee; border-left: 4px solid #2f7d4a; padding: 4px 16px; }
    .picks th { background-color: #2f7d4a; color: #ffffff; text-align: left; }
    .picks tr:nth-child(even) td { background-color: #f3f7f3; }
    a.button { display: inline-block; padding: 10px 20px; border-radius: 6px; background-color: #2f7d4a; color: #ffffff; font-weight: bold; text-decoration: none; }
    a.button:hover { background-color: #1f5130; } /* Not inlined: :hover depends on state */
    .footer { color: #6b7280; font-size: 12px; }
  `,
  setup: (editor) => {
    // Show the output as soon as the editor is ready
    editor.on('init', () => showInlinedContent(editor));

    // Update the output after each edit, once the user pauses for half a second
    let timer;
    editor.on('input change undo redo SetContent', () => {
      clearTimeout(timer);
      timer = setTimeout(() => showInlinedContent(editor), 500);
    });
  }
});

const standardOutput = document.getElementById('inline-css-html-standard');
const inlinedOutput = document.getElementById('inline-css-html-inlined');
const renderedPanel = document.getElementById('inline-css-rendered-panel');
const renderedOutput = document.getElementById('inline-css-frame');
const latest = { standard: '', inlined: '' };

// Show HTML in a code box, with syntax highlighting when highlight.js is available
const showHtml = (element, html) => {
  if (window.hljs) {
    element.innerHTML = window.hljs.highlight(html, { language: 'xml' }).value;
  } else {
    element.textContent = html;
  }
};

// Size the iframe to its content. A closed accordion has no height, so only do this while it's open.
const resizeFrame = () => {
  const doc = renderedOutput.contentDocument;
  if (renderedPanel.open && doc && doc.documentElement) {
    renderedOutput.style.height = Math.ceil(doc.documentElement.getBoundingClientRect().height) + 'px';
  }
};

const showInlinedContent = (editor) => {
  latest.standard = editor.getContent();
  showHtml(standardOutput, latest.standard);

  editor.plugins.inlinecss.getContent().then((result) => {
    latest.inlined = result.html;
    showHtml(inlinedOutput, result.html);

    // Render the inlined HTML in an iframe, so the page's own styles don't affect it
    renderedOutput.onload = resizeFrame;
    renderedOutput.srcdoc = '<base target="_blank">' + result.html;
  });
};

renderedPanel.addEventListener('toggle', resizeFrame);

document.querySelectorAll('.inline-css-demo [data-copy]').forEach((button) => {
  button.addEventListener('click', () => {
    navigator.clipboard.writeText(latest[button.dataset.copy]).then(() => {
      button.textContent = 'Copied';
      setTimeout(() => { button.textContent = 'Copy'; }, 1500);
    });
  });
});
