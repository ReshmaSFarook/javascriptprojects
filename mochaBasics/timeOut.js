//Add
//Sub
//Multiply
//Divide
//remember test features (exclusive(only),inclusive(skip),pending -- function without callback function becomes a pending function)
let assert = require('assert');

describe('', function () {
    this.timeout(500)
    it('should add two numbers', function (done) {
        setTimeout(done,3000)
        var a = 10;
        var b = 10;
        var sum = a + b;
        assert.equal(sum,20, 'Sum should be 20');
    });
    it('should subtract two numbers', function () {
        var a = 10;
        var b = 10;
        var diff = a - b;
        assert.equal(diff,0, 'Difference should be 0');
    });
    it('should multiply two numbers', function () {
        var a = 10;
        var b = 10;
        var product = a * b;
    });
    it('should divide two numbers', function () {
        var a = 10;
        var b = 10;
        var divide = a / b;
        assert.equal(divide, 1, 'Division should be 1');
    });
});
    