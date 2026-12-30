const user = {
  name: 'Mango',
  age: 1000 - 7,
  hobby: 'html',
  premium: true,
};

user.mood = 'happy';
user.hobby = 'skydiving';
user.premium = false;


for (const [key, value] of Object.entries(user)) {
  console.log(`${key}:${value}`);
}


const countProps = function ({ ...restProps }) {
  return Object.keys(restProps).length;
};

console.log(countProps({})); 
console.log(countProps({ name: 'Mango', age: 2 })); 
console.log(countProps({ mail: 'poly@mail.com', isOnline: true, score: 500 })); 

