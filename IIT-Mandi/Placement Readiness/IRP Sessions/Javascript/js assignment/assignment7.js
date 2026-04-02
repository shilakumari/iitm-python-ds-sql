function maxChocolateArea(A){
    let l = 0;
    let r = A.length - 1;
    let maxArea = 0;

    while(l < r){
        let height = Math.min(A[l], A[r]);
        let wight = r - l;
        let area = height*wight;

        maxArea = Math.max(maxArea, area);
        if(A[l] < A[r]){
            l++;
        }else{
            r--;
        }
    }

    return maxArea;
}

console.log(maxChocolateArea([]));

