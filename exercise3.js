function showClubName() {
    console.log("Tech Club");
}

function getClubName() {
    return "Science Club";
}
let result1 = showClubName();   
let result2 = getClubName();

console.log(result1);  
console.log(result2);

function createClubMessage(clubName, meetingDay, isOpen) {
    if (isOpen === true) {
        return clubName + ' is meeting on ' + meetingDay + ' . '
    }
    else {
        return clubName + ' Is currently closed '
    }
}
let message1 = createClubMessage("Tech Club", "Monday", true);
let message2 = createClubMessage("Science Club", "Friday", false);

console.log(message1);
console.log(message2);