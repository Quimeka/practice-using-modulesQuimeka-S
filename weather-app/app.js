const yargs = require('yargs');
const { hideBin } = require('yargs/helpers');
//const Weather = require('weather');
const chalk = require('chalk');

const argv = yargs(hideBin(process.argv)).parse()

const city = argv.city;

//Test Cases used via Terminal
//node app.js --city="New York"
//node app.js --city="Atlanta"
//node app.js --city="Nashville"
//node app.js --city="Chicago"

console.log(chalk.bold(`City: ${city}`));

switch(city.toLowerCase()){

    case "chicago":
        console.log(chalk.bgBlack.yellowBright("Temperature: 72 degrees fahreinheit"));
        break;
    case "atlanta":
        console.log(chalk.bgBlack.whiteBright("Temperature: 80 degrees fahreinheit"));
        break;
    case "nashville":
        console.log(chalk.bgBlack.magentaBright("Temperature: 82 degrees fahreinheit"));
        break;
    case "new york":
        console.log(chalk.bgBlack.cyanBright("Temperature: 68 degrees fahreinheit"));
        break;
    default:
        console.log(chalk.bgBlack.redBright("Temperature: Not Available"));

}


/*
○ The purpose of package.json in managing dependencies.
- It's intended to maintain all the dependencies required to execute the program. 
○ Why node_modules should not be included in version control.
- It can become extremely large depending on how many dependencies are required. If this were to be version controlled then the repository would be very large and likely slow to clone and maintain.
- This just seems unnecessary since you can use the npm install to reinstall and have the latest versions/dependencies met.
○ How npm install reinstalls dependencies and its importance in collaborative projects.
- npm reads the content of the package.json file and rebuilds the dependencies and installs them into node_modules.
*/