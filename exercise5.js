const createProfile = (name, age, country, favoriteFood, isStudent) => {
    if (isStudent) {
        return `${name} is ${age} years old, lives in ${country}, loves ${favoriteFood}, and is a student.`;
    } else {
        return `${name} is ${age} years old, lives in ${country}, loves ${favoriteFood}, and is not a student.`;
    }
};

const person1 = createProfile("Trevor", 20, "Kenya", "ugali", true);
const person2 = createProfile("Aisha", 25, "Tanzania", "pilau", false);

// Print results
console.log(person1);
console.log(person2);