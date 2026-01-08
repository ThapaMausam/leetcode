/* 
You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.

You may assume the two numbers do not contain any leading zero, except the number 0 itself.
*/

const addTwoNumbers = (l1, l2) => {
  const dummy = {
    val: 0,
    next: null,
  };
  let curr = dummy;
  let carry = 0;

  while ((l1 !== null, l2 !== null || carry !== 0)) {
    const digit1 = l1 ? l1.val : 0;
    const digit2 = l2 ? l2.val : 0;

    const sum = digit1 + digit2 + carry;
    const digit = sum % 10;
    carry = Math.floor(sum / 10);

    curr.next = new ListNode(digit);
    curr = curr.next;

    if (l1) l1 = l1.next;
    if (l2) l2 = l2.next;
  }

  return dummy.next;
};
