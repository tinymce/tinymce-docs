tinymce.init({
  selector: 'textarea#dialog-layout-label',
  height: 200,
  menubar: false,
  toolbar: 'findword',
  setup: (editor) => {
    // Selects the first match for the search text in the content.
    const findWord = (text) => {
      const search = text.toLowerCase();
      const walker = editor.getDoc().createTreeWalker(editor.getBody(), NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        const index = node.data.toLowerCase().indexOf(search);
        if (index !== -1) {
          const rng = editor.dom.createRng();
          rng.setStart(node, index);
          rng.setEnd(node, index + text.length);
          editor.selection.setRng(rng);
          return true;
        }
      }
      return false;
    };

    // A label adds one caption above a group of components:
    // here, a bar with the search input and a Find button.
    editor.ui.registry.addButton('findword', {
      text: 'Find',
      onAction: () => editor.windowManager.open({
        title: 'Find',
        body: {
          type: 'panel',
          items: [
            {
              type: 'label',
              label: 'Search for',
              for: 'findtext',
              items: [
                {
                  type: 'bar',
                  items: [
                    { type: 'input', name: 'findtext', maximized: true },
                    { type: 'button', name: 'find', text: 'Find', buttonType: 'primary' }
                  ]
                }
              ]
            }
          ]
        },
        initialData: { findtext: 'editor' },
        buttons: [
          { type: 'cancel', text: 'Close' }
        ],
        onAction: (api, details) => {
          if (details.name === 'find') {
            const text = api.getData().findtext;
            if (text && findWord(text)) {
              api.close();
            } else {
              editor.notificationManager.open({ text: `No match for "${text}".`, type: 'info', timeout: 3000 });
            }
          }
        }
      })
    });
  }
});
