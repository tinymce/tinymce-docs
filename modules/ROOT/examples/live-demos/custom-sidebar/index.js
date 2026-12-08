tinymce.init({
  selector: 'textarea#custom-sidebar',
  height: 300,
  menubar: false,
  // Registering a sidebar also registers a toolbar button with the same identifier.
  toolbar: 'undo redo | blocks | bold italic | publishsettings',
  setup: (editor) => {
    // The saved settings. In a real app, these would come from and be saved to the app's own data.
    const settings = { status: 'draft', tags: 'release, docs' };

    const statuses = [
      { value: 'draft', text: 'Draft' },
      { value: 'review', text: 'In review' },
      { value: 'published', text: 'Published' }
    ];

    // Set the styles on the elements, so the styles of the host page do not change them.
    const fieldStyle = 'display: block; width: 100%; box-sizing: border-box; margin: 4px 0 12px; padding: 4px 8px;' +
      ' border: 1px solid #ccc; border-radius: 4px; background: #fff; font: inherit;';
    const buttonStyle = 'padding: 4px 12px; border: 1px solid #207ab7; border-radius: 4px;' +
      ' background: #207ab7; color: #fff; font: inherit; cursor: pointer;';

    // Builds the settings form inside the sidebar element.
    const renderSettings = (element) => {
      element.innerHTML = '';
      const form = document.createElement('form');
      form.style.cssText = 'width: 200px; padding: 12px; box-sizing: border-box;';

      const statusLabel = document.createElement('label');
      statusLabel.textContent = 'Status';
      const status = document.createElement('select');
      status.style.cssText = fieldStyle;
      statuses.forEach((option) => {
        status.add(new Option(option.text, option.value, false, option.value === settings.status));
      });
      statusLabel.appendChild(status);

      const tagsLabel = document.createElement('label');
      tagsLabel.textContent = 'Tags (separated by commas)';
      const tags = document.createElement('input');
      tags.type = 'text';
      tags.value = settings.tags;
      tags.style.cssText = fieldStyle;
      tagsLabel.appendChild(tags);

      const save = document.createElement('button');
      save.type = 'submit';
      save.textContent = 'Save settings';
      save.style.cssText = buttonStyle;

      form.addEventListener('submit', (event) => {
        event.preventDefault();
        settings.status = status.value;
        settings.tags = tags.value;
        editor.notificationManager.open({
          type: 'success',
          text: 'Settings saved. Status: ' + status.options[status.selectedIndex].text + '.',
          timeout: 3000
        });
      });

      form.append(statusLabel, tagsLabel, save);
      element.appendChild(form);
    };

    editor.ui.registry.addSidebar('publishsettings', {
      tooltip: 'Publish settings',
      icon: 'settings',
      onShow: (api) => {
        renderSettings(api.element());
      }
    });
  }
});
