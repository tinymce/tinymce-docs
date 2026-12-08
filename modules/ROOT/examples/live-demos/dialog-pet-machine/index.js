tinymce.init({
  selector: 'textarea#dialog-pet-machine',
  height: 200,
  menubar: false,
  toolbar: 'addpet',
  setup: (editor) => {
    // A dialog that inserts a sentence about a pet.
    const dialogConfig = {
      title: 'Add a pet',
      body: {
        type: 'panel',
        items: [
          {
            type: 'input',
            name: 'petname',
            label: 'Pet name'
          },
          {
            type: 'checkbox',
            name: 'isdog',
            label: 'This pet is a dog'
          }
        ]
      },
      buttons: [
        {
          type: 'cancel',
          text: 'Cancel'
        },
        {
          type: 'submit',
          text: 'Insert',
          buttonType: 'primary'
        }
      ],
      initialData: {
        petname: 'Biscuit',
        isdog: false
      },
      onSubmit: (api) => {
        const data = api.getData();
        const pet = data.isdog ? 'dog' : 'cat';
        editor.insertContent(`<p>My ${pet}'s name is <strong>${editor.dom.encode(data.petname)}</strong>.</p>`);
        api.close();
      }
    };

    editor.ui.registry.addButton('addpet', {
      text: 'Add pet',
      onAction: () => editor.windowManager.open(dialogConfig)
    });
  }
});
