tinymce.init({
  selector: 'textarea#dialog-basic-components',
  height: 200,
  menubar: false,
  toolbar: 'allcomponents',
  // The urlinput component shows a file picker button only when this callback is set.
  file_picker_callback: (callback) => {
    callback('https://www.tiny.cloud/', { text: 'Tiny' });
  },
  setup: (editor) => {
    const initialData = {
      // Text
      input: 'Some text',
      textarea: 'More text, on more than one line.',
      urlinput: { value: '' },
      sizeinput: { width: '444', height: '58' },
      // Choices
      checkbox: true,
      listbox: 'two',
      selectbox: 'one',
      slider: 50,
      colorinput: '#335DFF',
      colorpicker: '#335DFF',
      // Media
      dropzone: [],
      // Set the zoom and size too. The image is on a hidden tab, so it does not load until
      // the tab is shown. Without these values, setData() fails until then.
      imagepreview: { url: '{{imagesdir}}/tiny-banner.png', zoom: 0.5, cachedWidth: 888, cachedHeight: 115 },
      iframe: '<!DOCTYPE html><html><body><p>This text is in an <strong>iframe</strong>.</p></body></html>'
    };

    editor.ui.registry.addButton('allcomponents', {
      text: 'All components',
      onAction: () => editor.windowManager.open({
        title: 'All basic components',
        size: 'medium',
        body: {
          type: 'tabpanel',
          tabs: [
            {
              name: 'text',
              title: 'Text',
              items: [
                { type: 'input', name: 'input', label: 'Input' },
                { type: 'textarea', name: 'textarea', label: 'Text area' },
                { type: 'urlinput', name: 'urlinput', filetype: 'file', label: 'URL input' },
                { type: 'sizeinput', name: 'sizeinput', label: 'Size input' }
              ]
            },
            {
              name: 'choices',
              title: 'Choices',
              items: [
                { type: 'checkbox', name: 'checkbox', label: 'Checkbox' },
                {
                  type: 'listbox',
                  name: 'listbox',
                  label: 'List box',
                  items: [
                    { text: 'One', value: 'one' },
                    { text: 'Two', value: 'two' },
                    { text: 'More', items: [ { text: 'Three', value: 'three' } ] }
                  ]
                },
                {
                  type: 'selectbox',
                  name: 'selectbox',
                  label: 'Select box',
                  items: [
                    { text: 'One', value: 'one' },
                    { text: 'Two', value: 'two' }
                  ]
                },
                { type: 'slider', name: 'slider', label: 'Slider', min: 0, max: 100 },
                { type: 'colorinput', name: 'colorinput', label: 'Color input' },
                { type: 'colorpicker', name: 'colorpicker', label: 'Color picker' }
              ]
            },
            {
              name: 'media',
              title: 'Media',
              items: [
                { type: 'dropzone', name: 'dropzone', label: 'Dropzone' },
                // Components without a label option are wrapped in a label component.
                {
                  type: 'label',
                  label: 'Image preview',
                  items: [
                    { type: 'imagepreview', name: 'imagepreview', height: '120px' }
                  ]
                },
                { type: 'iframe', name: 'iframe', label: 'Iframe' }
              ]
            },
            {
              name: 'display',
              title: 'Display',
              items: [
                {
                  type: 'label',
                  label: 'Alert banner',
                  items: [
                    { type: 'alertbanner', level: 'info', icon: 'info', text: 'A message for the user, with an icon.' }
                  ]
                },
                {
                  type: 'label',
                  label: 'HTML panel',
                  items: [
                    { type: 'htmlpanel', html: '<p>Any HTML, such as <strong>bold text</strong>.</p>' }
                  ]
                },
                {
                  type: 'label',
                  label: 'Table',
                  items: [
                    {
                      type: 'table',
                      header: [ 'Component', 'Returns data' ],
                      cells: [
                        [ 'alertbanner', 'No' ],
                        [ 'htmlpanel', 'No' ],
                        [ 'table', 'No' ],
                        [ 'tree', 'No' ]
                      ]
                    }
                  ]
                },
                {
                  type: 'label',
                  label: 'Tree',
                  items: [
                    {
                      type: 'tree',
                      items: [
                        {
                          type: 'directory',
                          id: 'docs',
                          title: 'Docs',
                          children: [
                            { type: 'leaf', id: 'intro', title: 'Introduction' },
                            { type: 'leaf', id: 'setup', title: 'Setup' }
                          ]
                        },
                        { type: 'leaf', id: 'readme', title: 'Read me' }
                      ],
                      onLeafAction: (id) => console.log(`Tree item clicked: ${id}`)
                    }
                  ]
                },
                {
                  type: 'label',
                  label: 'Button',
                  items: [
                    { type: 'button', name: 'restore', text: 'Restore the starting values' }
                  ]
                }
              ]
            }
          ]
        },
        initialData,
        buttons: [
          { type: 'cancel', text: 'Cancel' },
          { type: 'submit', text: 'Insert values', buttonType: 'primary' }
        ],
        onAction: (api, details) => {
          if (details.name === 'restore') {
            api.setData(initialData);
          }
        },
        onSubmit: (api) => {
          // Show the data that getData() returns, as formatted JSON.
          const data = api.getData();
          editor.insertContent(`<pre>${editor.dom.encode(JSON.stringify(data, null, 2))}</pre>`);
          api.close();
        }
      })
    });
  }
});
