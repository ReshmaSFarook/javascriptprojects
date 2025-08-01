const chai = require('chai');
const expect = chai.expect;
const should = chai.should();
const assert = chai.assert;0
//import { expect } from 'chai';

let a=1;
let b=1;

expect(a).to.be.equals(b,'a should be equal to b');
a.should.be.equal(b, 'a should be equal to b');
assert.equal(a,b, 'a should be equal to b');


function myObj() {
  // function implementation
  return{name: 'John',
  age: 30
  }
}

x = new myObj();
y= new myObj();

expect(x).to.be.deep.equals(y, 'x should be deep equal to y');
expect(x).to.be.an('object', 'x should be an object').and.to.be.deep.equals(y, 'x should be equal to y');
x.should.be.deep.equals(y, 'x should be deep equal to y');
assert.deepEqual(x, y, 'x should be deep equal to y');

let numbers = [1, 2, 3, 4, 5];
expect(numbers).to.be.an('array', 'numbers should be an array').and.to.include(3, 'numbers should include 3').and.to.have.lengthOf(5, 'numbers should have length of 5');
numbers.should.be.an('array', 'numbers should be an array').and.include(3, 'numbers should include 3').and.have.lengthOf(5, 'numbers should have length of 5');
assert.isArray(numbers, 'numbers should be an array');
assert.include(numbers, 3, 'numbers should include 3');
assert.lengthOf(numbers, 5, 'numbers should have length of 5');