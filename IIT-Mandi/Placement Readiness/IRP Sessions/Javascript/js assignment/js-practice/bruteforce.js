//Array methods: push(). pop(), shift(), unshift() etc.

//Given an integer array, return true if any value appears atleast twice.
//Solution 1
function containsDuplicate(nums){
    for(let i = 0; i < nums.length - 1; i++){
        for(let j = i + 1; j < nums.length; j++){
            if(nums[i] == nums[j]){
                return true;
            }
        }
    }
    return false;
}
//console.log(containsDuplicate([1, 2, 3, 1]));//true
//time complexity -> O(n^2), space complexity -> O(1)

//Solution 2
function containsDuplicate2(nums){
    let seen = new Set();
    for(let num of nums){
        if(seen.has(num)){
            return true;
        }
        seen.add(num);
    }
    return false;
} 
//console.log(containsDuplicate2([1, 2, 3, 1]));//true
//time complexity -> O(n), space complexity -> O(n)


//Two sum, return the indices of two elements whose sum upto target.
//Solution 1
function targetSum(nums, target){
    let indices = [-1, -1];
    for(let i = 0; i < nums.length; i++){
        let isFound = false;
        for(let j = i + 1; j <= nums.length; j++){
            if(nums[i] + nums[j] === target){
                indices[0] = i;
                indices[1] = j;

                isFound = true;
                break;
            }
        }

        if(isFound == true){
            break;
        }
    }

    return indices;
}

//console.log(targetSum([2, 15, 11, 7], 9));//[ 0, 3 ]
//time complexity -> O(n^2), space comlexity -> O(1)

//Solution 2
function targetSum2(nums, target){
    let indices = [-1, -1];
    let seen = {};

    for(let i = 0; i < nums.length; i++){
        let complement = target - nums[i];
        if(complement in seen){
            indices[0] = seen[complement];
            indices[1] = i;
            break;
        }
        seen[nums[i]] = i;
    }

    return indices;
}
//console.log(targetSum2([2, 15, 11, 7], 9));//[ 0, 3 ]
//time complexity -> O(n), space comlexity -> O(n)




//String methods: includes(), split()
//Check if two string are anagrams.
//Solution 1
function checkAnagram(str1, str2){
    if(str1.length !== str2.length) return false;
    return str1.split("").sort().join() === str2.split("").sort().join();
}
console.log(checkAnagram("anagram", "nagaram"));//true
//console.log(checkAnagram("car", "cat"));//false
//time complexity -> O(nlogn) because sorting took O(nlogn), space comlexity -> O(1)

function checkAnagram2(str1, str2){
    let count = {};
    for(let ch of str1){
        count[ch] = (count[ch] || 0) + 1
    }
    for(let ch of str2){
        if(!count[ch]) return false;
        count[ch]--;
    }

    return true;
}
console.log(checkAnagram2("anagram", "nagaram"));//true
//time complexity -> O(n), space comlexity -> O(n)



//Print Pattern
//  *  
// ***  
//*****
function printPattern(n){
    for(let i = 1; i <= n; i++){
        let str = '';

        for(let j = 1; j <= n-i; j++){
            str += ' ';
        }
        for(let k = 1; k <= (2 * i) - 1; k++){
            str += "*";
        }

        console.log(str)
    }
}

printPattern(3);