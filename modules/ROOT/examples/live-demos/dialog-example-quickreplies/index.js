tinymce.init({
  selector: 'textarea#dialog-example-quickreplies',
  height: 250,
  menubar: false,
  toolbar: 'quickreplies',
  setup: (editor) => {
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
  }
});
