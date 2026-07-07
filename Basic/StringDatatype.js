const name = 'String';
const repocount = 0;

console.log (`Name: ${name}, Repo Count: ${repocount.toString()}`);

const gameName = new String('xion');

console.log (gamenName[0]);
console.log (gameName.__proto__);
// proto is the prototype of the object, it contains all the methods and properties that 
// are inherited by the object. 
// In this case, it will contain all the methods and properties of the 
// String object.

console.log (gameName.length);
console.log (gameName.toUpperCase());
// toUpperCase is a method that converts all the characters in a string to uppercase.


console.log (gameName.toLowerCase());
// toLowerCase is a method that converts all the characters in a string to lowercase.


console.log (gameName.includes('x'));
// includes is a method that checks if a string contains a specified value. 
// It returns true or false.


console.log (gameName.startsWith('x'));
// startsWith is a method that checks if a string starts with a specified value. 
// It returns true or false.



console.log (gameName.endsWith('n'));   
// endsWith is a method that checks if a string ends with a specified value. 
// It returns true or false.



console.log (gameName.indexOf('o'));
// indexOf is a method that returns the index of the first occurrence of a specified value in a string. 
// It returns -1 if the value is not found.



console.log (gameName.slice(1, 3));
// slice is a method that extracts a section of a string and returns it as a new string. 
// The first parameter is the starting index and the second parameter is the ending index (not included).


console.log (gameName.substring(1, 3));//doesnt work with negative numbers
// substring is a method that returns the part of the string between the start and end indexes, 
// or to the end of the string if the end index is omitted. 
// The first parameter is the starting index and the second parameter is the ending index (not included).


console.log (gameName.substr(1, 2));
// substr is a method that returns the part of the string starting from the specified index and extending for a given number of characters. 
// The first parameter is the starting index and the second parameter is the number of characters to extract.



console.log (gameName.replace('x', 'y'));
// replace is a method that searches a string for a specified value, or a regular expression, and returns a new string where the specified values are replaced
// The first parameter is the value to be replaced and the second parameter is the value to replace it with.



console.log (gameName.split(''));
// split is a method that splits a string into an array of substrings, and returns the new array. The parameter is the separator, w
// hich can be a string or a regular expression. If the separator is omitted, the entire string will be returned as a single element in the array. 




console.log (gameName.trim());
// trim is a method that removes whitespace from both ends of a string. It does not affect the original string,
//  but returns a new string with the whitespace removed.



console.log (gameName.charAt(0)); 
// charAt is a method that returns the character at the specified index in a string.
//  The parameter is the index of the character to return. The index starts at 0.



console.log (gameName.charCodeAt(0));
// charCodeAt is a method that returns the Unicode of the character at the specified index in a string.
//  The parameter is the index of the character to return. The index starts at 0.


console.log (gameName.concat(' is a game'));
// concat is a method that concatenates the string arguments to the calling string and returns a new string. 
// The parameters are the strings to concatenate.



console.log (gameName.repeat(3));
// repeat is a method that constructs and returns a new string which contains the specified number of copies of the string on which it was called, concatenated together. 
// The parameter is the number of times to repeat the string.



console.log (gameName.padStart(10, 'x'));
// padStart is a method that pads the current string with another string (multiple times, if needed) until the resulting string reaches the given length. 
// The first parameter is the target length and the second parameter is the string to pad with. If the second parameter is not provided, it defaults to a space character.




console.log (gameName.padEnd(10, 'x'));
// padEnd is a method that pads the current string with another string (multiple times, if needed) until the resulting string reaches the given length.
//  The first parameter is the target length and the second parameter is the string to pad with. If the second parameter is not provided, it defaults to a space character.





console.log (gameName.trimStart());
// trimStart is a method that removes whitespace from the beginning of a string. It does not affect the original string, but returns a new string with the whitespace removed.





console.log (gameName.trimEnd()); 
// trimEnd is a method that removes whitespace from the end of a string. It does not affect the original string, but returns a new string with the whitespace removed.  





console.log (gameName.valueOf());  
// valueOf is a method that returns the primitive value of a String object. In this case, it will return the string 'xion'. 




