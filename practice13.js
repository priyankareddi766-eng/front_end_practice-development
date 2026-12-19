// let i=1;
// let n=10;
// let sum =0;
// while(i<=n){
//     sum=sum+i;
//     i++;
    
// }console.log("sum of n natural numbers",sum)
let num=453
let temp =num
let rev =0
let digit =0
while(num<0){
    digit=num%10;
    rev=rev*10+digit;
    num=Math.floor(num/10)
}
    if (temp==rev){
    console.log("it is a palindrome")
    }
    else{
        console.log("it is a not palindrome")
}

// let num=153
// let sum=0
// let rem=0
// let temp=num
// while(num !=0){
//     rem=num%10;
//     sum=sum + rem*rem*rem
//     num = Math.floor(num/10  )

// }
// if (sum == temp){
//     console.log("Armstrong number")
// }
// else{
//     console.log("Not Armstrong number")
// }