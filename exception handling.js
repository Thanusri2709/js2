let y=0
try {
  let result = 10 / 2;
  console.log(result);
  let x = y + 1; 
  console.log(x);
} catch (error) {
  console.error("An error occurred:", error.message);
} finally {
  console.log("This always runs (cleanup, closing files,etc.)");
}