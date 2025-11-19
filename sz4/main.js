
function shortNames(arr) {
  return arr.filter(name => name.trim().length <= 5);
}


function cubeOrZero(arr) {
  return arr.map(num => (num % 15 === 0 ? 0 : num ** 3));
}


function wordLengths(arr) {
  return arr.map(word => word.length);
}


function wrapDiv(arr) {
  return arr.map(num => '<div>' + num + '</div>');
}


function evenWords(arr) {
  return arr.filter(word => word.length % 2 === 0);
}


console.log("Task 7:", shortNames(['Евдоким','Ivan','Игнат','Denis ']));
console.log("Task 8:", cubeOrZero([7, 8, 15, 30, 2]));
console.log("Task 9:", wordLengths(['Термос', 'Ураган', 'Земля', 'Комбо', 'Корень']));
console.log("Task 10:", wrapDiv([1, 2, 3, 4, 5]));
console.log("Task 11:", evenWords(['ab', 'abc', 'abcd']));
























