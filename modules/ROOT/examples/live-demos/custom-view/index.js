tinymce.init({
  selector: 'textarea#custom-view',
  height: 300,
  menubar: false,
  toolbar: 'htmlview | undo redo | bold italic',
  setup: (editor) => {
    let textarea = null;

    // A view replaces the editor area. Its buttons show above the view's container.
    editor.ui.registry.addView('htmlview', {
      buttons: [
        {
          type: 'button',
          text: 'Cancel',
          buttonType: 'secondary',
          onAction: () => editor.execCommand('ToggleView', false, 'htmlview')
        },
        {
          type: 'button',
          text: 'Save HTML',
          buttonType: 'primary',
          onAction: () => {
            editor.setContent(textarea.value);
            editor.execCommand('ToggleView', false, 'htmlview');
          }
        }
      ],
      onShow: (api) => {
        // Build the view's UI inside its own container.
        const container = api.getContainer();
        container.innerHTML = '<textarea style="width: 100%; height: 100%; box-sizing: border-box; padding: 8px; resize: none; font-family: monospace;"></textarea>';
        textarea = container.querySelector('textarea');
        textarea.value = editor.getContent();
      },
      onHide: () => {
        textarea = null;
      }
    });

    editor.ui.registry.addButton('htmlview', {
      icon: 'sourcecode',
      text: 'Edit HTML',
      onAction: () => editor.execCommand('ToggleView', false, 'htmlview')
    });
  }
});
