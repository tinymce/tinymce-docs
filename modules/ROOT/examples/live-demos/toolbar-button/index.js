tinymce.init({
  selector: 'textarea#toolbar-button',
  height: 400,
  menubar: false,
  toolbar: 'inserttime dateformat weekday relativedate',
  setup: (editor) => {
    // Shared settings, changed by the split button and the toggle button.
    let dateFormat = 'long';
    let includeWeekday = false;

    const formatNames = { short: 'Short date', long: 'Long date', iso: 'ISO date' };

    const formatDate = (date) => {
      if (dateFormat === 'iso') {
        return date.toISOString().slice(0, 10);
      }
      const options = dateFormat === 'short'
        ? { year: 'numeric', month: 'numeric', day: 'numeric' }
        : { year: 'numeric', month: 'long', day: 'numeric' };
      if (includeWeekday) {
        options.weekday = 'long';
      }
      return date.toLocaleDateString(undefined, options);
    };

    const insertDate = (date) => {
      editor.insertContent(`<time datetime="${date.toISOString().slice(0, 10)}">${formatDate(date)}</time>&nbsp;`);
    };

    const daysFromToday = (days) => {
      const date = new Date();
      date.setDate(date.getDate() + days);
      return date;
    };

    // Basic button: inserts the current time.
    // onSetup disables it when the cursor is already in a <time> element.
    editor.ui.registry.addButton('inserttime', {
      icon: 'insert-time',
      tooltip: 'Insert current time',
      onAction: () => {
        const now = new Date();
        const time = now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
        editor.insertContent(`<time datetime="${now.toISOString()}">${time}</time>&nbsp;`);
      },
      onSetup: (api) => {
        const editorEventCallback = (event) => {
          api.setEnabled(event.element.closest('time') === null);
        };
        editor.on('NodeChange', editorEventCallback);
        return () => editor.off('NodeChange', editorEventCallback);
      }
    });

    // Split button: the main part inserts today's date in the current format.
    // The menu changes the format, inserts a date, and updates the button text.
    editor.ui.registry.addSplitButton('dateformat', {
      text: formatNames[dateFormat],
      tooltip: 'Insert today\'s date',
      onAction: () => insertDate(new Date()),
      onItemAction: (api, value) => {
        dateFormat = value;
        api.setText(formatNames[value]);
        insertDate(new Date());
      },
      select: (value) => value === dateFormat,
      fetch: (callback) => {
        callback([
          { type: 'choiceitem', text: 'Short date', value: 'short' },
          { type: 'choiceitem', text: 'Long date', value: 'long' },
          { type: 'choiceitem', text: 'ISO date', value: 'iso' }
        ]);
      }
    });

    // Toggle button: turns the weekday on and off in inserted dates.
    editor.ui.registry.addToggleButton('weekday', {
      text: 'Weekday',
      tooltip: 'Include the weekday in dates',
      onAction: (api) => {
        api.setActive(!api.isActive());
        includeWeekday = api.isActive();
      }
    });

    // Basic buttons for the context toolbar below.
    const getTimeElement = () => editor.selection.getNode().closest('time');

    editor.ui.registry.addButton('updatedate', {
      icon: 'reload',
      tooltip: 'Change to today\'s date',
      onAction: () => {
        const timeElement = getTimeElement();
        if (timeElement) {
          editor.selection.select(timeElement);
          insertDate(new Date());
        }
      }
    });

    editor.ui.registry.addButton('removedate', {
      icon: 'remove',
      tooltip: 'Remove date',
      onAction: () => {
        const timeElement = getTimeElement();
        if (timeElement) {
          editor.undoManager.transact(() => editor.dom.remove(timeElement));
          editor.nodeChanged();
        }
      }
    });

    // Context toolbar: shown when the cursor is in a date or time.
    editor.ui.registry.addContextToolbar('dateactions', {
      predicate: (node) => node.nodeName.toLowerCase() === 'time',
      items: 'updatedate removedate',
      position: 'node',
      scope: 'node'
    });

    // Menu button: inserts relative dates, with a nested submenu.
    editor.ui.registry.addMenuButton('relativedate', {
      text: 'Relative date',
      fetch: (callback) => {
        callback([
          { type: 'menuitem', text: 'Yesterday', onAction: () => insertDate(daysFromToday(-1)) },
          { type: 'menuitem', text: 'Tomorrow', onAction: () => insertDate(daysFromToday(1)) },
          {
            type: 'nestedmenuitem',
            text: 'Later',
            getSubmenuItems: () => [
              { type: 'menuitem', text: 'In one week', onAction: () => insertDate(daysFromToday(7)) },
              { type: 'menuitem', text: 'In 30 days', onAction: () => insertDate(daysFromToday(30)) }
            ]
          }
        ]);
      }
    });
  }
});
