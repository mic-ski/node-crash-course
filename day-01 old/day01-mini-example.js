const users = [
  { name: "Sam", age: 25, isAdmin: false },
  { name: "Ava", age: 17, isAdmin: false },
  { name: "Leo", age: 30, isAdmin: true }
];

function describeUser(user) {
  if (user.isAdmin) {
    return `${user.name} is an admin.`;
  } else if (user.age >= 18) {
    return `${user.name} is an adult user.`;
  } else {
    return `${user.name} is a minor user.`;
  }
}

for (let i = 0; i < users.length; i++) {
  console.log(describeUser(users[i]));
}
