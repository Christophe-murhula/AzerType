/** 
 * Function to display/close the popup when the share/"X" button is clicked
 * function type: void
*/
function displayClosePopup() {
    const shareBtn = document.querySelector('.shareZone button')
    const closeBtn = document.querySelector('.popupBackground #closePopup')

    const popup = document.querySelector('.popupBackground')
    shareBtn.addEventListener('click', function () {
        popup.classList.toggle('display')
    })
    closeBtn.addEventListener('click', function () {
        popup.classList.toggle('display')
    })
}

/** 
 * Function to test if the name and email are valid using regular expression for email
 * Function type: string[]
*/
function testNameEmail() {
    let name = document.querySelector('form input[name="name"]').value
    let email = document.querySelector('form input[name="email"]').value
    
    // regular expression for email
    let emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/
    name = name.trim()
    if (name.length < 2 || !emailRegex.test(email)) {
        throw new Error('Name or email is invalid')
    }

    return [name, email]
}

/** 
 * Function to add an animation class to the input fields when the user enters invalid data, and remove it after 600ms
 * Function type: void
 * @param {string} errorMessage
*/
function displayErrorMessage(errorMessage) {
    const errorInputAnimate = document.querySelectorAll('.popupBackground .popup input')
    errorInputAnimate.forEach(input => {
        input.classList.add('error')
        setTimeout(() => {
            input.classList.remove('error')
        }, 600)
    })
}

/** 
 * Function to process the entries when the send button is clicked
 * Function type: void
 * Uses score and i from scripts/script.js, called in launchGame function
*/
function sharePopup() {
    const sendBtn = document.querySelector('.popupBackground #sendMailBtn')
    sendBtn.addEventListener('click', (event) => {
        try {
            event.preventDefault()

            let [name, email] = testNameEmail() // destructuring the array returned by testNameEmail function
            // create a mailto link with the name, email and score below
            let mailto = `mailto:${email}?subject=Share AzerType score&body=Hello it is ${name}, and I got ${score}/${i} in AzerType game.`
            window.location.href = mailto
        } catch (error) {
            // console.log(error.message)
            displayErrorMessage(error.message)
        }
            
    })
}