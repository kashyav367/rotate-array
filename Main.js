let rotate =  function(nums,k){
    let n = nums.length;
    k = k % n;

    const reverse = function(arr,start,end){
        while(start<end){
            let temp = arr[start];
            arr[start] = arr[end];
            arr[end] = temp;
            start++;
            end--;
        }
    }
    reverse(nums , 0 , n-1);
    reverse(nums , 0 , k-1);
    reverse(nums , k , n-1);
}

function main(){
    let nums = [1,2,3,4,5,6,7];
    let k = 3;

    rotate(nums, k);
    console.log(nums);
}
main();


