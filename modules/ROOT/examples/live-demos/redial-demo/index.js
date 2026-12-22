tinymce.init({
  selector: 'textarea#redial-demo',
  height: 200,
  menubar: false,
  toolbar: 'adoptpet',
  setup: (editor) => {
    const pets = { cat: 'a cat', dog: 'a dog', rabbit: 'a rabbit' };

    // Page 1: the adoption terms. Next is enabled when the checkbox is checked.
    const page1Config = {
      title: 'Adopt a pet (1 of 2)',
      body: {
        type: 'panel',
        items: [
          {
            type: 'htmlpanel',
            html: '<p>Before you choose a pet, please read the adoption terms. Pets need food, exercise, and a visit to the vet once a year.</p>'
          },
          {
            type: 'checkbox',
            name: 'agreeterms',
            label: 'I agree to the adoption terms'
          }
        ]
      },
      initialData: {
        agreeterms: false
      },
      buttons: [
        {
          type: 'cancel',
          text: 'Cancel'
        },
        {
          type: 'custom',
          name: 'next',
          text: 'Next',
          buttonType: 'primary',
          enabled: false
        }
      ],
      onChange: (api) => {
        // Enable Next only when the terms are agreed to.
        api.setEnabled('next', api.getData().agreeterms);
      },
      onAction: (api, details) => {
        if (details.name === 'next') {
          api.redial(page2Config);
        }
      }
    };

    // Page 2: choose a pet. Back returns to page 1, and Done inserts the choice.
    const page2Config = {
      title: 'Adopt a pet (2 of 2)',
      body: {
        type: 'panel',
        items: [
          {
            type: 'selectbox',
            name: 'pettype',
            label: 'Choose a pet',
            items: [
              { value: 'cat', text: 'Cat' },
              { value: 'dog', text: 'Dog' },
              { value: 'rabbit', text: 'Rabbit' }
            ]
          }
        ]
      },
      initialData: {
        pettype: 'cat'
      },
      buttons: [
        {
          type: 'custom',
          name: 'back',
          text: 'Back'
        },
        {
          type: 'custom',
          name: 'done',
          text: 'Done',
          buttonType: 'primary'
        }
      ],
      onAction: (api, details) => {
        if (details.name === 'back') {
          api.redial(page1Config);
        } else if (details.name === 'done') {
          editor.insertContent(`<p>You chose to adopt ${pets[api.getData().pettype]}.</p>`);
          api.close();
        }
      }
    };

    editor.ui.registry.addButton('adoptpet', {
      text: 'Adopt a pet',
      onAction: () => editor.windowManager.open(page1Config)
    });
  }
});
