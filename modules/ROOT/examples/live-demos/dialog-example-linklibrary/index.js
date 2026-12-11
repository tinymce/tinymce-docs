tinymce.init({
  selector: 'textarea#dialog-example-linklibrary',
  height: 200,
  menubar: false,
  toolbar: 'linklibrary',
  setup: (editor) => {
    // URL dialog: loads a separate web page, which sends messages to the editor
    // to insert a link and close the dialog.
    editor.ui.registry.addButton('linklibrary', {
      text: 'Link library',
      onAction: () => editor.windowManager.openUrl({
        title: 'Link library',
        url: '{{attachmentsdir}}/url-dialog-demo/link-library.html',
        height: 400,
        width: 600
      })
    });
  }
});
