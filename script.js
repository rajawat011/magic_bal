const userName = document.getElementById("name");
const result = document.getElementById("result");
const question = document.getElementById("question");



document.getElementById("submit").addEventListener('click', function (e) {

    e.preventDefault();
    result.style.visibility = "visible"
    if(userName.value.trim() === "" || question.value.trim() === "") {
        result.innerText = "Please, provide your Name and Question"
        return
    }

    else {
        let randomNumber = Math.floor(Math.random() * 8);
        let eightBall = randomNumber;
        let message = "Hello " + userName.value + "! "

        switch (eightBall) {
            case 0:
                message += "It is certain";
                break;
            case 1:
                message += "It is decidedly so";
                break;
            case 2:
                message += 'Reply hazy try again';
                break;
            case 3:
                message += 'Cannot predict now';
                break;
            case 4:
                message += 'Do not count on it';
                break;
            case 5:
                message += "My sources say no";
                break;
            case 6:
                message += "Outlook not so good";
                break;
            case 7:
                message += "Signs point to yes" ;
                break; 
        }
        result.innerText = message
    }
    
});

