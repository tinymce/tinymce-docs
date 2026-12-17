tinymce.init({
  selector: 'textarea#dialog-types',
  height: 400,
  menubar: false,
  plugins: 'code charmap image',
  toolbar: 'code charmap image | insertnote feedback quickreplies linklibrary',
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

    // Inline dialog next to the toolbar: a short feedback form.
    editor.ui.registry.addButton('feedback', {
      text: 'Feedback',
      onAction: () => editor.windowManager.open({
        title: 'Feedback',
        body: {
          type: 'panel',
          items: [
            {
              type: 'selectbox',
              name: 'rating',
              label: 'How ready is this draft?',
              items: [
                { value: 'ready', text: 'Ready to send' },
                { value: 'almost', text: 'Almost there' },
                { value: 'rework', text: 'Needs rework' }
              ]
            },
            { type: 'textarea', name: 'feedback', label: 'Comments', placeholder: 'What do you think of this draft?', maximized: true }
          ]
        },
        initialData: { rating: 'almost', feedback: '' },
        buttons: [
          { type: 'cancel', text: 'Cancel' },
          { type: 'submit', text: 'Send', buttonType: 'primary' }
        ],
        onSubmit: (api) => {
          api.close();
          editor.notificationManager.open({ text: 'Thanks for your feedback.', type: 'success', timeout: 3000 });
        }
      }, { inline: 'toolbar' })
    });

    // Inline dialog at the bottom of the editor: a row of quick replies.
    // persistent keeps it open while the user moves the cursor in the content.
    // Inserting a reply closes it.
    const replies = {
      thanks: 'Thanks!',
      soundsgood: 'Sounds good.',
      regards: 'Kind regards,'
    };
    editor.ui.registry.addButton('quickreplies', {
      text: 'Quick replies',
      onAction: () => editor.windowManager.open({
        title: 'Quick replies',
        body: {
          type: 'panel',
          items: [
            {
              type: 'bar',
              items: Object.keys(replies).map((name) => ({ type: 'button', name, text: replies[name] }))
            }
          ]
        },
        buttons: [],
        onAction: (api, details) => {
          editor.insertContent(`${replies[details.name]} `);
          api.close();
        }
      }, { inline: 'bottom', persistent: true })
    });

    // URL dialog: loads a separate web page, which sends messages to the editor
    // to insert a link and close the dialog.
    editor.ui.registry.addButton('linklibrary', {
      text: 'Link library',
      onAction: () => editor.windowManager.openUrl({
        title: 'Link library',
        url: '{{attachmentsdir}}/url-dialog-demo/link-library.html',
        height: 400,
        width: 600
      })
    });
  }
});
