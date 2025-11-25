const rdln = require("readline");
var rl = rdln.createInterface({
	input: process.stdin,
	output: process.stdout
});
console.log("NateWorks Nuclear\nvIncomplete\n");
console.log("Coordinates");
rl.question("\tLatitude: ", (answer) => {
	if (/^\d+d \d+' \d+" (N|S)$/.test(answer)) {
		var lat = answer;
	} else {
		console.log("Error: Invalid Coordinate: "+answer)
		process.exit();
	}
	rl.close();
});
rl.question("\tLongitude: ", (answer) => {
        if (/^\d+d \d+' \d+" (W|E)$/.test(answer))>
                var lat = answer;
        } else {
                console.log("Error: Invalid Coordi>
                process.exit();
        }
        rl.close();
});
