// Write a JavaScript program to find the most frequent item in an array.

// Sample input : [3, 'a', 'a', 'a', 2, 3, 'a', 3, 'a', 2, 4, 9, 3];
// Expected Output : console.log(a, "5 times")

let arr = [3, 'a', 'a', 'a', 2, 3, 'a', 3, 'a', 2, 4, 9, 3, 3];

// For multiple pair

function mostFreq(arr){
    let obj = {};
    for(let i=0; i<arr.length; i++){
        if(obj[arr[i]]){
            obj[arr[i]] += 1;
        }else{
            obj[arr[i]] = 1;
        }
    }
    let max = 0;

    let res = [];
    for(let i in obj){
        if(obj[i] > max){
            max = obj[i];
        }
    }
    for(let i in obj){
        if(obj[i] === max){
            res.push([i, obj[i]]);
        }

    }
    
    res.forEach((i) => {
        console.log(i[0], i[1], "times");
    });
}

mostFreq(arr);
