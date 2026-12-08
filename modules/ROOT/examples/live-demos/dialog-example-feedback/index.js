tinymce.init({
  selector: 'textarea#dialog-example-feedback',
  height: 350,
  menubar: false,
  toolbar: 'feedback',
  setup: (editor) => {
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
  }
});
