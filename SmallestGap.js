** start of script.js **

function smallestGap(str) {

 let min=Infinity
 let gap=0
 let result
  for(let i=0 ; i<str.length ; i++){
    for(let j=str.length-1; j>i ; j--){
      gap=j-i-1
      if(str[i]==str[j]){
        if(gap < min){
          min=gap
          result = str.slice(i+1, j)
        }
       
    }
    
  }

  

}
return result  
}  
   

** end of script.js **

