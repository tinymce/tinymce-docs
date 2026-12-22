tinymce.init({
  selector: 'textarea#contextual-ui',
  height: 250,
  menubar: false,
  plugins: 'link',
  toolbar: 'undo redo | bold italic link',
  // Show only the custom context menu items registered below.
  contextmenu: 'insertdate | inserthr',
  setup: (editor) => {
    const getLink = () => {
      const node = editor.selection.getNode();
      return node.nodeName.toLowerCase() === 'a' ? node : null;
    };

    // Context toolbar: shown when text is selected.
    editor.ui.registry.addContextToolbar('textselection', {
      predicate: () => !editor.selection.isCollapsed(),
      items: 'bold italic | link',
      position: 'selection',
      scope: 'node'
    });

    // Context form: shown when the cursor is in a link.
    editor.ui.registry.addContextForm('linkform', {
      label: 'Link',
      predicate: (node) => node.nodeName.toLowerCase() === 'a',
      placeholder: 'https://www.example.com',
      initValue: () => {
        const link = getLink();
        return link ? link.getAttribute('href') : '';
      },
      position: 'node',
      scope: 'node',
      commands: [
        {
          type: 'contextformbutton',
          icon: 'checkmark',
          tooltip: 'Update link',
          primary: true,
          onAction: (formApi) => {
            editor.execCommand('mceInsertLink', false, formApi.getValue());
            formApi.hide();
          }
        },
        {
          type: 'contextformbutton',
          icon: 'unlink',
          tooltip: 'Remove link',
          onAction: (formApi) => {
            editor.execCommand('Unlink');
            formApi.hide();
          }
        }
      ]
    });

    // Context menu: custom menu items shown on right-click.
    editor.ui.registry.addMenuItem('insertdate', {
      text: 'Insert today\'s date',
      icon: 'insert-time',
      onAction: () => editor.insertContent(new Date().toLocaleDateString())
    });

    editor.ui.registry.addMenuItem('inserthr', {
      text: 'Insert horizontal line',
      icon: 'horizontal-rule',
      onAction: () => editor.execCommand('InsertHorizontalRule')
    });
  }
});
