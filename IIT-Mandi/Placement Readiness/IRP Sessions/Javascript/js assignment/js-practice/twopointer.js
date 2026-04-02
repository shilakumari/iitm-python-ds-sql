//Given an array, check if two element's sum is equal to target using two pointer technique.
function checkTargetSum(arr, target){
    let indices = [-1, -1];

    let l = 0;
    let r = arr.length - 1;
    let sm = 0;
    for(let i = 0; i < arr.length; i++){
        sm = (arr[l] + arr[r]);
        if(sm === target){
            indices[0] = l;
            indices[1] = r;
            break;
        }

        if(sm < target) l++;
        else r--;
    }

    return indices;
}

//console.log(checkTargetSum([1, 2, 5, 8, 9], 9));


//Check if string is palindrome(alphanumeric only, case insensitive)
function isPalindrome(s){
    let l = 0;
    let r = s.length - 1;

    while(l < r){
        while(l < r && !isAlphanumeric(s[l])){
            l++;
        }
        while(l < r && !isAlphanumeric(s[r])){
            r--;
        }

        if(s[l].toLowerCase() != s[r].toLowerCase()){
            return false;
        }

        l++;
        r--;
    }
    return true;
}

function isAlphanumeric(char){
    return /[a-z0-9]/i.test(char);
}
//console.log(isAlphanumeric("race a char"))//true
console.log(isPalindrome("A man, a plan, a canal: Panama"));


//Return the number of unique elements
function removeDuplicates(nums){
    let slow = 0;

    for(let fast = 0; fast < nums.length; fast++){
        if(nums[slow] !== nums[fast]){
            slow++;
            nums[slow] = nums[fast];
        }
    }
    return slow + 1;
}

//console.log(removeDuplicates([1, 1, 2, 2, 3, 5]));//4



//Move all zeros to end while maintaining order of non-zero elements
function moveZeros(nums){
    let slow =0;
    for(let fast = 0; fast < nums.length; fast++){
        if(nums[fast] !== 0){
            [nums[fast], nums[slow]] = [nums[slow], nums[fast]];
            slow++;
        }
    }    
    return nums
}
//console.log(moveZeros([0, 1, 0, 3, 12]));//[ 1, 3, 12, 0, 0 ]


//find the maximum sum of any subarray of size k.
//Using Sliding Window technique 
function maxSumSUbarr(arr, k){
    let windowSum = 0;
    for(let i = 0; i < k; i++){
        windowSum += arr[i];
    }

    let maxSum = windowSum;
    for(let i = k; i < arr.length; i++){
        windowSum = windowSum - arr[i - k] + arr[i];
        maxSum = Math.max(maxSum, windowSum);
    }

    return maxSum;
}
//console.log(maxSumSUbarr([2, 1, 5, 1, 3, 2], 3)); //9
//Explaination: size of 3 subarray with their element sum -> [2,1,5]=8 , [1,5,1]=7, [5,1,3]=9, [1,3,2]=6.



//Find the longest non-repeated substring
function lengthOfLongestSubstring(s){
    const charSet = new Set();
    let left = 0;
    let maxLength = 0;
    for(let right = 0; right < s.length; right++){
        while(charSet.has(s[right])){
            charSet.delete(s[left]);
            left++;
        }
        charSet.add(s[right]);
        maxLength = Math.max(maxLength, (right - left + 1));
    }

    return maxLength;
}
console.log(lengthOfLongestSubstring("ababbabc"));//3