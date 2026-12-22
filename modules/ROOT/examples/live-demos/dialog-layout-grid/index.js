tinymce.init({
  selector: 'textarea#dialog-layout-grid',
  height: 200,
  menubar: false,
  toolbar: 'addcontact',
  setup: (editor) => {
    // A grid with two columns places the inputs in two rows of two.
    editor.ui.registry.addButton('addcontact', {
      text: 'Add contact',
      onAction: () => editor.windowManager.open({
        title: 'Add contact',
        body: {
          type: 'panel',
          items: [
            {
              type: 'grid',
              columns: 2,
              items: [
                { type: 'input', name: 'firstname', label: 'First name' },
                { type: 'input', name: 'lastname', label: 'Last name' },
                { type: 'input', name: 'email', label: 'Email' },
                { type: 'input', name: 'phone', label: 'Phone' }
              ]
            }
          ]
        },
        initialData: { firstname: 'Ada', lastname: 'Lovelace', email: 'ada@example.com', phone: '555 0100' },
        buttons: [
          { type: 'cancel', text: 'Cancel' },
          { type: 'submit', text: 'Insert', buttonType: 'primary' }
        ],
        onSubmit: (api) => {
          const data = api.getData();
          const enc = editor.dom.encode;
          editor.insertContent(
            `<p><strong>${enc(data.firstname)} ${enc(data.lastname)}</strong><br>` +
            `${enc(data.email)}<br>${enc(data.phone)}</p>`
          );
          api.close();
        }
      })
    });
  }
});
