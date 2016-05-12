var expect = require('chai').expect;
var katas = require('../katas');

describe('CodeWars Katas', function() {

  describe('tribonacci', function() {

    it('returns an array type', function (){
      expect(katas.tribonacci([1,1,1],4)).to.be.an('array');
    });

    it('returns 10 elements with valid signature', function () {
      expect(katas.tribonacci([1,1,1],10)).to.deep.equal([1,1,1,3,5,9,17,31,57,105]);
    });

    it('returns an empty array when sends 0 elements as parameter', function () {
      expect(katas.tribonacci([1,1,1],0)).to.deep.equal([]);
    });

    it('validates two zeros at signature', function () {
      expect(katas.tribonacci([0,0,1],10)).to.deep.equal([0,0,1,1,2,4,7,13,24,44]);
    });

    it('validates three zeros at signature', function () {
      expect(katas.tribonacci([0,0,0],10)).to.deep.equal([0,0,0,0,0,0,0,0,0,0]);
    });

    it('returns 10 elements with valid signature', function () {
      expect(katas.tribonacci([1,1,1],1)).to.deep.equal([1]);
    });

    it('returns 30 elements with decimal values in signature', function () {
      expect(katas.tribonacci([0.5,0.5,0.5],30)).to.deep.equal([0.5,0.5,0.5,1.5,2.5,4.5,8.5,15.5,
      28.5,52.5,96.5,177.5,326.5,600.5,1104.5,2031.5,3736.5,6872.5,12640.5,23249.5,42762.5,
      78652.5,144664.5,266079.5,489396.5,900140.5,1655616.5,3045153.5,5600910.5,10301680.5]);
    });
  });

  describe('compose', function (){

    it('returns 1 when addition and id functions are passed as arguments', function () {
      expect(katas.compose(katas.add1,katas.id)(0)).to.equal(1);
    });

    it('should execute in order (right to left) passing any functions', function () {
      expect(katas.compose(katas.add1,katas.div2)(2)).to.equal(2);
    });

    it('should allow be called with many arguments', function () {
      expect(katas.compose(katas.add1,katas.addall5)(1,2,3,4,5)).to.equal(16);
    });
  });

  describe('derDieDas', function (){

    it('replace with der when recives 4 vowels (including capital vowels)', function () {
      expect(katas.derDieDas('OOOpa')).to.deep.equal('der OOOpa');
    });

    it('replace with die when recives 3 vowels', function () {
      expect(katas.derDieDas('Suppenhuhn')).to.deep.equal('die Suppenhuhn');
    });

    it('replace with der when recives 5 vowels ', function () {
      expect(katas.derDieDas('Geheimdienst')).to.deep.equal('der Geheimdienst');
    });

    it('replace with der when recives 5 vowels (including capital vowels)', function () {
      expect(katas.derDieDas('Ofenkartoffel')).to.deep.equal('der Ofenkartoffel');
    });

    it('replace with das when recives 1 vocal ', function () {
      expect(katas.derDieDas('Fisch')).to.deep.equal('das Fisch');
    });

    it('replace with die when recives 2 vowels (one is a umlaut ö)', function () {
      expect(katas.derDieDas('Knödel')).to.deep.equal('die Knödel');
    });

    it('replace with der when recives 6 vowels', function () {
      expect(katas.derDieDas('Leberkaassemmi')).to.deep.equal('der Leberkaassemmi');
    });
  });

  describe('squareDigits', function () {

    it('returns a Number', function (){
      expect(katas.squareDigits(0)).to.be.a('Number');
    });

    it('returns 0 when argument is 0', function () {
      expect(katas.squareDigits(0)).to.equal(0);
    });

    it('returns 1 when argument is 1', function () {
      expect(katas.squareDigits(1)).to.equal(1);
    });

    it('number 2451 returns 1', function () {
      expect(katas.squareDigits(2451)).to.equal(416251);
    });

    it('convert a valid string format number send as parameter', function () {
      expect(katas.squareDigits('2451')).to.equal(416251);
    });

    it('returns NaN when an invalid string format number send as parameter', function () {
      expect(katas.squareDigits('245w1')).to.deep.equal(NaN);
    });
  });

  describe('Flat an Array', function() {

    describe('cleverFlatten (one level of nesting)', function () {

      it('recives array with no nested arrays', function () {
        expect(katas.cleverFlatten([1,2,3])).to.deep.equal([1,2,3]);
      });

      it('recives array with objects', function () {
        expect(katas.cleverFlatten([[1,2,3],['a','b','c'],[1,2,3]])).to.deep.equal([1,2,3,'a','b','c',1,2,3]);
      });

      it('recives array with objects and strings', function () {
        expect(katas.cleverFlatten([[1,2,3],'da','bd','c',[1,2,3]])).to.deep.equal([1,2,3,'da','bd','c',1,2,3]);
      });

      it('recives double nested array object inside the array (remember flats only one level)', function () {
        expect(katas.cleverFlatten([[[1,2,3]]])).to.deep.equal([[1,2,3]]);
      });
    });

    describe('flatten (one level of nesting)', function () {

      it('recives array with no nested arrays', function () {
        expect(katas.flatten([1,2,3])).to.deep.equal([1,2,3]);
      });

      it('recives array with objects', function () {
        expect(katas.flatten([[1,2,3],['a','b','c'],[1,2,3]])).to.deep.equal([1,2,3,'a','b','c',1,2,3]);
      });

      it('recives array with objects and strings', function () {
        expect(katas.flatten([[1,2,3],'da','bd','c',[1,2,3]])).to.deep.equal([1,2,3,'da','bd','c',1,2,3]);
      });

      it('recives double nested array object inside the array', function () {
        expect(katas.flatten([[[1,2,3]]])).to.deep.equal([[1,2,3]]);
      });
    });

    describe('recursiveFlatten (depp nesting)', function () {

      it('recives array with no nested arrays', function () {
        expect(katas.recursiveFlatten([1,2,3])).to.deep.equal([1,2,3]);
      });

      it('recives array with objects', function () {
        expect(katas.recursiveFlatten([[1,2,3],['a','b','c'],[1,2,3]])).to.deep.equal([1,2,3,'a','b','c',1,2,3]);
      });

      it('recives array with objects and strings', function () {
        expect(katas.recursiveFlatten([[1,2,3],'da','bd','c',[1,2,3]])).to.deep.equal([1,2,3,'da','bd','c',1,2,3]);
      });

      it('recives double nested array object inside the array', function () {
        expect(katas.recursiveFlatten([[[1,2,3]]])).to.deep.equal([1,2,3]);
      });
    });
  });
});
