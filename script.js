
function fibonacci(n,number=0,firstNum=0,secondNum=0,array=([])) {
    if(n <= 0){
        console.log(array);
        console.log("This was printed recursively");
        return n,number;   
    }
    else{
        if(number == 0){
            number += 1;
            array.push(firstNum);
            return fibonacci(n-1,number,firstNum,secondNum,array);
        }      
        else
        {
            secondNum = firstNum;
            firstNum = number;
            number = firstNum + secondNum;
            array.push(firstNum);
            return fibonacci(n-1,number,firstNum,secondNum,array);; 
        }
    }
}

fibonacci(8);
