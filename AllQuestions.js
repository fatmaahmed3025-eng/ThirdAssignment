/**
// Part One
// Question 1
const FileModule=require('fs');
const FileData=FileModule.createReadStream('Data.txt', {
   encoding: "utf-8",
});
FileData.on("data", (chunk)=>{
 console.log(chunk);
});

// Question 2
const ReadData=FileModule.createReadStream('Dataa.txt', {
   encoding: "utf-8",
});
const WriteData=FileModule.createWriteStream('NewData.txt', {
   encoding: "utf-8",
}); 
ReadData.on("data", (chunk) => {
   WriteData.write(chunk);
});

// Question 3
const ZLibModule = require('zlib');
const StreamModule = require('stream');
const { error } = require('console');
const Input=FileModule.createReadStream('NewData.txt', {
   encoding: "utf-8",
});
const Output=FileModule.createWriteStream('OutputData.txt'); 
StreamModule.pipeline(
   Input,
   ZLibModule.createGzip(),
   Output,
   (err)=>{
      if (err){
         console.error(err)
      }
      else{
         console.log("done");
      }
   }
);
 */
// Part Two
const HttpModule = require('http');
const FileModule = require('fs');
const Users = JSON.parse(FileModule.readFileSync('Users.json', 'utf8'));
const MyServer = HttpModule.createServer((req, res) => {
   let { url, method } = req;
   if (url == '/add-user' && method == 'POST') { /* Question 1 */
      let Data = '';
      req.on("data", (chunk) => {
         Data = JSON.parse(chunk)
      })
      req.on("end", () => {
         let { FirstName, Age, Email } = Data;
         let ID = Users.length + 1;
         if (!Users.find(user => user.Email === Email)) {
            Users.push({ ID, FirstName, Age, Email });
            FileModule.writeFileSync('Users.json', JSON.stringify(Users))
            res.end("User Added.");
         }
         else {
            res.end("Email Exists.");
         }
      })
   }
   else if (url.startsWith("/user/") && method == "PATCH") { /* Question 2 */
      const ID = url.split("/")[2];
      let Data = "";
      req.on("data", (chunk) => {
         Data = JSON.parse(chunk);
      })

      req.on("end", () => {
         let User = Users.find(user => user.ID == ID);
         if (User) {
            for (key in Data) {
               User[key] = Data[key];
            }
            FileModule.writeFileSync('Users.json', JSON.stringify(Users))
            res.end(JSON.stringify(Users));
         }
         else {
            res.end(JSON.stringify("User Not Found."));
         }
      })

   }
   else if (url.startsWith("/user/") && method == "DELETE") { /* Question 3 */
      const ID = url.split("/")[2];
      const UserIndex = Users.findIndex(user => user.ID == ID);
      Users.splice(UserIndex, 1);
      FileModule.writeFileSync('Users.json', JSON.stringify(Users))
      res.end(JSON.stringify(Users));

   }
   else if (url == "/get-all-users" && method == "GET") { /* Question 4 */
      res.end(JSON.stringify(Users));
   }
   else if (url.startsWith("/user/") && method =="GET") { /* Question 5 */
      const ID = url.split("/")[2];
      const User = Users.find(user => user.ID == ID);
      res.end(JSON.stringify(User));
   }
}
);
MyServer.listen(3000, () => {
   console.log("Hello");
});




