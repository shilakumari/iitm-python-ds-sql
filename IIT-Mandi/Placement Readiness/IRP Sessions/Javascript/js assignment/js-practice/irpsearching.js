function linearSearch(arr, key){
    for(let i=0; i<arr.length; i++){
        if(arr[i] === key){
            return i;
        }
    }
    return -1;
}
console.log("Linear Search", linearSearch([23, 14, 56], 14));


//Sentinel Linear Search
function sentinelLinearSearch(arr, key){
    const n = arr.length;
    //keep last value
    const last = arr[n-1];
    
    //update last value to key
    arr[n-1] = key;

    //look for key
    let i = 0;
    while(arr[i] !== key){
        i++;
    }

    //restore last value
    arr[n-1] = last;

    if(i < n-1 || arr[n-1] === key){
        return i;
    }
    return -1;
}

console.log("Sentinel Linear Search", sentinelLinearSearch([23, 14, 56], 14));


//Binary Search - Iterative way
function binarySearch(arr, key){
    let left = 0;
    let right = arr.length - 1;
    
    while(left <= right){
        let mid = Math.floor((left+right)/2);
        if(arr[mid] === key){
            return mid;
        }
        if(arr[mid] < key){
            left = mid + 1;
        }else{
            right = mid - 1;
        }
    }
    return -1;
}
console.log("Binary Search", binarySearch([3, 6, 8], 3));


//Binary Search - Recursive way
function binarySearchRecur(arr, left, right, key){
    let mid = Math.floor((left+right)/2);
    if(arr[mid] === key){
        return mid;
    }
    if(arr[mid] < key){
        return binarySearchRecur(arr, mid + 1, right, key);
    }else{
        return binarySearchRecur(arr, left, mid - 1, key);
    }
}
let arr = [3, 6, 7, 8];
console.log("Binary Search recursively", binarySearchRecur(arr, 0, arr.length-1, 8));

//first occurrence of an element
function firstOccurrenceBinarySearch(arr, key){
    let left = 0;
    let right = arr.length - 1;
    let first = -1;

    while(left <= right){
        let mid = Math.floor((left+right)/2);
        if(arr[mid] === key){
            first = mid;
            right = mid - 1;
        }else if(arr[mid] < key){
            left = mid + 1;
        }else{
            right = mid - 1;
        }
    }
    return first;
}
//console.log("First occurence of an element ", firstOccurrenceBinarySearch([1, 3, 3, 3, 6, 8], 3));

//first occurrence of an element
function lastOccurrenceBinarySearch(arr, key){
    let left = 0;
    let right = arr.length - 1;
    let last = -1;

    while(left <= right){
        let mid = Math.floor((left+right)/2);
        if(arr[mid] === key){
            last = mid;
            left = mid + 1;
        }else if(arr[mid] < key){
            left = mid + 1;
        }else{
            right = mid - 1;
        }
    }
    return last;
}
let arr2 = [1, 3,3,3,3, 6, 8];
let key = 3;
//console.log("Last occurence of an element", lastOccurrenceBinarySearch(arr2, key));


//Find number of occurrences of an element in an array
function totalOccurrencesOfAnEle(arr, key){
    let firstOccur = firstOccurrenceBinarySearch(arr, key);
    let lastOccur = lastOccurrenceBinarySearch(arr, key);
    let totalNumberOfOccurs = lastOccur - firstOccur + 1;
    return totalNumberOfOccurs;
}
//console.log("Total occurences of an element", totalOccurrencesOfAnEle([1, 3, 3, 3, 3, 6, 8], 3));

//Find the index where target should be inserted to maintain sorted order
function getTargetPos(arr, key){
    let left = 0;
    let right = arr.length - 1;

    while(left <= right){
        let mid = Math.floor((left+right)/2);
        if(arr[mid] === key){
            return mid;
        }else if(arr[mid] < key){
            left = mid + 1;
        }else{
            right = mid - 1;
        }
    }
    return left;
}
let arr3 = [1,3,5,6]
console.log(getTargetPos(arr3, 7));