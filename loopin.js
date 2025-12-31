arr=[10,20,30]
for(i=0;i<3;i++)
{
    console.log(arr[i]);
}
console.log("---for of loop--------");
  for(i of arr)
{
    console.log(i);
} 
 console.log("---for in loop--------");
for(i in arr)
{
    console.log(i,arr[i]);
}  
const vcet=
{
    'IT':45,
    'CSE':22,
    'AIDS':11
}
console.log("---for of loop for all values--------");
 for(i of Object.values(vcet))
{
    console.log(i);
} 
console.log("---for of loop for all keys--------");
 for(i in Object.keys(vcet))
{
    console.log(i);
} 
console.log("---for of loop for all entries--------");
for(i of Object.entries(vcet))
{
    console.log(i);
} 
for(i in Object.values(vcet))
{
    console.log(i);
} 
for(i in vcet)
{
    console.log(i);
} 
for(i in vcet)
{
    console.log(vcet[i]);
} 
for(i in vcet)
{
    console.log(i,vcet[i]);
} 