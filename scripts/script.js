/**
 * Function to update/show the word/sentense proposition
 * Function type: void
 * @param {string} proposition
*/
function displayProposition(proposition) {
    let propositionZone = document.querySelector('.propositionZone span')
    propositionZone.textContent = proposition
}

/** 
 * Function to display the score
 * Function type: void
 * @param {number} score
 * @param {number} givenListLength
*/
function displayScore(score, givenListLength) {
    let scoreSpan = document.querySelector('.scoreZone span')
    scoreSpan.textContent = score + ' / ' + givenListLength
}

/** 
 * Function to manage the choices (words or sentenses)
 * Function type: void
*/
function manageChoices() {
    let listOptions = document.querySelectorAll('input[name="optionSource"]')
    for (let index = 0; index < listOptions.length; index++) {
        listOptions[index].addEventListener('change', function (event) {
            userChoice = event.target.value === '1' ? appWords : appSentenses
            if (i === userChoice.length) {
                displayProposition('The game is over')
                validateBtn.disabled = true
                userInput.disabled = true
                userInput.placeholder = 'Reload to play again'
                return
            }
            displayProposition(userChoice[i])
        })
    }
}

let score = 0
let i = 0
let userChoice = appWords
/** 
 * Function to launch the game
 * Function type: void
*/
function launchGame() {

    let validateBtn = document.getElementById('validateBtn')
    let userInput = document.getElementById('userInput')

    let propositionZone = document.querySelector('.propositionZone span')

    displayProposition(userChoice[i])
    validateBtn.addEventListener('click', () => {
        /* manage words/sentenses display, score incrementation and state of the validate and input to disabled when the game is over */
        propositionZone.classList.toggle('transition') // add a transition effect to the proposition
        let userAnswer = userInput.value
        //compare user input with current proposition before incrementing i
        if (userAnswer === userChoice[i]) {
            score++
        }

        i = i < userChoice.length - 1 ? i + 1 : userChoice.length // count from 0 to list length - 1 then stop
        displayScore(score, userChoice.length)
        userInput.value = '' // clear the input field after each validation
        if (i === userChoice.length) {
            displayProposition('The game is over')
            validateBtn.disabled = true
            userInput.disabled = true
            userInput.placeholder = 'Reload to play again'
            return
        }
        displayProposition(userChoice[i])
    })

    // manageChoices function call
    manageChoices()

    // sharePopup function call
    sharePopup()
}
