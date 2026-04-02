//Insertion Sort
function insertionSort(arr){
    const n = arr.length;

    for(let i=1; i<n; i++){
        const key = arr[i];
        let j = i-1;

        while(j>=0 && arr[j]>key){
            arr[j+1]=arr[j];
            j--;
        }
        arr[j+1] = key;

    }
    return arr;
}

//console.log("insertion Sort ",insertionSort([3,4,1,2,6,5]));

//Bubble Sort
function bubbleSort(arr){
    const n = arr.length;
    for(let i=0; i<n; i++){
        let isSwapped = false;
        for(let j=0; j<n-1-i; j++){
            if(arr[j] > arr[j+1]){
                [arr[j+1], arr[j]] = [arr[j], arr[j+1]];
                isSwapped = true;
                break;
            }
        }

        if(!isSwapped) break;
    }
    return arr;
}
//console.log("Bubble sort", bubbleSort([3,4,1,2,6,5]));


//Selection Sort
function selectionSort(arr){
    const n = arr.length;
    for(let i=0; i<n; i++){
        let minIdx = i;
        for(let j=i+1; j<n; j++){
            if(arr[j] < arr[minIdx]) minIdx = j;
        }
        [arr[minIdx], arr[i]] = [arr[i], arr[minIdx]];
    }
    return arr;
}
//console.log("Selection Sort", selectionSort([3,4,1,2,6,5]));

//Merge sort
function mergeSort(arr){
    if(arr.length <= 1){
        return arr;
    }

    let mid = Math.floor(arr.length/2);
    let left = arr.slice(0, mid);
    let right = arr.slice(mid);

    return merge(mergeSort(left), mergeSort(right));
}

function merge(left, right){
    let result = [];
    let i=0;
    let j=0;
    while(i<left.length && j<right.length){
        if(left[i] <= right[j]){
            result.push(left[i]);
            i++;
        }else{
            result.push(right[j]);
            j++;
        }
    }

    //remaining element
    while(i<left.length){
        result.push(left[i]);
        i++;
    }
    while(j<right.length){
        result.push(right[j]);
        j++;
    }

    return result;
}

console.log("Merge Sort ",mergeSort([3,4,1,2,6,5]));


//Quick sort
function quickSort(arr, low=0, high=arr.length-1){
    if(low<high){
        const pivotIdx = partition(arr, low, high);

        quickSort(arr, low, pivotIdx-1);
        quickSort(arr, pivotIdx+1, high);
    }
    return arr;
}

function partition(arr, low, high){
    const pivot = arr[high];
    let i = low - 1;

    for(let j=low; j<high; j++){
        if(arr[j] < pivot){
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }

    [arr[i+1], arr[high]] = [arr[high], arr[i+1]];
    return i+1;//pivot position
}

//console.log("Quick Sort ", quickSort([3,4,1,2,6,5]));


//sort the array that contains only 0, 1, 2.
function sortArray012(arr){
    let low = 0;
    let mid = 0;
    let high = arr.length - 1;

    while(mid <= high){
        if(arr[mid] === 0){
            [arr[low], arr[mid]] = [arr[mid], arr[low]];
            low++;
            mid++;
        }else if(arr[mid]===1){
            mid++;
        }else{
            [arr[mid], arr[high]] = [arr[high], arr[mid]];
            high--;
        }
    }
    return arr;
}
//console.log(sortArray012([2, 0, 1, 2, 0, 1]));


//Move all even integers to front, odd to back.
//Ex: i/p:[3,1,2,4], o/p:[2,4,3,1] or [4,2,1,3]
function sortArrayByParity(nums){
    let left = 0;
    let right = nums.length - 1;
    while(left<right){
        while(left<right && nums[left]%2 === 0){
            left++;
        }
        while(left<right && nums[right]%2 === 1){
            right--;
        }
        if(left<right){
            [nums[left], nums[right]] = [nums[right], nums[left]];
            left++;
            right--;
        }
    }
    return nums;
}
console.log("Sort Array By Parity ",sortArrayByParity([3,1,2,4]));

