const assert = require('node:assert/strict');
const {rank} = require('./model');
assert.deepEqual(rank([0,0,0,0,0]),[]);
assert.throws(()=>rank([5,1,1,1,1]),RangeError);
assert.throws(()=>rank([1,1]),RangeError);
assert.throws(()=>rank([0.3,1,1,1,1]),RangeError);
assert.equal(rank([4,0,0,0,0])[0].name,'Программная инженерия');
assert.equal(rank([0,0,0,4,0])[0].name,'Дизайн');
assert.equal(rank([0,4,0,0,0]).filter(d=>d.percent===100).length,2);
assert.equal(rank([4,4,3,0,1])[0].score,39);
for (let n=1;n<3125;n++){
  const values=Array.from({length:5},(_,i)=>Math.floor(n/5**i)%5);
  const rows=rank(values);
  assert.equal(rows.length,5);
  rows.forEach((r,i)=>{
    assert.ok(r.percent>=0 && r.percent<=100);
    if(i)assert.ok(r.score<=rows[i-1].score);
  });
}
console.log('PASS: 8 checks; all 3125 input combinations');
