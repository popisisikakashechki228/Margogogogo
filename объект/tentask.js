function getValue(user, key) {
  return user[key];
}
const user1 = {name: "Alice", age: 25, city: "Moscow"};
console.log(getValue(user1, "name"));
console.log(getValue(user1, "age"));
