tinymce.init({
  selector: 'textarea#context-toolbar',
  height: 250,
  menubar: false,
  toolbar: 'undo redo | bold italic | blockquote',
  setup: (editor) => {
    // Shown when text is selected. The buttons are in two groups:
    // `label` shows text before the group's buttons, and `name` is the group's accessible name.
    editor.ui.registry.addContextToolbar('textselection', {
      predicate: () => !editor.selection.isCollapsed(),
      items: [
        { label: 'Format', items: [ 'bold', 'italic', 'underline' ] },
        { name: 'More formatting', items: [ 'moreformats' ] }
      ],
      position: 'selection',
      scope: 'node'
    });

    // A second-level toolbar, opened from the More button above.
    // `navigateback` returns to the first toolbar.
    editor.ui.registry.addContextToolbar('moreformats', {
      launch: { text: 'More' },
      items: 'navigateback strikethrough superscript subscript'
    });

    // Shown when the cursor is in a quote.
    editor.ui.registry.addContextToolbar('quote', {
      predicate: (node) => editor.dom.getParent(node, 'blockquote') !== null,
      items: 'alignleft aligncenter alignright | blockquote',
      position: 'node',
      scope: 'node'
    });
  }
});
