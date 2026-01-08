const findMedianSortedArrays = (nums1, nums2) => {
  for (num of nums2) {
    nums1.push(num);
  }
  nums1.sort((a, b) => a - b);
  let median;

  if (nums1.length % 2 === 0) {
    // [1,2,3,4] => [0,1,2,3]
    const num1 = nums1[nums1.length / 2 - 1];
    const num2 = nums1[nums1.length / 2];
    median = (num1 + num2) / 2;
  } else {
    // [1,2,3,4,5] => [0,1,2,3,4]
    median = nums1[(nums1.length - 1) / 2];
  }
  return median;
};

console.log(findMedianSortedArrays([1, 2], [3, 4, 5]));
