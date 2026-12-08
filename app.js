const choices = [...document.querySelectorAll('.decision-options details')];
const reset = document.querySelector('.decision-options .reset');

function updateReset() {
  reset.hidden = !choices.some(choice => choice.open);
}

for (const choice of choices) {
  choice.addEventListener('toggle', () => {
    if (choice.open) {
      for (const other of choices) {
        if (other !== choice) other.open = false;
      }
    }
    updateReset();
  });
}

reset.addEventListener('click', () => {
  for (const choice of choices) choice.open = false;
  choices[0].querySelector('summary').focus();
  updateReset();
});
