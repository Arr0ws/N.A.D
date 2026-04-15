import chalk from 'chalk';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
import PromptSync from 'prompt-sync';
import fs from 'node:fs';
const prompt = PromptSync()
import { highlight } from 'cli-highlight';

function logo() {
    console.clear()
    console.log(chalk.bgGreen(chalk.black("N.A.D")))
    console.log(chalk.bgWhite(chalk.black("Simple text editor [Type man for the manual]")))
}

function manual() {
    console.clear()
    console.log(chalk.bgBlue("MANUAL"))
    console.log(`
        1. /edit (Edit a line)
        2. /delete (Delete a line)
        3. /quit (Quit the program)
        4. /run (Run the file)
        5. /exitman (Exitting the manual)
    `)
    let userman = prompt(">")
    if (userman === "/exitman") {
        menu()
    }
}

logo()

function menu() {
    logo()
    let userfile = prompt("|Make or type a file!| >")
    if (userfile === "man") {
        manual()
    }
    if (userfile) {
        let content = [];
        if (fs.existsSync(userfile)) {
            content = fs.readFileSync(userfile, 'utf-8').split('\n');
            while (content.length && content[content.length - 1] === "") {
                content.pop();
            }
            content.forEach((line, i) => {
                console.log(`${i + 1}. ${highlight(line, {
                    language: 'javascript',
                    ignoreIllegals: true
                })}`);
            });
        } else {
            fs.writeFileSync(userfile, '');
        }
        stuff(content.length + 1)
    }

    function stuff(score = 1) {
        let user = prompt(score + ". ");
        if (user === "/quit") {
            process.exit(0);
        }
        if (user === "/delete") {
            processeditor();
        }
    
        if (user === "/run") {
            delete require.cache[require.resolve(`./${userfile}`)];
            require(`./${userfile}`);
            stuff(score);
        }
        if (user === "/edit") {
            user = Number(prompt("|Which line?|> "))
            if (user) {
                let content = fs.readFileSync(userfile, "utf-8").split("\n");
                while (content.length && content[content.length - 1] === "") {
                    content.pop();
                }
                if (user > content.length) {
                    console.log("Line does not exist.");
                    return stuff(score);
                }
                let newText = prompt(`Edit line ${user}: `);
                content[user - 1] = newText;
                fs.writeFileSync(userfile, content.join("\n") + "\n");
                logo()        
            content.forEach((line, i) => {
                    console.log(`${i + 1}. ${highlight(line, {        
                        language: 'javascript',
                        ignoreIllegals: true
                    })}`);
                });
                return stuff(content.length + 1);
            }
        }
        if (user) {
            fs.appendFileSync(userfile, user + "\n");
            process.stdout.write(`\u001b[1A\r${score}. ${highlight(user, { language: 'javascript', ignoreIllegals: true })}\n`);
            stuff(score + 1);
        } else {
            stuff(score + 1);
        }
    }

    function processeditor() {
        let content = fs.readFileSync(userfile, "utf-8").split("\n");
        while (content.length && content[content.length - 1] === "") {
            content.pop();
        }
        content.pop();
        fs.writeFileSync(userfile, content.join("\n"));
        process.stdout.write("\u001b[1A\u001b[2K"); 
        process.stdout.write("\u001b[1A\u001b[2K");
        return stuff(content.length + 1);
    }
}

menu()

