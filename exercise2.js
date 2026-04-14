function createLearnerSummary() {

    function getName() {
        return "Trevor";
    }

    function getAge() {
        return 19;
    }

    function getLanguage() {
        return "JavaScript";
    }

    function getCity() {
        return "Nairobi";
    }


let name = getName();
    let age = getAge();
    let language = getLanguage();
    let city = getCity()

    let learnertype;
    if( age =>18) {
        learnertype = 'Adult learner';
    } else { learnertype='Young learner'}

    return name + ' is ' + age + ' years old ' + ' and loves learning ' + language + ' and is a ' + learnertype + ' . '
}
console.log(createLearnerSummary());