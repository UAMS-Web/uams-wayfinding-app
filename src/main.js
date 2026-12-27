import { startMessage } from './start.js';

const status = document.querySelector('#places');
if (status) {
    // Places will come from the UAMS website. No copy of them is kept in the app.
    status.textContent = startMessage([]);
}
