function ageVerification() {
    const userField = document.getElementById("age");
    const userYear = document.getElementById("age").value;
    const answer = document.querySelector("p");
    const year = new Date();
    let actualYear = year.getFullYear();

    let userAge = actualYear - userYear

    // if (userAge < 18 ? answer.innerText = "Você é menor de idade" : answer.innerText = "Você é maior de idade");

    if (userAge < 18) {
        answer.innerText = `Você tem ${userAge} anos e é menor de idade`;
    } else if (userAge >= 18 && userAge <= 59) {
        answer.innerText = `Você tem ${userAge} anos e é adulto`;
    } else {
        answer.innerText = `Você tem ${userAge} anos é idoso`;
    }

    userField.value = "";

    console.log(userAge);
}