function addRowLockingMechanism(flightId) {
    return `SELECT * FROM flights WHERE id=${flightId} FOR UPDATE;`;
}

export default addRowLockingMechanism;