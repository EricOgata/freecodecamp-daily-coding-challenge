function getDirection(origin, destination) {
    const originMinutes = convertTime2Minutes(origin);
    const destinationMinutes = convertTime2Minutes(destination);

    const totalForwardMovement = calculate_distance_forward(originMinutes, destinationMinutes);
    const totalBackwardMovement = calculate_distance_forward(destinationMinutes, originMinutes);
    if (totalForwardMovement === totalBackwardMovement) return "equal"
    return (totalBackwardMovement > totalForwardMovement) ? "forward" : "backward";
}

function convertTime2Minutes(time) {
    const explodedTime = time.split(":");
    return parseInt(explodedTime[0]) * 60 + parseInt(explodedTime[1]);
}

function calculate_distance_forward(initial, end) {
    const totalClockTime = 23 * 60 + 59;
    if (initial === end) return 0;
    if (initial < end) {
        return end - initial - 1; // -1 to compensate for the actual minute
    }
    return (totalClockTime - initial) + end;
}

module.exports = getDirection;