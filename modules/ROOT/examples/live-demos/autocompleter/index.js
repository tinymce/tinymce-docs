const symbols = [
  { text: 'right arrow', value: '→' },
  { text: 'left arrow', value: '←' },
  { text: 'check mark', value: '✓' },
  { text: 'copyright', value: '©' },
  { text: 'trade mark', value: '™' },
  { text: 'euro', value: '€' },
  { text: 'pound', value: '£' },
  { text: 'degree', value: '°' }
];

const people = [
  { name: 'Sam Rivera', role: 'Designer' },
  { name: 'Samira Khan', role: 'Developer' },
  { name: 'Alex Chen', role: 'Product manager' },
  { name: 'Jordan Lee', role: 'Support' }
];

tinymce.init({
  selector: 'textarea#autocompleter',
  height: 400,
  menubar: false,
  toolbar: 'undo redo | bold italic',
  setup: (editor) => {
    // Standard items: each one shows an icon (here, the symbol) in a grid.
    editor.ui.registry.addAutocompleter('symbols', {
      trigger: ':',
      minChars: 1,
      columns: 'auto',
      onAction: (autocompleteApi, rng, value) => {
        editor.selection.setRng(rng);
        editor.insertContent(value);
        autocompleteApi.hide();
      },
      fetch: (pattern) => Promise.resolve(
        symbols
          .filter((symbol) => symbol.text.includes(pattern.toLowerCase()))
          .map((symbol) => ({ type: 'autocompleteitem', value: symbol.value, text: symbol.text, icon: symbol.value }))
      )
    });

    // Card menu items: a custom layout, here a name above a role.
    // `highlightOn` highlights the typed text in the card text named 'name'.
    editor.ui.registry.addAutocompleter('mentions', {
      trigger: '@',
      minChars: 1,
      columns: 1,
      highlightOn: [ 'name' ],
      onAction: (autocompleteApi, rng, value) => {
        editor.selection.setRng(rng);
        editor.insertContent(`<strong>@${editor.dom.encode(value)}</strong>&nbsp;`);
        autocompleteApi.hide();
      },
      fetch: (pattern) => Promise.resolve(
        people
          .filter((person) => person.name.toLowerCase().includes(pattern.toLowerCase()))
          .map((person) => ({
            type: 'cardmenuitem',
            value: person.name,
            label: person.name,
            items: [
              {
                type: 'cardcontainer',
                direction: 'vertical',
                items: [
                  { type: 'cardtext', text: person.name, name: 'name' },
                  { type: 'cardtext', text: person.role }
                ]
              }
            ]
          }))
      )
    });
  }
});
