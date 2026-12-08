tinymce.init({
  selector: 'textarea#annotations',
  height: 300,
  menubar: false,
  toolbar: 'undo redo | adddefinition removedefinition',
  // Glossary annotations get a `data-mce-annotation="glossary"` attribute. This underlines them.
  content_style: '[data-mce-annotation="glossary"] { text-decoration: underline dotted; cursor: help; }',
  setup: (editor) => {
    let nextId = 1;

    // Adds a glossary annotation to the selected text.
    const addDefinition = (definition) => {
      editor.annotator.annotate('glossary', {
        // Each annotation needs its own unique identifier (uid).
        uid: `glossary-${nextId++}`,
        definition
      });
    };

    editor.on('init', () => {
      // Register the annotation type. `decorate` sets the attributes on the annotated text.
      // The `title` attribute shows the definition in a browser tooltip.
      editor.annotator.register('glossary', {
        persistent: true,
        decorate: (uid, data) => ({
          attributes: {
            'data-definition': data.definition,
            title: data.definition
          }
        })
      });

      // Add a definition to the word "WYSIWYG" in the first paragraph, so the demo starts with one term.
      const firstParagraph = editor.getBody().querySelector('p');
      const text = firstParagraph.firstChild;
      const start = text.data.indexOf('WYSIWYG');
      const rng = editor.dom.createRng();
      rng.setStart(text, start);
      rng.setEnd(text, start + 'WYSIWYG'.length);
      editor.selection.setRng(rng);
      addDefinition('What you see is what you get: the content looks the same while editing as when it is published.');
      editor.selection.collapse(true);
      // Starting content is not an undoable change.
      editor.undoManager.clear();
    });

    editor.ui.registry.addButton('adddefinition', {
      text: 'Add definition',
      onAction: () => editor.windowManager.open({
        title: 'Add definition',
        body: {
          type: 'panel',
          items: [ { type: 'textarea', name: 'definition', label: 'Definition' } ]
        },
        initialData: { definition: '' },
        buttons: [
          { type: 'cancel', text: 'Cancel' },
          { type: 'submit', text: 'Add', buttonType: 'primary' }
        ],
        onSubmit: (api) => {
          addDefinition(api.getData().definition);
          api.close();
          editor.focus();
        }
      }),
      // Disable the button when the selection is already in a glossary term.
      onSetup: (buttonApi) => editor.annotator.annotationChanged('glossary', (state) => buttonApi.setEnabled(!state))
    });

    editor.ui.registry.addButton('removedefinition', {
      text: 'Remove definition',
      enabled: false,
      onAction: () => editor.annotator.remove('glossary'),
      // Enable the button only when the selection is in a glossary term.
      onSetup: (buttonApi) => editor.annotator.annotationChanged('glossary', (state) => buttonApi.setEnabled(state))
    });
  }
});
