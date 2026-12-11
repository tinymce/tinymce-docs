tinymce.init({
  selector: 'textarea#dialog-layout-collection',
  height: 200,
  menubar: false,
  toolbar: 'insertsymbol',
  setup: (editor) => {
    // Each collection item has a name (text), the value to insert, and what to show (icon).
    const symbols = [
      [ 'Euro sign', '€' ], [ 'Pound sign', '£' ], [ 'Yen sign', '¥' ],
      [ 'Copyright sign', '©' ], [ 'Registered sign', '®' ], [ 'Trade mark sign', '™' ],
      [ 'Right arrow', '→' ], [ 'Left arrow', '←' ], [ 'Check mark', '✓' ]
    ].map(([ text, value ]) => ({ text, value, icon: value }));

    editor.ui.registry.addButton('insertsymbol', {
      text: 'Insert symbol',
      onAction: () => editor.windowManager.open({
        title: 'Insert symbol',
        body: {
          type: 'panel',
          items: [
            { type: 'collection', name: 'symbols' }
          ]
        },
        initialData: { symbols },
        buttons: [
          { type: 'cancel', text: 'Close' }
        ],
        onAction: (api, details) => {
          // Clicking an item runs onAction with the collection's name and the item's value.
          if (details.name === 'symbols') {
            editor.insertContent(details.value);
            api.close();
          }
        }
      })
    });
  }
});
