tinymce.init({
  selector: 'textarea#context-menu',
  height: 300,
  menubar: false,
  plugins: 'link table',
  toolbar: 'undo redo | bold italic | blockquote',
  // Built-in sections from the link and table plugins, then the custom quote section.
  contextmenu: 'link table quote',
  setup: (editor) => {
    editor.ui.registry.addMenuItem('removequote', {
      icon: 'quote',
      text: 'Remove quote',
      onAction: () => editor.execCommand('mceBlockQuote')
    });

    // A context menu section. `update` runs on each right-click, and returns the items to show.
    // An empty string shows nothing from this section.
    editor.ui.registry.addContextMenu('quote', {
      update: (element) => editor.dom.getParent(element, 'blockquote') ? 'removequote' : ''
    });
  }
});
