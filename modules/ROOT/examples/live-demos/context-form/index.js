tinymce.init({
  selector: 'textarea#context-form',
  height: 250,
  menubar: false,
  plugins: 'link',
  toolbar: 'undo redo | bold italic',
  setup: (editor) => {
    const getLink = () => editor.dom.getParent(editor.selection.getNode(), 'a[href]');
    let openInNewTab = false;

    // Context form: shown when the cursor is in a link.
    // The `launch` option also registers a `form:linkform` button, used in the context toolbar below.
    editor.ui.registry.addContextForm('linkform', {
      launch: { type: 'contextformbutton', icon: 'link', tooltip: 'Add link' },
      label: 'Link',
      predicate: (node) => node.nodeName.toLowerCase() === 'a' && node.hasAttribute('href'),
      placeholder: 'https://www.example.com',
      initValue: () => {
        const link = getLink();
        openInNewTab = link !== null && link.target === '_blank';
        return link ? link.getAttribute('href') : '';
      },
      commands: [
        {
          type: 'contextformbutton',
          icon: 'checkmark',
          tooltip: 'Apply link',
          primary: true,
          onAction: (formApi) => {
            editor.execCommand('mceInsertLink', false, {
              href: formApi.getValue(),
              target: openInNewTab ? '_blank' : null
            });
            formApi.hide();
          }
        },
        {
          // A toggle button keeps an on or off state.
          type: 'contextformtogglebutton',
          icon: 'new-tab',
          tooltip: 'Open in a new tab',
          onSetup: (buttonApi) => {
            buttonApi.setActive(openInNewTab);
            return () => {};
          },
          onAction: (formApi, buttonApi) => {
            openInNewTab = !buttonApi.isActive();
            buttonApi.setActive(openInNewTab);
          }
        },
        {
          type: 'contextformbutton',
          icon: 'unlink',
          tooltip: 'Remove link',
          onAction: (formApi) => {
            editor.execCommand('unlink');
            formApi.hide();
          }
        }
      ]
    });

    // Context toolbar: shown when text outside a link is selected.
    editor.ui.registry.addContextToolbar('addlink', {
      predicate: () => !editor.selection.isCollapsed() && getLink() === null,
      items: 'form:linkform',
      position: 'selection',
      scope: 'node'
    });
  }
});
