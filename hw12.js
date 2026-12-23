const user = {
  name: 'Mango',
  age: 1000-7,
  hobby: 'html',
  premium: true,
};


user.mood = 'happy';

user.hobby = 'skydiving';

user.premium = false;

const keys = Object.keys(user);
for (const key of keys) {
  console.log(`${key}:${user[key]}`);
}


const countProps = function (obj) {
  return Object.keys(obj).length;
};


console.log(countProps({})); 
console.log(countProps({ name: 'Mango', age: 2 })); 
console.log(countProps({ mail: 'poly@mail.com', isOnline: true, score: 500 })); 






const findBestEmployee = function (employees) {
  let bestEmployee = '';
  let maxTasks = 0;

  const entries = Object.entries(employees);
  for (const [name, tasks] of entries) {
    if (tasks > maxTasks) {
      maxTasks = tasks;
      bestEmployee = name;
    }
  }

  return bestEmployee;
};


console.log(
  findBestEmployee({
    kaneki: 29,
    ghuol: 35,
    dek0: 1,
    "depre??ed": 99,
  })
); 
console.log(
  findBestEmployee({
    ct0m: 12,
    donk: 17,
    "stary bog": 4,
  })
); z