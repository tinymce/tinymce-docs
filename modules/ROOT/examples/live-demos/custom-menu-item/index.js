tinymce.init({
  selector: 'textarea#custom-menu-item',
  height: 400,
  toolbar: false,
  menubar: 'tasks',
  menu: {
    tasks: { title: 'Tasks', items: 'markdone setstatus | coloredlabels' }
  },
  // The same registered menu items, in the right-click menu.
  contextmenu: 'markdone setstatus | coloredlabels',
  setup: (editor) => {
    const statuses = {
      todo: { text: 'To do', color: '#e9ecef' },
      inprogress: { text: 'In progress', color: '#cfe2ff' },
      blocked: { text: 'Blocked', color: '#f8d7da' },
      done: { text: 'Done', color: '#d1e7dd' }
    };
    let coloredLabels = false;

    const labelHtml = (status) => {
      const { text, color } = statuses[status];
      return coloredLabels
        ? `<span data-status="${status}" style="background-color: ${color}; padding: 0 6px; border-radius: 4px;">${text}</span>`
        : `<span data-status="${status}">[${text}]</span>`;
    };

    const getTask = () => editor.selection.getNode().closest('li');

    // Sets the status label of the task the cursor is in.
    const setStatus = (status) => {
      const task = getTask();
      if (!task) {
        return;
      }
      editor.undoManager.transact(() => {
        const label = task.querySelector('span[data-status]');
        if (label) {
          editor.dom.setOuterHTML(label, labelHtml(status));
        } else {
          task.insertAdjacentHTML('beforeend', ` ${labelHtml(status)}`);
        }
      });
      editor.nodeChanged();
    };

    // Enables a menu item only when the cursor is in a task.
    // Menu items run onSetup each time their menu opens.
    const enableInTask = (api) => {
      api.setEnabled(getTask() !== null);
      return () => {};
    };

    // Basic menu item.
    editor.ui.registry.addMenuItem('markdone', {
      text: 'Mark as done',
      icon: 'checkmark',
      onSetup: enableInTask,
      onAction: () => setStatus('done')
    });

    // Nested menu item, with a submenu of statuses.
    editor.ui.registry.addNestedMenuItem('setstatus', {
      text: 'Set status',
      onSetup: enableInTask,
      getSubmenuItems: () => Object.keys(statuses).map((status) => ({
        type: 'menuitem',
        text: statuses[status].text,
        onAction: () => setStatus(status)
      }))
    });

    // Toggle menu item: switches all labels between plain text and colored labels.
    editor.ui.registry.addToggleMenuItem('coloredlabels', {
      text: 'Colored labels',
      onSetup: (api) => {
        api.setActive(coloredLabels);
        return () => {};
      },
      onAction: () => {
        coloredLabels = !coloredLabels;
        editor.undoManager.transact(() => {
          editor.dom.select('span[data-status]').forEach((label) => {
            editor.dom.setOuterHTML(label, labelHtml(label.getAttribute('data-status')));
          });
        });
      }
    });
  }
});
