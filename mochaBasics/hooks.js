describe('',function(){
    before('Before all tests execute',function(){
       console.log('Before all tests execute');
    });
    after('After all tests execute',function(){
       console.log('After all tests execute');
    });
    beforeEach('Before each test execute',function(){
       console.log('Before each test execute');
    });
    afterEach('After each test execute',function(){
       console.log('After each test execute');
    });
    it('Hooks Test',function(){
       console.log('Hooks Test');
       // Add your test logic here
    });
});