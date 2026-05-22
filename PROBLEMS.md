this file is about the challenges I faced in this assignment and how I solved them it was not easy especially without the built in array methods but it helped me review my basics

for flattenArray it was tricky because I didnt know how deep the arrays go so i used recursion to keep opening them until I found normal numbers and I checked if it is an array first before pushing

in deepClone the hard part was telling the difference between objects and arrays so I dont copy the reference by mistake and ruin the old data

pipeAsync was a bit confusing without reduce but I just used a normal loop with await inside to make sure every function finishes and gets the data before giving it to the next one

createSecretHolder was cool because I used closures to hide the secret variable so nobody from outside can touch it and only the get and set functions can do that

the final boss event emitter was all about saving the subscribers in an object where the key is the event name and the value is an array of functions so when emit runs it just loops over them and I added a check to avoid errors if the event is not there yet

doing this from scratch was really helpful to remember all these weird javascript things