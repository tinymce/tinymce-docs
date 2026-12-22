tinymce.init({
  selector: 'textarea#notifications',
  height: 250,
  menubar: false,
  toolbar: 'notifyinfo notifysuccess notifywarning notifyerror | notifytimed notifyprogress notifyicon',
  toolbar_mode: 'wrap',
  setup: (editor) => {
    const notify = (spec) => editor.notificationManager.open(spec);

    // Show a notification when the editor loads. It closes by itself after 5 seconds.
    editor.on('init', () => {
      notify({ type: 'info', text: 'Click the toolbar buttons to see more notifications. This will disappear in 5 seconds.', timeout: 5000 });
    });

    // One button for each notification type.
    const types = [
      { type: 'info', text: 'Info', message: 'An info notification. Click the close button to close it.' },
      { type: 'success', text: 'Success', message: 'A success notification.' },
      { type: 'warning', text: 'Warning', message: 'A warning notification.' },
      { type: 'error', text: 'Error', message: 'An error notification.' }
    ];
    types.forEach(({ type, text, message }) => {
      editor.ui.registry.addButton(`notify${type}`, {
        text,
        onAction: () => notify({ type, text: message })
      });
    });

    // `timeout` closes the notification after a number of milliseconds.
    editor.ui.registry.addButton('notifytimed', {
      text: 'Timed',
      onAction: () => notify({ type: 'info', text: 'This notification closes after 3 seconds.', timeout: 3000 })
    });

    // `progressBar` shows a progress bar. Set its value with `progressBar.value()`.
    editor.ui.registry.addButton('notifyprogress', {
      text: 'Progress',
      onAction: () => {
        const notification = notify({ text: 'Uploading…', progressBar: true });
        let percent = 0;
        const timer = setInterval(() => {
          percent += 20;
          notification.progressBar.value(percent);
          if (percent >= 100) {
            clearInterval(timer);
            notification.close();
            notify({ type: 'success', text: 'Upload finished.', timeout: 3000 });
          }
        }, 500);
      }
    });

    // `icon` replaces the type's icon with any icon from the icon pack.
    editor.ui.registry.addButton('notifyicon', {
      text: 'Icon',
      onAction: () => notify({ text: 'A notification with the comment icon.', icon: 'comment' })
    });
  }
});
