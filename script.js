const calculator = document.querySelector('.OneForAll')
const keys = calculator.querySelector('.number')

keys.addEventListener('click', e => {
  if (e.target.matches('button')) {
    console.log("something was clicked")
  }
})