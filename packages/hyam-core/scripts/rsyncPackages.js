var Rsync = require("rsync");

var rsync = new Rsync()
  .flags("rv")
  .set("delete")
  .source("../hyam-boilerplate/packages/")
  .destination("./packages/");

rsync.execute(function (error, code, cmd) {
  console.log(cmd);
});
