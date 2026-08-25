const fs = require("fs");
const path = require("path");

const INPUT = path.join(__dirname, "sample-data.txt");
const OUTPUT = path.join(__dirname, "sample-copy.txt");

// PART 1: readWholeFile — load it all
function readWholeFile() {
  fs.readFile(INPUT, (err, data) => {
    if (err) return console.error(err.message);
    console.log(`readFile: loaded ${data.length} bytes into memory at once`);
  });
}

// PART 2: streamFile — flow it
function streamFile() {
  const read = fs.createReadStream(INPUT);
  const write = fs.createWriteStream(OUTPUT);

  read.pipe(write);

  write.on("finish", () => {
    console.log("stream: finished copying via 64KB chunks (peak memory stays flat)");
  });
}

readWholeFile();
streamFile();

/*
PART 3: Explanation
fs.readFile loads the entire file into memory at once as a single Buffer,
so the memory it uses equals the file's size — a 2GB file needs 2GB of RAM.
Streams instead read and write the file in small chunks (e.g. 64KB at a time),
processing and discarding each chunk before moving to the next. This keeps
peak memory usage flat and small no matter how large the file is, which is
why streaming is the safer approach for large files in a backend.
*/