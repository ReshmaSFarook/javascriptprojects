/* Mocha 
Test framework for testers

Mocha is javascript based testing framework  running on NodeJS and browser
Like TestNG and NUnit

Used to organize and execute test cases
Makes async testing simple

Install - nodeJS  */


//Add
//Sub
//Multiply
//Divide
//remember test features (exclusive(only),inclusive(skip),pending -- function without callback function becomes a pending function)
var assert = require('assert');

describe('', function () {
    it('should add two numbers', function () {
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
    it('should divide two numbers - deliberate failure', function () {
        var a = 10;
        var b = 10;
        var divide = a / b;
        assert.equal(divide, 2, 'Division should be 2');
    });
    it('pending test');
});
    