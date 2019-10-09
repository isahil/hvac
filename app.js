const greetings = message => {
    console.log(message)
}

greetings("Hello World")

const picYear = country => {
    alert(`This picture is from ${country}`)
}

// const element = () => {
//     return document.getElementById("footerButton").addEventListener('click', clickFooterButton);
// }

const clickFooterButton = () => {
    fetch('sample.txt')
    .then( res => res.text())
    .then( data => console.log(data))
}
