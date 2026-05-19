const scriptURL = 'https://script.google.com/macros/s/AKfycbyv2eovnEJA0E34dkGfKLeMTgFEeLXL_r03kxjCTVgp6oHBFjFk6y3qNfRV0GhUNMW4aA/exec'
const form = document.forms['submit-to-google-sheet']

form.addEventListener('submit', e => {
    e.preventDefault()
    fetch(scriptURL, { method: 'POST', body: new FormData(form)})
    .then(response => console.log('Success!', response))
    .catch(error => console.error('Error!', error.message))
})