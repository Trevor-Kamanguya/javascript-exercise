let studentname = 'Kings'
let age = 20
let country = "Tanzania"
let course = 'Software Bootcamp'
let paidfees = true
function checkEligibility(studentname, age, country, course, paidfees) {
    if (age >= 18 && paidfees === true) {
        return studentname + " is eligible to join the " + course ;
    } else {
        return studentname + " is NOT eligible to join the " + course ;
    }
}
console.log(checkEligibility(studentname, age, country, course, paidfees))