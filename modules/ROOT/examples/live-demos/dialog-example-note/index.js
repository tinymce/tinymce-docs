tinymce.init({
  selector: 'textarea#dialog-example-note',
  height: 300,
  menubar: false,
  toolbar: 'insertnote',
  setup: (editor) => {
    // Standard dialog: a modal form for inserting a note.
    const noteTypes = { info: 'Info', warning: 'Warning', tip: 'Tip' };
    editor.ui.registry.addButton('insertnote', {
      text: 'Insert note',
      onAction: () => editor.windowManager.open({
        title: 'Insert note',
        body: {
          type: 'panel',
          items: [
            {
              type: 'selectbox',
              name: 'type',
              label: 'Type',
              items: Object.keys(noteTypes).map((value) => ({ value, text: noteTypes[value] }))
            },
            { type: 'textarea', name: 'text', label: 'Text' }
          ]
        },
        initialData: { type: 'info', text: '' },
        buttons: [
          { type: 'cancel', text: 'Cancel' },
          { type: 'submit', text: 'Insert', buttonType: 'primary' }
        ],
        onSubmit: (api) => {
          const { type, text } = api.getData();
          editor.insertContent(`<p><strong>${noteTypes[type]}:</strong> ${editor.dom.encode(text)}</p>`);
          api.close();
        }
      })
    });
  }
});
