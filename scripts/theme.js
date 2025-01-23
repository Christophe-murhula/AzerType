let themeSwitch = document.querySelector('.themeSwitcher div')
let themeSwitchText = document.querySelector('.themeSwitcher .text')
let body = document.querySelector('body')

let span = document.querySelector('.themeSwitcher span')

themeSwitch.addEventListener('click', function () {
    body.classList.toggle('dark')
    themeSwitch.classList.toggle('active')
    
    // Change the text of the theme switcher
    themeSwitchText.textContent = body.classList.contains('dark') ? 'Light' : 'Dark'

    // Change the box shadow to move it slightly to the right or left depending on the span position
    span.style.boxShadow = body.classList.contains('dark') ? '-2px 0 2px black' : '2px 0 2px black'
})