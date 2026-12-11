tinymce.init({
  selector: 'textarea#dialog-layout-bar',
  height: 200,
  menubar: false,
  toolbar: 'insertbanner',
  setup: (editor) => {
    // A bar puts the width and height inputs in one row.
    editor.ui.registry.addButton('insertbanner', {
      text: 'Insert banner',
      onAction: () => editor.windowManager.open({
        title: 'Insert banner',
        body: {
          type: 'panel',
          items: [
            {
              type: 'bar',
              items: [
                { type: 'input', name: 'width', label: 'Width' },
                { type: 'input', name: 'height', label: 'Height' }
              ]
            }
          ]
        },
        initialData: { width: '444', height: '58' },
        buttons: [
          { type: 'cancel', text: 'Cancel' },
          { type: 'submit', text: 'Insert', buttonType: 'primary' }
        ],
        onSubmit: (api) => {
          const { width, height } = api.getData();
          editor.insertContent(editor.dom.createHTML('img', {
            src: '{{imagesdir}}/tiny-banner.png',
            alt: 'Tiny banner',
            width,
            height
          }));
          api.close();
        }
      })
    });
  }
});
