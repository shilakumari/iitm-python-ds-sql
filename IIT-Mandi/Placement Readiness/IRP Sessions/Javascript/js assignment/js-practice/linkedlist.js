class Node{
    constructor(data){
        this.data = data;
        this.next = null;
    }
}

class LinkList{
    constructor(){
        this.head = null;
        this.size = 0;
    }


    insertAtBeginning(data) {
        const newNode = new Node(data);
        newNode.next = this.head;
        this.head = newNode;
        this.size++;
    }//T.C -> O(1)

    insertAtEnd(data) {
        const newNode = new Node(data);
        if(!this.head){
            newNode.next = this.head;
            this.head = newNode;
            this.size++;
        }else{
            let curr = this.head;
            while(curr.next !== null){
                curr = curr.next;
            }
            curr.next = newNode;
            this.size++;
        }
    }//T.C -> O(n)

    insertAtPosition(data, position) {
        if(position < 0 || position > this.size){
            return false;
        }
        if(position === 0){
            this.insertAtBeginning(data);
            this.size++;
            return true;
        }

        let newNode = new Node(data);
        let curr = this.head;
        for(let i = 0; i < position - 1; i++){
            curr = curr.next;
        }

        newNode.next = curr.next;
        curr.next = newNode;

        this.size++;
        return true;
    }//T.C -> O(n)

    deleteFromBeginning(){
        if(!this.head){
            console.log("Linkedlist is empty");
            return;
        }
        this.head = this.head.next;
        this.size--;
    }//T.C -> O(1)

    deleteFromEnd(){
        if(!this.head){
            console.log("Linkedlist is empty");
            return;
        }
        if(this.size === 1){
            this.head = null;
            this.size--;
            return;
        }
        let curr = this.head;
        while(curr.next.next !== null){
            curr = curr.next;
        }
        curr.next = null;
        this.size--;
    }//T.C -> O(n)

    deleteAtPosition(position){
        if(position < 0 || position > this.size){
            console.log("Invalid position");
            return;
        }
        if(!this.head){
            console.log("Linkedlist is empty.");
            return;
        }
        
        if(position === 0){
            this.deleteFromBeginning();
            this.size--;
            return;
        }else if(position === this.size){
            this.deleteFromEnd();
            this.size--;
            return;
        }else{
            let curr = this.head;
            for(let i = 0; i < position - 1; i++){
                curr = curr.next;
            }
            curr.next = curr.next.next;
            this.size--;
        }
    }//T.C -> O(n)

    search(data){
        if(!this.head){
            console.log("Linkedlist is empty.");
            return;
        }

        let curr = this.head;
        let isFound = false;
        let pos = 0;
        while(curr !== null){
            if(curr.data === data){
                isFound = true;
                break;
            }
            curr = curr.next;
            pos++;
        }

        //printing final result
        if(isFound === true) console.log(data+" present at " +pos);
        else console.log(-1);

    }//T.C -> O(n)

    //Brute Force Technique
    findMiddleNode(){
        if(!this.head){
            console.log("Linkedlist is empty.");
            return;
        }

        let count = Math.floor(this.size/2);

        let curr = this.head;
        while(curr.next !== null && count > 0){
            curr = curr.next;
            count--;
        }
        console.log(curr.data);
    }//T.C -> O(n)

    //Two pointer Technique
    findMiddleNode2(){
        if(!this.head){
            console.log("Linkedlist is empty.");
            return;
        }
        let slow = this.head;
        let fast = this.head;

        while(fast.next !== null && fast.next.next !== null){
            fast = fast.next.next;
            slow = slow.next;
        }

        if(this.size%2 === 0 && slow.next !== null){
            slow = slow.next;
        }
        console.log(slow.data);
    }

    reverseList(){
        if(!this.head){
            console.log("Linkedlist is empty.");
            return;
        }

        let curr = this.head;
        let prev = null;
        while(curr !== null){
            let temp = curr.next;
            curr.next = prev;
            //update pointers
            prev = curr;
            curr = temp;
        }

        this.head = prev;
    }//T.C -> O(n)

    hasCycle(){
        if(!this.head || !this.head.next){
            return false;
        }

        let slow = this.head;
        let fast = this.head;
        while(fast !== null && fast.next !== null){
            slow = slow.next;
            fast = fast.next.next;
            if(slow === fast){
                return true;
            }
        }
        return false;
    }

    //return the node where the cycle begins
    detectCycle(){
        if(!this.head || !this.head.next){
            return -1;
        }

        let slow = this.head;
        let fast = this.head;
        while(fast.next !== null && fast.next.next !== null){
            slow = slow.next;
            fast = fast.next.next;
            if(slow === fast){
                slow = this.head;
                fast = this.head;

                while(slow !== fast){
                    slow = slow.next;
                    fast = fast.next;
                }
                return slow.data;
            }
        }
        return -1;
    }

    rotateByKtoRight(k) {
        if (!this.head || !this.head.next || k === 0) return;

        let length = 1;
        let temp = this.head;
        while (temp.next !== null) {
            temp = temp.next;
            length++;
        }

        k = k % length;
        if (k === 0) return;

        let steps = length - k;
        let temp2 = this.head;
        for (let i = 1; i < steps; i++) {
            temp2 = temp2.next;
        }

        //New head is next of newTail
        let newHead = temp2.next;

        //Break and reconnect
        temp2.next = null;
        temp.next = this.head;
        this.head = newHead;
    }

    mergeTwoSortedLists(l1, l2) {
        // Create a dummy node to simplify edge cases
        let dummy = new Node(-1);
        let current = dummy;

        // Traverse both lists
        while (l1 && l2) {
            if (l1.val <= l2.val) {
                current.next = l1;
                l1 = l1.next;
            } else {
                current.next = l2;
                l2 = l2.next;
            }
            current = current.next;
        }

        // Append the remaining nodes
        if (l1) current.next = l1;
        if (l2) current.next = l2;

        // Return the merged list starting from the next of dummy
        return dummy.next;
    }

    display(){
        if(!this.head){
            console.log("Linkedlist is empty.");
            return;
        }

        let curr = this.head;
        let result = '';
        while(curr !== null){
            result += curr.data;
            if(curr.next !== null){
                result += '->';
            }
            curr = curr.next;
        }
        console.log(result);
    } 
}

const list = new LinkList();
list.insertAtBeginning(3);
list.insertAtBeginning(2);
list.insertAtBeginning(1);
//list.display();

//list.insertAtEnd(4);
//list.display();

//list.insertAtPosition(5, 2);
//list.display();

//list.deleteFromBeginning();
//list.display();

//list.deleteFromEnd();
//list.display();

//list.deleteAtPosition(1);
//list.display();

//list.search(5);
//list.display();

//console.log("Linkedlist length: ",list.size);

//list.findMiddleNode();
//list.findMiddleNode2();

//list.display();
//list.reverseList();
//list.display();

//console.log(list.hasCycle());//false

//nodeStartedCycle = list.detectCycle();
//if(nodeStartedCycle === -1) console.log("Cycle is not in the Linkedlist.");
//else console.log("Cycle start at "+nodeStartedCycle);

//list.rotateByKtoRight();



