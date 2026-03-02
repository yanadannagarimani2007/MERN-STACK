var fs = require('fs');
var content = "html\n Hello Nodejs";
fs.writeFile("src.txt",content,err=>{
    if(err)
        console.log("error");
    else
        console.log("src.txt file created");
});