//Stack operation -> push, pop, peek/top, isEmpty, size. All these operation took O(1).
class Stack{
    constructor(){
        this.items = [];
    }

    push(data){
        this.items.push(data);
    }

    pop(){
        if(this.isEmpty()){
            return "Stack is empty";
        }
        return this.items.pop();
    }

    peek(){
        if(this.isEmpty()){
            return "Stack is empty";
        }
        return this.items[this.items.length - 1];
    }

    isEmpty(){
        return this.items.length === 0;
    }

    size(){
        return this.items.length;
    }

    clear(){
        this.items = [];
    }

    display(){
        console.log(this.items.toString());
    }

}

let stack = new Stack();
stack.push(1);
stack.push(2);
stack.push(3);
stack.display();

//console.log(stack.peek());
//console.log(stack.pop());
//console.log(stack.size());

//check balanced parenthesis
function isValidParenthesis(s){
    const stak = [];
    const tempMap = {
        ')':'(',
        '}':'{',
        ']':'['
    }

    for(const ch of s){
        if(ch in tempMap){
            const top = stak.length > 0 ? stak.pop():'#';
            if(top !== tempMap[ch]){
                return false;
            }
        }else{
            stak.push(ch);
        }
    }
    return stak.length === 0;
}

console.log(isValidParenthesis("{[]}()"))//true


//Evaluate the postfix expression - 231*+9-
function evaluatePostfix(equ){
    const stk = [];
    for(const ch of equ){
        if(!isNaN(ch)){
            stk.push(parseInt(ch));
        }else{
            const b = stk.pop();
            const a = stk.pop();

            switch(ch){
                case '+':
                    stk.push(a+b);
                    break;
                case '-':
                    stk.push(a-b);
                    break;
                case '*':
                    stk.push(a*b);
                    break;
                case '/':
                    stk.push(Math.trunc(a/b));
                    break;
            }
        }
    }

    return stk.pop();
}
console.log(evaluatePostfix('231*+9-'));//-4
//(b=1,a=3)=a*b=3, (b=3,a=2)=a+b=5, (b=9,a=5)=a-b=-4


//Find next greater element for each element in nums1 from nums2.
//nums1=[4,1,2], nums2=[1,3,4,2], o/p=[-1,3,-1]
function nextGreaterElement(nums1, nums2){
    const stk = []
    const mp = {}
    for(const num of nums2){
        while(stk.length > 0 && num > stk[stk.length - 1]){
            mp[stk.pop()] = num;
        }
        stk.push(num);
    }

    return nums1.map(num => mp[num] || -1);
}

console.log(nextGreaterElement([4,1,2], [1,3,4,2]));//[-1,3,-1]

