let travelerName = "Trevor";
let destination = "Japan";
let month = "July";
let hasPassport = true;

let createTravelPlan = function(travelerName, destination, month, hasPassport) {
    if (hasPassport === true) {
        return travelerName + " can travel to " + destination + " in " + month + ". The trip is possible.";
    } else {
        return travelerName + " cannot travel to " + destination + " yet because they do not have a passport.";
    }
};

let result = createTravelPlan(travelerName, destination, month, hasPassport);

console.log(result);